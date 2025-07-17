"use server";

import { prisma } from "@/prisma/db";
import type { UpsertPost } from "@/schemas/upsert-post-schema";

export async function upsertPost(data: UpsertPost) {
  const { UpsertPostSchema } = await import("@/schemas/upsert-post-schema");
  UpsertPostSchema.parse(data);

  const categoryIds = data.categories.map((categoryId) => ({ id: categoryId }));

  await prisma.$transaction(async (prisma) => {
    let existingCategoryIds: number[] = [];

    if (data.id) {
      const existingPost = await prisma.post.findUnique({
        where: { id: data.id },
        select: { categories: { select: { id: true } } },
      });

      if (existingPost) {
        existingCategoryIds = existingPost.categories.map(
          (category) => category.id,
        );
      }
    }

    const removedCategoryIds = existingCategoryIds.filter(
      (id) => !data.categories.includes(id),
    );

    if (removedCategoryIds.length > 0) {
      await prisma.category.updateMany({
        where: { id: { in: removedCategoryIds } },
        data: { postCount: { decrement: 1 } },
      });
    }

    await prisma.post.upsert({
      where: { id: data.id ?? 0 },
      update: {
        title: data.title,
        coverUrl: data.coverUrl,
        content: data.content,
        slug: data.slug,
        author: data.author,
        categories: { set: categoryIds },
        resume: data.resume,
      },
      create: {
        title: data.title,
        coverUrl: data.coverUrl,
        content: data.content,
        resume: data.resume,
        slug: data.slug,
        author: data.author,
        categories: { connect: categoryIds },
      },
    });

    for (const categoryId of data.categories) {
      if (!existingCategoryIds.includes(categoryId)) {
        await prisma.category.update({
          where: { id: categoryId },
          data: { postCount: { increment: 1 } },
        });
      }
    }
  });
}
