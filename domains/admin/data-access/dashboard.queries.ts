import type { Category, Post } from "@/domains/blog/domain/entities";
import { getAllPosts } from "@/domains/blog/data-access/post.repository";
import { getPublicCategories } from "@/domains/blog/data-access/category.repository";

/*
 * Dashboard reads.
 *
 * The admin works with the same ~60 posts as the public site, so paging,
 * filtering and sorting happen over the cached snapshot: one query per
 * revalidation, never one per page, button or keystroke.
 */

interface Props {
  slug: string;
}
export type PostDashboard = Post & {
  categories: Category[];
};

export async function getDashboardPost({ slug }: Props) {
  try {
    const posts = await getAllPosts();
    const post = posts.find((item) => item.slug === slug) ?? null;
    return { post };
  } catch (error) {
    console.log({ error });
    return { post: null };
  }
}

export type DashboardPost = Post & {
  categories: Category[];
};

interface GetDashboardPostsParams {
  page?: number;
  limit?: number;
  categoryId?: number;
  searchQuery?: string;
  authorQuery?: string;
  sortField?: string;
  sortOrder?: "asc" | "desc";
}

export async function getDashboardPosts({
  page = 1,
  limit = 20,
  categoryId,
  searchQuery,
  authorQuery,
  sortField = "createdAt",
  sortOrder = "desc",
}: GetDashboardPostsParams = {}): Promise<{
  posts: DashboardPost[];
  total: number;
}> {
  try {
    const posts = await getAllPosts();

    const filtered = posts.filter((post) => {
      if (post.deletedAt !== null) return false;
      if (categoryId && !post.categories.some((category) => category.id === categoryId)) {
        return false;
      }
      if (
        searchQuery &&
        !post.title.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (
        authorQuery &&
        !post.authorName.toLowerCase().includes(authorQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    const direction = sortOrder === "asc" ? 1 : -1;
    const sorted = [...filtered].sort((a, b) => {
      if (sortField === "title") return a.title.localeCompare(b.title) * direction;
      if (sortField === "authorName") {
        return a.authorName.localeCompare(b.authorName) * direction;
      }
      if (sortField === "categories") {
        return (a.categories.length - b.categories.length) * direction;
      }
      return (a.createdAt.getTime() - b.createdAt.getTime()) * direction;
    });

    const start = (page - 1) * limit;

    return { posts: sorted.slice(start, start + limit), total: sorted.length };
  } catch (error) {
    console.log({ error });
    return { posts: [], total: 0 };
  }
}

export async function getDasboardCategories() {
  try {
    const categories = await getPublicCategories();
    return { categories };
  } catch (error) {
    console.log({ error });
    return { categories: [] };
  }
}
