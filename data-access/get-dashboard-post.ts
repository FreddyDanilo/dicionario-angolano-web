import { prisma } from "@/prisma/db";
import { Category, Post } from "@prisma/client";

interface Props {
  slug: string;
}

export type PostDashboard = Post & {
  categories: Category[];
};

export async function getDashboardPost({ slug }: Props) {
  let post: PostDashboard | null = null;

  try {
    post = await prisma.post.findFirst({
      where: { slug },
      include: { categories: true },
    });
  } catch (error) {
    console.log({ error });
  }

  return { post };
}
