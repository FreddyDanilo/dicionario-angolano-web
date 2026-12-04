import { getNewsletterSubscribers } from "./newsletter.queries";
import { listSubscribers } from "./newsletter.repository";

jest.mock("./newsletter.repository", () => ({ listSubscribers: jest.fn() }));
jest.mock("@/lib/auth-server", () => ({ verifyRole: jest.fn() }));
jest.mock("@/lib/firebase/client", () => ({}));

describe("getNewsletterSubscribers", () => {
  afterEach(() => jest.clearAllMocks());

  it("returns the active subscribers", async () => {
    const subscribers = [
      { id: "a@b.com", email: "a@b.com", status: "activated", createdAt: new Date(), deletedAt: null },
    ];
    (listSubscribers as jest.Mock).mockResolvedValue(subscribers);

    const result = await getNewsletterSubscribers();

    expect(result.success).toBe(true);
    expect(result.subscribers).toEqual(subscribers);
  });

  it("degrades gracefully when the collection read fails", async () => {
    (listSubscribers as jest.Mock).mockRejectedValue(new Error("boom"));

    const result = await getNewsletterSubscribers();

    expect(result.success).toBe(false);
    expect(result.subscribers).toEqual([]);
  });
});
