import { getBlogPost } from "./get-blog-post";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findFirst: jest.fn(),
    },
  },
}));

describe("getBlogPost", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return a formatted blog post", async () => {
    const mockPost = {
      id: 1,
      slug: "post-1",
      title: "Post 1",
      author: "Author 1",
      createdAt: new Date(),
      updatedAt: new Date(),
      coverUrl: "/uploads/cover.jpg",
      categories: [{ id: 1, name: "Cat1" }],
      resume: "Resume",
      content: "Line1\nLine2\n\nLine3",
    };

    (prisma.post.findFirst as jest.Mock).mockResolvedValue(mockPost);

    const result = await getBlogPost({ slug: "post-1" });

    expect(prisma.post.findFirst).toHaveBeenCalledWith({
      where: { slug: "post-1" },
      include: { categories: true },
    });

    expect(result.post).toBeDefined();
    expect(result.post?.smallCoverUrl).toBe("/uploads/small.cover.jpg");
    expect(result.post?.content).toContain("</p><p>");
    expect(result.post?.content).toContain("<br>");
    expect(result.post?.keywords).toContain("post 1");
    expect(result.post?.keywords).toContain("dicionário angolano");
  });

  it("should return null if post not found", async () => {
    (prisma.post.findFirst as jest.Mock).mockResolvedValue(null);

    const result = await getBlogPost({ slug: "unknown" });

    expect(result.post).toBeNull();
  });

  it("should handle errors", async () => {
    (prisma.post.findFirst as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogPost({ slug: "err" });
    expect(result.post).toBeNull();

    consoleSpy.mockRestore();
  });
});
