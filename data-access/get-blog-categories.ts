import { prisma } from "@/prisma/db";
import { Category } from "@prisma/client";

export async function getBlogCategories() {
  let categories: Omit<Category, "id" | "postCount">[] = [];

  try {
    const data = await prisma.category.findMany();
    categories = data.map(({ slug, name }) => ({ slug, name }));
  } catch (error) {
    console.log({ error });
  }

  return { categories };
}
