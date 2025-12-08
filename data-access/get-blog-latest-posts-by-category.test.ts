import { getBlogLatestPostsByCategory } from "./get-blog-latest-posts-by-category";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    category: {
      findMany: jest.fn(),
    },
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogLatestPostsByCategory", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return categories with their latest posts", async () => {
    const mockCategories = [
      { id: 1, name: "Cat1", slug: "cat-1", postCount: 5 },
      { id: 2, name: "Cat2", slug: "cat-2", postCount: 3 },
    ];

    const mockPosts1 = [
      {
        id: 101,
        slug: "p1",
        coverUrl: "/uploads/img1.jpg",
        title: "P1",
        categories: [],
        resume: "r1",
        author: "a1",
        createdAt: new Date(),
      },
      {
        id: 102,
        slug: "p2",
        coverUrl: "/uploads/img2.jpg",
        title: "P2",
        categories: [],
        resume: "r2",
        author: "a2",
        createdAt: new Date(),
      },
    ];
    const mockPosts2 = [
      {
        id: 103,
        slug: "p3",
        coverUrl: "/uploads/img3.jpg",
        title: "P3",
        categories: [],
        resume: "r3",
        author: "a3",
        createdAt: new Date(),
      },
    ];

    (prisma.category.findMany as jest.Mock).mockResolvedValue(mockCategories);

    (prisma.post.findMany as jest.Mock)
      .mockResolvedValueOnce(mockPosts1)
      .mockResolvedValueOnce(mockPosts2);

    const result = await getBlogLatestPostsByCategory({
      excludedPostsIds: [999],
    });

    expect(prisma.category.findMany).toHaveBeenCalled();
    expect(prisma.post.findMany).toHaveBeenCalledTimes(2);

    expect(result.categoriesWithPosts).toHaveLength(2);
    const cat1Result = result.categoriesWithPosts.find(
      (c) => c.category.id === 1,
    );
    expect(cat1Result).toBeDefined();
    expect(cat1Result?.posts).toHaveLength(2);
    expect(cat1Result?.posts[0].coverUrl).toContain("/uploads/small.");
  });

  it("should handle error gracefully", async () => {
    (prisma.category.findMany as jest.Mock).mockRejectedValue(
      new Error("DB Fail"),
    );
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const result = await getBlogLatestPostsByCategory({ excludedPostsIds: [] });

    expect(result).toEqual({ categoriesWithPosts: [] });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
