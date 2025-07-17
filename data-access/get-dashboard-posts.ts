import { prisma } from "@/prisma/db";
import { Category, Post } from "@prisma/client";

export type DashboardPost = Post & {
  categories: Category[];
};

export async function getDashboardPosts(): Promise<{ posts: DashboardPost[] }> {
  let posts: DashboardPost[] = [];

  try {
    posts = await prisma.post.findMany({
      include: { categories: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.log({ error });
  }

  return { posts };
}
