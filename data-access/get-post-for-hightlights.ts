import prisma from "@/prisma/db";

export async function getPostsForHighLights() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "asc" },
    take: 4,
  });
  return { posts };
}
