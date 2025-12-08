import { getBlogPostsByCategory } from "./get-blog-posts-by-category";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    category: {
      findUnique: jest.fn(),
    },
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogPostsByCategory", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return posts for a category", async () => {
    const mockCategory = {
      id: 1,
      name: "Technology",
      postCount: 20,
      slug: "tech",
    };
    const mockPosts = [
      {
        id: 1,
        slug: "p1",
        coverUrl: "/uploads/p1.jpg",
        title: "P1",
        categories: [],
        resume: "r1",
        author: "a1",
        createdAt: new Date(),
      },
    ];

    (prisma.category.findUnique as jest.Mock).mockResolvedValue(mockCategory);
    (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);

    const result = await getBlogPostsByCategory({ slug: "tech", page: 1 });

    expect(result.category).toBe("Technology");
    expect(result.totalPosts).toBe(20);
    expect(result.totalPages).toBe(Math.ceil(20 / 16));
    expect(result.posts).toHaveLength(1);
    expect(result.posts[0].coverUrl).toContain("/uploads/small.p1.jpg");
  });

  it("should handle category not found or no name", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogPostsByCategory({ slug: "unknown", page: 1 });

    expect(result.posts).toEqual([]);
    expect(result.category).toBe("");

    consoleSpy.mockRestore();
  });

  it("should handle invalid category name", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({
      id: 1,
      name: null,
    });
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    await getBlogPostsByCategory({ slug: "bad", page: 1 });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
