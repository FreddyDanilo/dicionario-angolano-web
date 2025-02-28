"use server";

import prisma from "@/prisma/db";
import { UpsertCategory, UpsertCategorySchema } from "./schema";

export async function upsertCategory(data: UpsertCategory) {
  UpsertCategorySchema.parse(data);

  await prisma.category.upsert({
    where: { id: data.id ?? 0 },
    update: {
      name: data.name,
      slug: data.slug,
      color: data.color,
    },
    create: {
      name: data.name,
      slug: data.slug,
      color: data.color,
    },
  });
}
