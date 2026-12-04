import { getFailedSearches, logFailedSearch } from "./failed-searches.actions";
import { listFailedSearches, recordFailedSearch } from "../data-access/failed-search.repository";

jest.mock("../data-access/failed-search.repository", () => ({
  listFailedSearches: jest.fn(),
  recordFailedSearch: jest.fn(),
}));
jest.mock("@/lib/auth-server", () => ({ verifyRole: jest.fn() }));
jest.mock("@/lib/rate-limit", () => ({
  rateLimit: jest.fn().mockResolvedValue({ ok: true, retryAfter: 0 }),
}));

describe("failed searches", () => {
  afterEach(() => jest.clearAllMocks());

  it("normalises and records a miss", async () => {
    await logFailedSearch("  KUDURO  ");

    expect(recordFailedSearch).toHaveBeenCalledWith("kuduro");
  });

  it("ignores empty queries", async () => {
    await logFailedSearch("   ");

    expect(recordFailedSearch).not.toHaveBeenCalled();
  });

  it("filters and paginates in memory", async () => {
    (listFailedSearches as jest.Mock).mockResolvedValue([
      { id: "1", query: "kuduro", count: 5, createdAt: new Date(), updatedAt: new Date() },
      { id: "2", query: "semba", count: 3, createdAt: new Date(), updatedAt: new Date() },
    ]);

    const result = await getFailedSearches({ q: "kud", limit: 10 });

    expect(result.success).toBe(true);
    expect(result.total).toBe(1);
    expect(result.searches[0].query).toBe("kuduro");
  });
});
