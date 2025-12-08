import { getBlogRelatedPosts } from "./get-blog-related-posts";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogRelatedPosts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return related posts excluding the current one", async () => {
    const mockPosts = [
      { slug: "p1", coverUrl: "/uploads/p1.jpg", title: "P1" },
      { slug: "p2", coverUrl: "/uploads/p2.jpg", title: "P2" },
    ];

    (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);

    const result = await getBlogRelatedPosts({
      slug: "current-post",
      categories: [1, 2],
    });

    expect(prisma.post.findMany).toHaveBeenCalledWith({
      where: {
        categories: { some: { id: { in: [1, 2] } } },
        slug: { not: "current-post" },
      },
      take: 8,
      orderBy: { createdAt: "desc" },
    });

    expect(result.relatedPosts).toHaveLength(2);
    expect(result.relatedPosts[0].coverUrl).toContain("/uploads/small.p1.jpg");
  });

  it("should handle errors", async () => {
    (prisma.post.findMany as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogRelatedPosts({ slug: "a", categories: [] });

    expect(result.relatedPosts).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
