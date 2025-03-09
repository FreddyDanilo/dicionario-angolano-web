import { prisma } from "@/prisma/db";
import { PostCategory } from "./get-blog-posts-by-category";

export async function getBlogLatestPosts() {
  let latestPosts: PostCategory[] = [];
  let latestPostsIds: number[] = [];

  try {
    const data = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { categories: true },
    });

    latestPosts = data.map((post) => ({
      slug: post.slug,
      coverUrl: post.coverUrl,
      title: post.title,
      categories: post.categories,
      resume: post.resume,
      author: post.author,
      createdAt: post.createdAt,
    }));

    latestPostsIds = data.map((post) => post.id);
  } catch (error) {
    console.log("get-blog-latest-posts", { error });
  }

  return { latestPosts, latestPostsIds };
}
