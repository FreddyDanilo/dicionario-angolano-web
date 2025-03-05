import { prisma } from "@/prisma/db";
import { Category } from "@prisma/client";

export async function getBlogCategories() {
  let categories: Omit<Category, "id" | "postCount">[] = [];

  try {
    const data = await prisma.category.findMany({ orderBy: { id: "asc" } });
    categories = data.map(({ slug, name }) => ({ slug, name }));
  } catch (error) {
    console.log("get-blog-categories", { error });
  }

  return { categories };
}
