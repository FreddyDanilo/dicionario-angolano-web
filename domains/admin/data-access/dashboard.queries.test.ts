import { getDashboardPosts, getDashboardPost, getDasboardCategories } from "./dashboard.queries";
import { getAllPosts } from "@/domains/blog/data-access/post.repository";
import { getPublicCategories } from "@/domains/blog/data-access/category.repository";

jest.mock("@/domains/blog/data-access/post.repository", () => ({ getAllPosts: jest.fn() }));
jest.mock("@/domains/blog/data-access/category.repository", () => ({
  getPublicCategories: jest.fn(),
}));

const category = { id: 1, name: "Cultura", slug: "cultura", postCount: 0, deletedAt: null };

const makePost = (id: number, title: string, deletedAt: Date | null = null) => ({
  id,
  title,
  slug: `post-${id}`,
  coverUrl: "",
  content: "",
  resume: "",
  authorName: "Freddy",
  creatorId: "u1",
  categories: [category],
  createdAt: new Date(2024, 0, id),
  updatedAt: new Date(),
  updatedContentAt: null,
  deletedAt,
});

describe("dashboard queries", () => {
  afterEach(() => jest.clearAllMocks());

  it("finds a post by slug", async () => {
    (getAllPosts as jest.Mock).mockResolvedValue([makePost(1, "Primeiro")]);

    const { post } = await getDashboardPost({ slug: "post-1" });

    expect(post?.title).toBe("Primeiro");
  });

  it("hides deleted posts and paginates in memory", async () => {
    (getAllPosts as jest.Mock).mockResolvedValue([
      makePost(1, "A"),
      makePost(2, "B"),
      makePost(3, "C", new Date()),
    ]);

    const { posts, total } = await getDashboardPosts({ page: 1, limit: 1 });

    expect(total).toBe(2);
    expect(posts).toHaveLength(1);
  });

  it("filters by title", async () => {
    (getAllPosts as jest.Mock).mockResolvedValue([makePost(1, "Kuduro"), makePost(2, "Semba")]);

    const { posts } = await getDashboardPosts({ searchQuery: "kud" });

    expect(posts.map((item) => item.title)).toEqual(["Kuduro"]);
  });

  it("lists the public categories", async () => {
    (getPublicCategories as jest.Mock).mockResolvedValue([category]);

    const { categories } = await getDasboardCategories();

    expect(categories).toEqual([category]);
  });
});
