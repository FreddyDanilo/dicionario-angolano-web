"use server";

import { UpsertPost } from "@/domains/blog/domain/post.schema";
import { hasMinimumRole, Role } from "@/lib/auth";
import { verifyRole } from "@/lib/auth-server";
import { revalidatePath, updateTag } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { PostCategory } from "@/domains/blog/data-access/post.queries";
import { rateLimit } from "@/lib/rate-limit";
import type { Category, Post } from "@/domains/blog/domain/entities";
import {
  getAllPosts,
  getPublicPosts,
  softDeletePost,
  writePost,
} from "@/domains/blog/data-access/post.repository";
import { getPublicCategories } from "@/domains/blog/data-access/category.repository";
import { getUserById } from "@/domains/users/data-access/user.repository";

export async function upsertPost(data: UpsertPost) {
  try {
    const payload = await verifyRole(["SUPER_ADMIN", "ADMIN", "AUTHOR"]);
    const userRole = payload.role as Role;
    const userId = payload.sub as string;
    const { UpsertPostSchema } = await import("@/domains/blog/domain/post.schema");
    const validatedData = UpsertPostSchema.parse(data);

    const [user, allPosts, categories] = await Promise.all([
      getUserById(userId),
      await getAllPosts(),
      getPublicCategories(),
    ]);

    const categoriesAsNumbers = validatedData.categories.map(Number);
    const selectedCategories: Category[] = categoriesAsNumbers
      .map((categoryId) => categories.find((category) => category.id === categoryId))
      .filter((category): category is Category => Boolean(category));

    const existingPost = data.id
      ? allPosts.find((post) => post.id === data.id) ?? null
      : null;

    if (existingPost && !hasMinimumRole(userRole, "ADMIN") && existingPost.creatorId !== userId) {
      throw new Error("Sem permissão para editar este artigo");
    }

    let finalSlug = validatedData.slug;

    if (!existingPost || !finalSlug) {
      const { generateSlug } = await import("@/shared/helpers/generate-slug");
      const baseSlug = generateSlug(validatedData.title);

      finalSlug = baseSlug;
      let suffix = 0;

      while (
        allPosts.some(
          (post) => post.slug === finalSlug && post.id !== existingPost?.id,
        )
      ) {
        suffix += 1;
        finalSlug = `${baseSlug}-${suffix}`;
      }
    }

    const hasContentChanged =
      !existingPost ||
      existingPost.title !== validatedData.title ||
      existingPost.coverUrl !== validatedData.coverUrl ||
      existingPost.resume !== (validatedData.resume || "") ||
      existingPost.content !== validatedData.content;

    const now = new Date();

    const post: Post = {
      id: existingPost?.id ?? nextPostId(allPosts),
      title: validatedData.title,
      coverUrl: validatedData.coverUrl,
      content: validatedData.content,
      resume: validatedData.resume ?? "",
      slug: finalSlug,
      authorName: user?.name || "Autor Desconhecido",
      creatorId: existingPost?.creatorId ?? userId,
      categories: selectedCategories,
      createdAt: existingPost?.createdAt ?? now,
      updatedAt: now,
      updatedContentAt: hasContentChanged
        ? now
        : existingPost?.updatedContentAt ?? null,
      deletedAt: existingPost?.deletedAt ?? null,
    };

    const previousCategoryIds = new Set(
      (existingPost?.categories ?? []).map((category) => category.id),
    );
    const nextCategoryIds = new Set(selectedCategories.map((category) => category.id));

    await writePost(post, {
      added: [...nextCategoryIds].filter((id) => !previousCategoryIds.has(id)),
      removed: [...previousCategoryIds].filter((id) => !nextCategoryIds.has(id)),
    });

    updateTag("posts");
    updateTag("categories");
    revalidatePath("/pt/dashboard/posts");
    revalidatePath("/en/dashboard/posts");
    revalidatePath("/pt/blog");
    revalidatePath("/en/blog");
    revalidatePath(`/pt/blog/${post.slug}`);
    revalidatePath(`/en/blog/${post.slug}`);

    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao processar este pedido." };
  }
}

function nextPostId(posts: Post[]): number {
  return posts.reduce((max, post) => Math.max(max, post.id), 0) + 1;
}

export async function deletePost(postId: number) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);
  try {
    const posts = await getAllPosts();
    const post = posts.find((item) => item.id === postId);

    if (!post) {
      throw new Error("Post não encontrado");
    }

    await softDeletePost(post);

    updateTag("posts");
    updateTag("categories");
    revalidatePath("/pt/dashboard/posts");
    revalidatePath("/en/dashboard/posts");
    revalidatePath("/pt/blog");
    revalidatePath("/en/blog");
    revalidatePath(`/pt/blog/${post.slug}`);
    revalidatePath(`/en/blog/${post.slug}`);

    return { success: true, message: "Post deletado com sucesso!" };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Erro ao deletar post:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao deletar post",
    };
  }
}

export const getBlogSearchResults = async (query: string) => {
  if (typeof query !== "string" || !query) return [];

  /*
   * SECURITY / COST: `query` is attacker-controlled AND becomes part of the
   * cache key, so an unthrottled caller could mint unlimited cache entries
   * (cache flooding) while forcing a database query each time. Bound both the
   * request rate and the key length.
   *
   * The search itself runs against the cached snapshot - Firestore has no
   * full-text `LIKE`, and with ~60 posts an in-memory scan is exact and free.
   */
  const { ok } = await rateLimit("blog-search", {
    limit: 30,
    windowMs: 60_000,
  });
  if (!ok) return [];

  const safeQuery = query.slice(0, 100).toLowerCase();

  try {
    const posts = await getPublicPosts();

    const results: PostCategory[] = posts
      .filter((post) => {
        return (
          post.title.toLowerCase().includes(safeQuery) ||
          post.resume.toLowerCase().includes(safeQuery) ||
          post.content.toLowerCase().includes(safeQuery)
        );
      })
      .slice(0, 50)
      .map((post) => ({
        slug: post.slug,
        coverUrl: post.coverUrl,
        title: post.title,
        categories: post.categories,
        resume: post.resume,
        author: post.authorName,
        createdAt: post.createdAt,
      }));

    return results;
  } catch (error) {
    return [];
  }
};
