import { prisma } from "@/prisma/db";
import { Post } from "@prisma/client";

type PostForHighlights = Pick<Post, "slug" | "coverUrl" | "title">;

export async function getPostsForHighLights() {
  let posts: PostForHighlights[] = [];

  try {
    const data = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    });

    posts = data.map(({ slug, coverUrl, title }) => ({
      slug,
      coverUrl,
      title,
    }));
  } catch (error) {
    console.log({ error });
  }
  return { posts };
}
