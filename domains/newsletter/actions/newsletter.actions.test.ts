import { subscribeToNewsletter, unsubscribeNewsletter } from "./newsletter.actions";
import {
  createSubscriber,
  getSubscriber,
  updateSubscriber,
} from "../data-access/newsletter.repository";

jest.mock("../data-access/newsletter.repository", () => ({
  createSubscriber: jest.fn(),
  getSubscriber: jest.fn(),
  updateSubscriber: jest.fn(),
  removeSubscriber: jest.fn(),
  listSubscribers: jest.fn(),
  listAllSubscribers: jest.fn(),
}));
jest.mock("@/lib/auth-server", () => ({ verifyRole: jest.fn() }));
jest.mock("@/lib/rate-limit", () => ({ checkRateLimit: jest.fn() }));
jest.mock("@/shared/constants/features", () => ({ NEWSLETTER_ENABLED: true }));
jest.mock("next/cache", () => ({ revalidatePath: jest.fn() }));

describe("newsletter actions", () => {
  afterEach(() => jest.clearAllMocks());

  it("creates a subscriber with no prior document", async () => {
    (getSubscriber as jest.Mock).mockResolvedValue(null);

    await subscribeToNewsletter({ email: "Ana@Example.com" });

    expect(createSubscriber).toHaveBeenCalledWith("Ana@Example.com", { status: "activated" });
  });

  it("reactivates a deactivated address instead of duplicating it", async () => {
    (getSubscriber as jest.Mock).mockResolvedValue({
      id: "ana@example.com",
      email: "ana@example.com",
      status: "deactivated",
      createdAt: new Date(),
      deletedAt: null,
    });

    await subscribeToNewsletter({ email: "ana@example.com" });

    expect(updateSubscriber).toHaveBeenCalledWith("ana@example.com", {
      status: "activated",
      deletedAt: null,
    });
    expect(createSubscriber).not.toHaveBeenCalled();
  });

  it("unsubscribes softly and never leaks whether the address exists", async () => {
    (getSubscriber as jest.Mock).mockResolvedValue(null);

    const result = await unsubscribeNewsletter("desconhecido@example.com");

    expect(result.success).toBe(true);
    expect(updateSubscriber).not.toHaveBeenCalled();
  });
});
