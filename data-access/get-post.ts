import prisma from "@/prisma/db";
import { Category, Post } from "@prisma/client";

interface Props {
  slug: string;
}

export type PostWithCategories = Post & {
  categories: Category[];
};

export async function getPost({ slug }: Props) {
  let post: PostWithCategories | null = null;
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
