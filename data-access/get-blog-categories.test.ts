import { getBlogCategories } from "./get-blog-categories";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    category: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogCategories", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return formatted categories", async () => {
    const mockCategories = [
      { id: 1, name: "Tech", slug: "tech", postCount: 10 },
      { id: 2, name: "Health", slug: "health", postCount: 5 },
    ];

    (prisma.category.findMany as jest.Mock).mockResolvedValue(mockCategories);

    const result = await getBlogCategories();

    expect(prisma.category.findMany).toHaveBeenCalledWith({
      orderBy: { id: "asc" },
    });
    expect(result).toEqual({
      categories: [
        { name: "Tech", slug: "tech" },
        { name: "Health", slug: "health" },
      ],
    });
  });

  it("should return empty array on invalid data or error", async () => {
    (prisma.category.findMany as jest.Mock).mockRejectedValue(
      new Error("DB Error"),
    );

    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogCategories();

    expect(result).toEqual({ categories: [] });
    expect(consoleSpy).toHaveBeenCalledWith("get-blog-categories", {
      error: expect.any(Error),
    });

    consoleSpy.mockRestore();
  });
});
