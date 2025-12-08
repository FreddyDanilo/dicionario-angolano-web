import { getDashboardPosts } from "./get-dashboard-posts";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findMany: jest.fn(),
    },
  },
}));

describe("getDashboardPosts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return posts ordered by date", async () => {
    const mockPosts = [{ slug: "slug-1" }, { slug: "slug-2" }];
    (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);

    const result = await getDashboardPosts();

    expect(prisma.post.findMany).toHaveBeenCalledWith({
      include: { categories: true },
      orderBy: { createdAt: "desc" },
    });
    expect(result.posts).toEqual(mockPosts);
  });

  it("should handle error", async () => {
    (prisma.post.findMany as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getDashboardPosts();

    expect(result.posts).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
