import { prisma } from "@/prisma/db";
import { Post } from "@prisma/client";

type PostRelated = Pick<Post, "slug" | "coverUrl" | "title">;

interface Props {
  categories: number[];
  slug: string;
}

export async function getBlogRelatedPosts({ slug, categories }: Props) {
  let relatedPosts: PostRelated[] = [];
  const totalPosts = 8;

  try {
    const data = await prisma.post.findMany({
      where: {
        categories: { some: { id: { in: categories } } },
        slug: { not: slug },
      },
      take: totalPosts,
      orderBy: { createdAt: "desc" },
    });

    relatedPosts = data.map((post) => ({
      slug: post.slug,
      coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
      title: post.title,
    }));
  } catch (error) {
    console.log({ error });
  }

  return { relatedPosts };
}
