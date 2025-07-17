"use server";

import { prisma } from "@/prisma/db";
import { revalidatePath } from "next/cache";

export async function deletePost(postId: number) {
  try {
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: { categories: true },
    });

    if (!post) {
      throw new Error("Post não encontrado");
    }

    if (post.categories.length > 0) {
      const categoryIds = post.categories.map((category) => category.id);
      await prisma.category.updateMany({
        where: { id: { in: categoryIds } },
        data: { postCount: { decrement: 1 } },
      });
    }

    await prisma.post.delete({
      where: { id: postId },
    });

    revalidatePath("/dashboard/posts");
    return { success: true, message: "Post deletado com sucesso!" };
  } catch (error) {
    console.error("Erro ao deletar post:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao deletar post",
    };
  }
}
