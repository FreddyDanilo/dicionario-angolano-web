import { unstable_cache } from "next/cache";
import { runQuery } from "@/lib/firebase/client";
import type { Category } from "@/domains/blog/domain/entities";
import { asDate } from "./post.repository";

const COLLECTION = "categories";

type SerializedCategory = Omit<Category, "deletedAt"> & { deletedAt: string | null };

function toCategory(doc: Record<string, unknown> & { id: string }): Category {
  return {
    id: Number(doc.id),
    name: String(doc.name ?? ""),
    slug: String(doc.slug ?? ""),
    postCount: Number(doc.postCount ?? 0),
    deletedAt: asDate(doc.deletedAt),
  };
}

async function fetchCategories(): Promise<SerializedCategory[]> {
  /*
   * No `orderBy`: the numeric id only exists in the document name, and
   * Firestore excludes documents whose ordered field is missing. Sorting by
   * id in memory keeps the query complete and the order stable.
   */
  const docs = await runQuery<Record<string, unknown>>(COLLECTION);

  return docs
    .map(toCategory)
    .sort((a, b) => a.id - b.id)
    .map((category) => ({
      ...category,
      deletedAt: category.deletedAt?.toISOString() ?? null,
    }));
}

export const listCategories = unstable_cache(fetchCategories, ["categories-snapshot"], {
  tags: ["categories"],
  revalidate: false,
});

export async function getPublicCategories(): Promise<Category[]> {
  const categories = await listCategories();
  return categories
    .map((category) => ({
      ...category,
      deletedAt: category.deletedAt ? new Date(category.deletedAt) : null,
    }))
    .filter((category) => category.deletedAt === null);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const decoded = decodeURIComponent(slug);
  const categories = await getPublicCategories();
  return categories.find((category) => category.slug === decoded) ?? null;
}

export async function getCategoryById(id: number): Promise<Category | null> {
  const categories = await getPublicCategories();
  return categories.find((category) => category.id === id) ?? null;
}
