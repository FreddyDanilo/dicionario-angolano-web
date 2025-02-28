import prisma from "@/prisma/db";
import { Post } from "@prisma/client";

export async function getPostsForHighLights() {
  let posts: Post[] = [];
  try {
    posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    });
  } catch (error) {
    console.log({ error });
  }
  return { posts };
}
