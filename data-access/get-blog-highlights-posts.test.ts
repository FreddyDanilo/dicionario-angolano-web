import { getBlogHighlightsPosts } from "./get-blog-highlights-posts";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogHighlightsPosts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return highlighted posts with modified coverUrl", async () => {
    const mockPosts = [
      {
        slug: "post-1",
        coverUrl: "https://example.com/uploads/image1.jpg",
        title: "Post 1",
      },
      {
        slug: "post-2",
        coverUrl: "https://example.com/uploads/image2.png",
        title: "Post 2",
      },
    ];

    (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);

    const result = await getBlogHighlightsPosts();

    expect(prisma.post.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: "desc" },
      take: 4,
    });

    expect(result).toEqual({
      posts: [
        {
          slug: "post-1",
          coverUrl: "https://example.com/uploads/small.image1.jpg",
          title: "Post 1",
        },
        {
          slug: "post-2",
          coverUrl: "https://example.com/uploads/small.image2.png",
          title: "Post 2",
        },
      ],
    });
  });

  it("should handle empty results", async () => {
    (prisma.post.findMany as jest.Mock).mockResolvedValue([]);

    const result = await getBlogHighlightsPosts();

    expect(result).toEqual({ posts: [] });
  });

  it("should handle errors gracefully", async () => {
    (prisma.post.findMany as jest.Mock).mockRejectedValue(
      new Error("DB Error"),
    );
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogHighlightsPosts();

    expect(result).toEqual({ posts: [] });
    expect(consoleSpy).toHaveBeenCalledWith({ error: expect.any(Error) });

    consoleSpy.mockRestore();
  });
});
