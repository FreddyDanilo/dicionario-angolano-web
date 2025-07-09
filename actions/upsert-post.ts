"use server";

import { prisma } from "@/prisma/db";
import { z } from "zod";

export async function upsertPost(data: UpsertPost) {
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

const countWords = (str: string): number =>
  str.split(/\s+/).filter(Boolean).length;

export const UpsertPostSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(5, "O título precisa ter no mínimo 5 caracteres"),
  coverUrl: z.string(),
  resume: z
    .string()
    .min(5, "O resumo precisa ter no mínimo 50 caracteres")
    .max(250, "O resumo deve ter no mínimo 250 caracteres"),
  content: z.string().refine((val) => countWords(val) >= 200, {
    message: "O conteúdo deve ter pelo menos 200 palavras",
  }),
  slug: z.string(),
  author: z.string().min(3, "O nome do autor deve ter pelo menos 3 caracteres"),
  categories: z
    .array(z.number())
    .min(1, "Pelo menos uma categoria é obrigatória"),
});

export type UpsertPost = z.infer<typeof UpsertPostSchema>;
