import { unstable_cache } from "next/cache";
import { commitWrites, runQuery, type WriteOperation } from "@/lib/firebase/client";
import type { Category, Post } from "@/domains/blog/domain/entities";

/**
 * Firestore repository for blog content.
 *
 * The blog has ~60 posts, so every public query is answered from one cached
 * snapshot instead of one query per page: 1 query per revalidation instead of
 * N queries per render. Filtering, sorting and pagination happen in memory,
 * which keeps the read count flat as traffic grows.
 *
 * Dates are serialised to ISO strings before entering `unstable_cache`: the
 * Next data cache round-trips values through JSON, and a raw `Date` would come
 * back as a string in the render anyway.
 */

const POSTS = "posts";
const CATEGORIES = "categories";

export type SerializedPost = Omit<
  Post,
  "createdAt" | "updatedAt" | "updatedContentAt" | "deletedAt"
> & {
  createdAt: string;
  updatedAt: string;
  updatedContentAt: string | null;
  deletedAt: string | null;
};

function asDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value === "string" || typeof value === "number") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  return null;
}

function serialize(post: Post): SerializedPost {
  return {
    ...post,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    updatedContentAt: post.updatedContentAt?.toISOString() ?? null,
    deletedAt: post.deletedAt?.toISOString() ?? null,
  };
}

function deserialize(post: SerializedPost): Post {
  return {
    ...post,
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
    updatedContentAt: post.updatedContentAt ? new Date(post.updatedContentAt) : null,
    deletedAt: post.deletedAt ? new Date(post.deletedAt) : null,
  };
}

function toPost(doc: Record<string, unknown> & { id: string }): Post {
  return {
    id: Number(doc.id),
    title: String(doc.title ?? ""),
    coverUrl: String(doc.coverUrl ?? ""),
    content: String(doc.content ?? ""),
    slug: String(doc.slug ?? ""),
    authorName: String(doc.authorName ?? ""),
    resume: String(doc.resume ?? ""),
    creatorId: (doc.creatorId as string | undefined) ?? null,
    categories: (doc.categories as Category[] | undefined) ?? [],
    createdAt: asDate(doc.createdAt) ?? new Date(0),
    updatedAt: asDate(doc.updatedAt) ?? new Date(0),
    updatedContentAt: asDate(doc.updatedContentAt),
    deletedAt: asDate(doc.deletedAt),
  };
}

async function fetchPosts(): Promise<SerializedPost[]> {
  const docs = await runQuery<Record<string, unknown>>(POSTS, {
    orderBy: [{ field: "createdAt", direction: "DESCENDING" }],
  });

  return docs
    .map((doc) => toPost(doc))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .map(serialize);
}

/** All posts (including soft-deleted ones), newest first, cached by tag. */
export const listPosts = unstable_cache(fetchPosts, ["posts-snapshot"], {
  tags: ["posts"],
  revalidate: false,
});

export async function getPublicPosts(): Promise<Post[]> {
  const posts = await listPosts();
  return posts.map(deserialize).filter((post) => post.deletedAt === null);
}

/** Every post, including soft-deleted ones (used for slug and id allocation). */
export async function getAllPosts(): Promise<Post[]> {
  return (await listPosts()).map(deserialize);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const decoded = decodeURIComponent(slug);
  const posts = await getPublicPosts();
  return posts.find((post) => post.slug === decoded) ?? null;
}

export async function getPostById(id: number): Promise<Post | null> {
  const posts = (await listPosts()).map(deserialize);
  return posts.find((post) => post.id === id) ?? null;
}

/** Persists a post and its category counters in a single atomic commit. */
export async function writePost(
  post: Post,
  delta: { added: number[]; removed: number[] },
): Promise<void> {
  const { id, ...data } = post;
  const operations: WriteOperation[] = [
    { type: "set", collection: POSTS, id: String(id), data },
  ];

  for (const categoryId of delta.removed) {
    operations.push({
      type: "increment",
      collection: CATEGORIES,
      id: String(categoryId),
      field: "postCount",
      amount: -1,
    });
  }

  for (const categoryId of delta.added) {
    operations.push({
      type: "increment",
      collection: CATEGORIES,
      id: String(categoryId),
      field: "postCount",
      amount: 1,
    });
  }

  await commitWrites(operations);
}

/** Soft delete: keeps the row for auditing, hides it from the site. */
export async function softDeletePost(post: Post): Promise<void> {
  const operations: WriteOperation[] = [
    {
      type: "update",
      collection: POSTS,
      id: String(post.id),
      data: { deletedAt: new Date() },
    },
  ];

  for (const category of post.categories) {
    operations.push({
      type: "increment",
      collection: CATEGORIES,
      id: String(category.id),
      field: "postCount",
      amount: -1,
    });
  }

  await commitWrites(operations);
}

export { asDate };
