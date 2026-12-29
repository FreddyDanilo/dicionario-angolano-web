import { sendNewsletter } from "./newsletter.actions";
import { listSubscribers } from "@/domains/newsletter/data-access/newsletter.repository";

jest.mock("@/lib/auth-server", () => ({ verifyRole: jest.fn() }));
jest.mock("@/lib/rate-limit", () => ({ checkRateLimit: jest.fn() }));
jest.mock("next/navigation", () => ({ unstable_rethrow: jest.fn() }));
jest.mock("@/domains/newsletter/data-access/newsletter.repository", () => ({
  getSubscriber: jest.fn(),
  listAllSubscribers: jest.fn(),
  listSubscribers: jest.fn(),
  removeSubscriber: jest.fn(),
  updateSubscriber: jest.fn(),
}));

describe("users newsletter actions", () => {
  const originalEnv = process.env;
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    delete process.env.NEWSLETTER_FROM_EMAIL;
    global.fetch = jest.fn();
  });

  afterAll(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
  });

  it("returns a clear error when RESEND_API_KEY is missing without calling fetch", async () => {
    const result = await sendNewsletter({
      subject: "Novidades",
      content: "<p>Olá</p>",
    });

    expect(result).toEqual({
      success: false,
      message: "Newsletter email provider is not configured (missing RESEND_API_KEY)",
    });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("sends emails in batches via Resend API to active subscribers", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    process.env.NEWSLETTER_FROM_EMAIL = "Equipa <news@dicionarioangolano.com>";

    (listSubscribers as jest.Mock).mockResolvedValue([
      { id: "a@example.com", email: "a@example.com", status: "activated" },
      { id: "b@example.com", email: "b@example.com", status: "deactivated" },
      { id: "c@example.com", email: "c@example.com", status: "activated" },
    ]);

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => '{"id":"email_1"}',
    });

    const result = await sendNewsletter({
      subject: "Palavra da semana",
      content: "<p>Mambo</p>",
    });

    expect(result.success).toBe(true);
    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: {
          Authorization: "Bearer re_test_123",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Equipa <news@dicionarioangolano.com>",
          to: ["a@example.com"],
          subject: "Palavra da semana",
          html: "<p>Mambo</p>",
        }),
      }),
    );
  });

  it("reports failure when Resend responds with an HTTP error", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    (listSubscribers as jest.Mock).mockResolvedValue([
      { id: "a@example.com", email: "a@example.com", status: "activated" },
    ]);

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      text: async () => "Internal error",
    });

    const result = await sendNewsletter({
      subject: "Palavra da semana",
      content: "<p>Mambo</p>",
    });

    expect(result.success).toBe(false);
    expect(result.message).toContain("1 falharam");
    errorSpy.mockRestore();
  });
});
