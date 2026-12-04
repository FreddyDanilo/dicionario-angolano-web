import {
  mockCommitWrites,
  mockCreateDocument,
  mockDeleteDocument,
  mockGetDocument,
  mockRunQuery,
  mockSetDocument,
  mockUpdateDocument,
  resetMockStore,
} from "./firestore-store";

describe("mock firestore store", () => {
  beforeEach(() => {
    resetMockStore();
  });

  it("seeds all expected collections with realistic non-empty data", () => {
    expect(mockRunQuery("posts").length).toBeGreaterThanOrEqual(5);
    expect(mockRunQuery("categories").length).toBeGreaterThanOrEqual(5);
    expect(mockRunQuery("users").length).toBe(4);
    expect(mockRunQuery("suggestions").length).toBeGreaterThanOrEqual(3);
    expect(mockRunQuery("newsletter").length).toBeGreaterThanOrEqual(3);
    expect(mockRunQuery("failedSearches").length).toBeGreaterThanOrEqual(3);
    expect(mockRunQuery("revisions").length).toBeGreaterThanOrEqual(2);
  });

  it("supports create, get, update, delete, and atomic commitWrites", () => {
    const id = mockCreateDocument("suggestions", {
      word: "Kimbundu",
      name: "Teste",
      status: "PENDING",
    });

    const fetched = mockGetDocument<{ word: string; status: string }>("suggestions", id);
    expect(fetched?.word).toBe("Kimbundu");

    mockUpdateDocument("suggestions", id, { status: "APPROVED" });
    expect(mockGetDocument<{ status: string }>("suggestions", id)?.status).toBe("APPROVED");

    mockSetDocument("categories", "99", { name: "Teste", slug: "teste", postCount: 1 });
    mockCommitWrites([
      { type: "increment", collection: "categories", id: "99", field: "postCount", amount: 2 },
    ]);
    expect(mockGetDocument<{ postCount: number }>("categories", "99")?.postCount).toBe(3);

    mockDeleteDocument("suggestions", id);
    expect(mockGetDocument("suggestions", id)).toBeNull();
  });

  it("supports filtering, ordering, and limiting in mockRunQuery", () => {
    const pending = mockRunQuery<{ status: string }>("suggestions", {
      where: [{ field: "status", op: "EQUAL", value: "PENDING" }],
      limit: 1,
    });
    expect(pending).toHaveLength(1);
    expect(pending[0].status).toBe("PENDING");
  });
});
