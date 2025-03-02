"use server";

import { prisma } from "@/prisma/db";
import { UpsertPost, UpsertPostSchema } from "./schema";

export async function upsertPost(data: UpsertPost) {
  UpsertPostSchema.parse(data);

  const categoryIds = data.categories.map((categoryId) => ({ id: categoryId }));

  await prisma.$transaction(async (prisma) => {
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
      await prisma.category.update({
        where: { id: categoryId },
        data: { postCount: { increment: 1 } },
      });
    }
  });
}
