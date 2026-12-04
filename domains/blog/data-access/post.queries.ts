import { unstable_cache } from "next/cache";
import type { Category, Post } from "@/domains/blog/domain/entities";
import { getPostBySlug, getPublicPosts } from "./post.repository";
import { getCategoryBySlug, getPublicCategories } from "./category.repository";

/*
 * All public blog queries are answered from one cached Firestore snapshot
 * (`post.repository.listPosts`). Filtering, ordering and pagination happen in
 * memory: the blog has ~60 posts, so this is strictly cheaper than one query
 * per route and it makes a reader's visit cost zero Firestore reads.
 */

export interface GetBlogPostProps {
  slug: string;
}
export type PostBlog = {
  slug: string;
  title: string;
  author: string;
  authorAvatar: string | null;
  createdAt: Date;
  updatedAt: Date;
  updatedContentAt: Date | null;
  deletedAt: Date | null;
  coverUrl: string;
  categories: Category[];
  resume: string;
  content: string;
  keywords: string;
  smallCoverUrl: string;
};

export const getBlogPost = async ({ slug }: GetBlogPostProps) => {
  try {
    const data = await getPostBySlug(slug);

    if (!data) {
      throw new Error("POST_NOT_FOUND");
    }

    const keywords = [
      ...data.title.toLowerCase().split(" "),
      `${data.title.toLowerCase()} blog`,
      "dicionário angolano",
      "português de angola",
      "angolino",
    ].join(", ");

    const content = `<p>${data.content.replace(/\n\n/g, `</p><p>`).replace(/\n/g, "<br>")}</p>`;
    const smallCoverUrl = data.coverUrl.replace("/uploads/", "/uploads/small.");

    const post: PostBlog = {
      slug: data.slug,
      title: data.title,
      author: data.authorName,
      authorAvatar: null,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      updatedContentAt: data.updatedContentAt,
      deletedAt: data.deletedAt,
      coverUrl: data.coverUrl,
      categories: data.categories,
      resume: data.resume,
      content,
      keywords,
      smallCoverUrl,
    };

    return { post };
  } catch (error) {
    return { post: null };
  }
};

export interface GetBlogPostsByCategoryProps {
  slug: string;
  page: number;
}
export type PostCategory = {
  slug: string;
  coverUrl: string;
  title: string;
  author: string;
  createdAt: Date;
  resume: string;
  categories: Category[];
};

export const getBlogPostsByCategory = async ({ slug, page }: GetBlogPostsByCategoryProps) => {
  try {
    const postsPerPage = 16;
    const dataCategory = await getCategoryBySlug(slug);

    if (!dataCategory) {
      throw new Error("CATEGORY_NOT_FOUND");
    }

    const all = await getPublicPosts();
    const filtered = all.filter((post) =>
      post.categories.some((category) => category.slug === dataCategory.slug),
    );

    const start = (page - 1) * postsPerPage;
    const pagePosts = filtered.slice(start, start + postsPerPage);

    if (pagePosts.length === 0 && page > 1) {
      throw new Error("PAGE_NOT_FOUND");
    }

    const posts: PostCategory[] = pagePosts.map((post) => ({
      slug: post.slug,
      coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
      title: post.title,
      categories: post.categories,
      resume: post.resume,
      author: post.authorName,
      createdAt: post.createdAt,
    }));

    return {
      posts,
      totalPosts: filtered.length,
      totalPages: Math.ceil(filtered.length / postsPerPage),
      category: dataCategory.name,
    };
  } catch (error) {
    return { posts: [], totalPosts: 0, totalPages: 0, category: "" };
  }
};

export interface GetBlogLatestPostsByCategoryProps {
  excludedPostsIds: number[];
}

export const getBlogLatestPostsByCategory = async ({
  excludedPostsIds,
}: GetBlogLatestPostsByCategoryProps) => {
  let categoriesWithPosts: { category: Category; posts: PostCategory[] }[] = [];

  try {
    const [categories, posts] = await Promise.all([
      getPublicCategories(),
      getPublicPosts(),
    ]);

    const usedPostIds = new Set(excludedPostsIds);

    categoriesWithPosts = categories.map((category) => {
      const categoryPosts = posts
        .filter(
          (post) =>
            !usedPostIds.has(post.id) &&
            post.categories.some((item) => item.id === category.id),
        )
        .slice(0, 8);

      categoryPosts.forEach((post) => usedPostIds.add(post.id));

      return {
        category,
        posts: categoryPosts.map((post) => ({
          slug: post.slug,
          coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
          title: post.title,
          categories: post.categories,
          resume: post.resume,
          author: post.authorName,
          createdAt: post.createdAt,
        })),
      };
    });

    categoriesWithPosts = categoriesWithPosts.sort((a, b) =>
      a.category.name.localeCompare(b.category.name),
    );
  } catch (error) {
    console.error("get-blog-latest-posts-by-category", { error });
  }

  // Shuffle a copy per render - never mutate the cached value.
  return {
    categoriesWithPosts: [...categoriesWithPosts].sort(() => Math.random() - 0.5),
  };
};

export type PostHighlight = Pick<Post, "slug" | "coverUrl" | "title">;

export const getBlogHighlightsPosts = async () => {
  try {
    const posts = (await getPublicPosts()).slice(0, 4).map(({ slug, coverUrl, title }) => ({
      slug,
      coverUrl: coverUrl.replace("/uploads/", "/uploads/small."),
      title,
    }));

    return { posts };
  } catch (error) {
    console.log({ error });
    return { posts: [] };
  }
};

type PostRelated = Pick<Post, "slug" | "coverUrl" | "title">;

export interface GetBlogRelatedPostsProps {
  categories: number[];
  slug: string;
}

export const getBlogRelatedPosts = async ({ slug, categories }: GetBlogRelatedPostsProps) => {
  try {
    const relatedPosts: PostRelated[] = (await getPublicPosts())
      .filter(
        (post) =>
          post.slug !== slug &&
          post.categories.some((category) => categories.includes(category.id)),
      )
      .slice(0, 8)
      .map((post) => ({
        slug: post.slug,
        coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
        title: post.title,
      }));

    return { relatedPosts };
  } catch (error) {
    console.log({ error });
    return { relatedPosts: [] };
  }
};

export const getBlogLatestPosts = async () => {
  try {
    const data = (await getPublicPosts()).slice(0, 3);

    const latestPosts: PostCategory[] = data.map((post) => ({
      slug: post.slug,
      coverUrl: post.coverUrl,
      title: post.title,
      categories: post.categories,
      resume: post.resume,
      author: post.authorName,
      createdAt: post.createdAt,
    }));

    return { latestPosts, latestPostsIds: data.map((post) => post.id) };
  } catch (error) {
    console.error("get-blog-latest-posts", { error });
    return { latestPosts: [], latestPostsIds: [] };
  }
};
