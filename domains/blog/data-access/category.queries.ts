import type { Category } from "@/domains/blog/domain/entities";
import { getPublicCategories } from "./category.repository";

/*
 * The alphabet list is static; only the blog categories come from Firestore,
 * and they come from a cached snapshot (1 query per revalidation, 0 per view).
 */

interface Props {
  id: string | null;
}
export function getCategory({ id }: Props) {
  return { category: CATEGORIES.find((item) => item === id) };
}
export const CATEGORIES = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
export function getCategories() {
  return { categories: CATEGORIES };
}
export const getBlogCategories = async () => {
  try {
    const categories: Omit<Category, "id" | "postCount" | "deletedAt">[] = (
      await getPublicCategories()
    ).map(({ slug, name }) => ({ slug, name }));

    return { categories };
  } catch (error) {
    console.log("get-blog-categories", { error });
    return { categories: [] };
  }
};
