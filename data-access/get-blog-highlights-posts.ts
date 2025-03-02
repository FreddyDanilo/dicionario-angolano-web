import { prisma } from "@/prisma/db";
import { Post } from "@prisma/client";

export type PostHighlight = Pick<Post, "slug" | "coverUrl" | "title">;

export async function getBlogHighlightsPosts() {
  let posts: PostHighlight[] = [];

  try {
    const data = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    });

    posts = data.map(({ slug, coverUrl, title }) => ({
      slug,
      coverUrl: coverUrl.replace("/uploads/", "/uploads/small."),
      title,
    }));
  } catch (error) {
    console.log({ error });
  }
  return { posts };
}
