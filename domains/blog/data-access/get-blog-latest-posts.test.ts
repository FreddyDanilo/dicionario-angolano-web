import { getBlogLatestPostsByCategory, getBlogLatestPosts } from "./post.queries";
import { getPublicPosts } from "./post.repository";
import { getPublicCategories } from "./category.repository";

jest.mock("./post.repository", () => ({ getPublicPosts: jest.fn() }));
jest.mock("./category.repository", () => ({ getPublicCategories: jest.fn() }));

const category = { id: 1, name: "Cultura", slug: "cultura", postCount: 1, deletedAt: null };

const post = (id: number, slug: string, categoryIds: number[]) => ({
  id,
  slug,
  title: slug,
  coverUrl: `/uploads/${slug}.webp`,
  content: "",
  resume: "",
  authorName: "Autor",
  creatorId: null,
  categories: categoryIds.map((categoryId) => ({ ...category, id: categoryId })),
  createdAt: new Date(),
  updatedAt: new Date(),
  updatedContentAt: null,
  deletedAt: null,
});

describe("blog snapshot queries", () => {
  beforeEach(() => {
    (getPublicCategories as jest.Mock).mockResolvedValue([category]);
    (getPublicPosts as jest.Mock).mockResolvedValue([post(1, "a", [1]), post(2, "b", [1])]);
  });

  afterEach(() => jest.clearAllMocks());

  it("groups the newest post per category and honours the exclusions", async () => {
    const { categoriesWithPosts } = await getBlogLatestPostsByCategory({
      excludedPostsIds: [1],
    });

    expect(categoriesWithPosts).toHaveLength(1);
    expect(categoriesWithPosts[0].posts.map((item) => item.slug)).toEqual(["b"]);
  });

  it("returns the three latest posts", async () => {
    const { latestPosts, latestPostsIds } = await getBlogLatestPosts();

    expect(latestPosts).toHaveLength(2);
    expect(latestPostsIds).toEqual([1, 2]);
  });
});
