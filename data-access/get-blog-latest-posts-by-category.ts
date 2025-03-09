import { prisma } from "@/prisma/db";
import { PostCategory } from "./get-blog-posts-by-category";
import { Category } from "@prisma/client";

interface Props {
  excludedPostsIds: number[];
}

export async function getBlogLatestPostsByCategory({
  excludedPostsIds,
}: Props) {
  let categoriesWithPosts: { category: Category; posts: PostCategory[] }[] = [];

  try {
    const categories = await prisma.category.findMany({
      select: { id: true, name: true, slug: true, postCount: true },
    });

    const usedPostIds = new Set(excludedPostsIds);

    const categoryPostsPromises = categories.map(async (category) => {
      const categoryPosts = await prisma.post.findMany({
        where: {
          categories: { some: { id: category.id } },
          id: { notIn: Array.from(usedPostIds) },
        },
        orderBy: { createdAt: "desc" },
        take: 8,
        include: { categories: true },
      });

      categoryPosts.forEach((post) => usedPostIds.add(post.id));

      return {
        category,
        posts: categoryPosts.map((post) => ({
          slug: post.slug,
          coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
          title: post.title,
          categories: post.categories,
          resume: post.resume,
          author: post.author,
          createdAt: post.createdAt,
        })),
      };
    });

    categoriesWithPosts = await Promise.all(categoryPostsPromises);

    categoriesWithPosts = categoriesWithPosts.sort(() => Math.random() - 0.5);
  } catch (error) {
    console.error("get-blog-latest-posts-by-category", { error });
  }

  return { categoriesWithPosts };
}
