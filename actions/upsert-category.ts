"use server";
import { z } from "zod";

import { prisma } from "@/prisma/db";

export async function upsertCategory(data: UpsertCategory) {
  UpsertCategorySchema.parse(data);

  await prisma.category.upsert({
    where: { id: data.id ?? 0 },
    update: { name: data.name, slug: data.slug },
    create: { name: data.name, slug: data.slug },
  });
}

export const UpsertCategorySchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(2, "O nome da categoria deve ter pelo menos 2 caracteres"),
  slug: z.string(),
  color: z.string().min(3, "A cor deve ter pelo menos 3 caracteres"),
});

export type UpsertCategory = z.infer<typeof UpsertCategorySchema>;
