import { rateLimit, checkRateLimit } from "./rate-limit";
import { headers } from "next/headers";

describe("rate-limit", () => {
  let mockHeadersMap: Map<string, string>;

  beforeEach(() => {
    mockHeadersMap = new Map();
    mockHeadersMap.set("x-forwarded-for", "203.0.113.195");

    (headers as jest.Mock).mockResolvedValue({
      get: (header: string) => mockHeadersMap.get(header.toLowerCase()) ?? null,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should allow requests under the limit", async () => {
    const action = "test-action-under-limit";
    const res1 = await rateLimit(action, { limit: 2, windowMs: 60_000 });
    expect(res1.ok).toBe(true);
    expect(res1.remaining).toBe(1);
    expect(res1.retryAfter).toBe(0);

    const res2 = await rateLimit(action, { limit: 2, windowMs: 60_000 });
    expect(res2.ok).toBe(true);
    expect(res2.remaining).toBe(0);
    expect(res2.retryAfter).toBe(0);
  });

  it("should block requests when limit is exceeded", async () => {
    const action = "test-action-exceeded";
    await rateLimit(action, { limit: 1, windowMs: 60_000 });

    const blocked = await rateLimit(action, { limit: 1, windowMs: 60_000 });
    expect(blocked.ok).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfter).toBeGreaterThan(0);
  });

  it("should throw in checkRateLimit when limit is exceeded", async () => {
    const action = "test-check-rate-limit";
    await expect(
      checkRateLimit(action, { limit: 1, windowMs: 60_000 }),
    ).resolves.toBeUndefined();

    await expect(
      checkRateLimit(action, { limit: 1, windowMs: 60_000 }),
    ).rejects.toThrow(/Demasiados pedidos/);
  });

  it("should track different actions or IPs independently", async () => {
    const actionA = "action-a";
    const actionB = "action-b";

    const resA = await rateLimit(actionA, { limit: 1 });
    const resB = await rateLimit(actionB, { limit: 1 });

    expect(resA.ok).toBe(true);
    expect(resB.ok).toBe(true);

    // Switch IP
    mockHeadersMap.set("x-forwarded-for", "198.51.100.42");
    const resNewIp = await rateLimit(actionA, { limit: 1 });
    expect(resNewIp.ok).toBe(true);
  });

  it("should fail open if request headers cannot be resolved", async () => {
    (headers as jest.Mock).mockRejectedValue(new Error("No context"));

    const res = await rateLimit("action-no-headers", { limit: 1 });
    expect(res.ok).toBe(true);
    expect(res.remaining).toBe(1);
  });
});
