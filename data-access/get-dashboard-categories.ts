import { prisma } from "@/prisma/db";
import { Category } from "@prisma/client";

export async function getDasboardCategories() {
  let categories: Category[] = [];

  try {
    categories = await prisma.category.findMany();
  } catch (error) {
    console.log({ error });
  }

  return { categories };
}
