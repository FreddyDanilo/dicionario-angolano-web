import { getBlogLatestPosts } from "./get-blog-latest-posts";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getBlogLatestPosts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return latest posts and their IDs", async () => {
    const mockPosts = [
      {
        id: 1,
        slug: "p1",
        coverUrl: "u1",
        title: "t1",
        categories: [],
        resume: "r1",
        author: "a1",
        createdAt: new Date(),
      },
      {
        id: 2,
        slug: "p2",
        coverUrl: "u2",
        title: "t2",
        categories: [],
        resume: "r2",
        author: "a2",
        createdAt: new Date(),
      },
    ];

    (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);

    const result = await getBlogLatestPosts();

    expect(result.latestPosts).toHaveLength(2);
    expect(result.latestPostsIds).toEqual([1, 2]);
    expect(result.latestPosts[0].slug).toBe("p1");
  });

  it("should handle errors", async () => {
    (prisma.post.findMany as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getBlogLatestPosts();

    expect(result.latestPosts).toEqual([]);
    expect(result.latestPostsIds).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
