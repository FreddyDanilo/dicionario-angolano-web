import { getSuggestions } from "./get-suggestions";
import { listSuggestions } from "./suggestion.repository";

jest.mock("./suggestion.repository", () => ({ listSuggestions: jest.fn() }));

const rows = [
  {
    id: "1",
    word: "kusema",
    name: "Ana",
    email: "ana@example.com",
    suggestion: "falar",
    status: "PENDING" as const,
    createdAt: new Date("2024-01-02T00:00:00Z"),
    deletedAt: null,
  },
  {
    id: "2",
    word: "kubala",
    name: "Rui",
    email: null,
    suggestion: "trabalhar",
    status: "APPROVED" as const,
    createdAt: new Date("2024-01-01T00:00:00Z"),
    deletedAt: null,
  },
];

describe("getSuggestions", () => {
  afterEach(() => jest.clearAllMocks());

  it("returns everything with the default pagination", async () => {
    (listSuggestions as jest.Mock).mockResolvedValue(rows);

    const result = await getSuggestions();

    expect(result.total).toBe(2);
    expect(result.totalPages).toBe(1);
    expect(result.suggestions).toHaveLength(2);
  });

  it("filters by status and paginates in memory", async () => {
    (listSuggestions as jest.Mock).mockResolvedValue(rows);

    const result = await getSuggestions({ page: 1, limit: 1, status: "PENDING" });

    expect(result.total).toBe(1);
    expect(result.suggestions[0].word).toBe("kusema");
  });

  it("handles an empty collection", async () => {
    (listSuggestions as jest.Mock).mockResolvedValue([]);

    const result = await getSuggestions();

    expect(result.suggestions).toEqual([]);
    expect(result.totalPages).toBe(0);
  });
});
