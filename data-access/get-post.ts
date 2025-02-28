import prisma from "@/prisma/db";

interface Props {
  slug: string;
}

export async function getPost({ slug }: Props) {
  const post = await prisma.post.findFirst({ where: { slug } });
  return { post };
}
