import { getDashboardPost } from "./get-dashboard-post";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    post: {
      findFirst: jest.fn(),
    },
  },
}));

describe("getDashboardPost", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return post by slug", async () => {
    const mockPost = { slug: "slug-1", title: "Title 1", categories: [] };
    (prisma.post.findFirst as jest.Mock).mockResolvedValue(mockPost);

    const result = await getDashboardPost({ slug: "slug-1" });

    expect(prisma.post.findFirst).toHaveBeenCalledWith({
      where: { slug: "slug-1" },
      include: { categories: true },
    });
    expect(result.post).toEqual(mockPost);
  });

  it("should return null on error", async () => {
    (prisma.post.findFirst as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getDashboardPost({ slug: "slug-1" });

    expect(result.post).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
