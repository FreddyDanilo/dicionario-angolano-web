import { prisma } from "@/prisma/db";
import { Category, Post } from "@prisma/client";

interface Props {
  slug: string;
  page: number;
}

export type PostWithCategories = Post & { categories: Category[] };

export type PostCategory = Pick<
  PostWithCategories,
  | "slug"
  | "coverUrl"
  | "title"
  | "author"
  | "createdAt"
  | "resume"
  | "categories"
>;

export async function getBlogPostsByCategory({ slug, page }: Props) {
  const postsPerPage = 16;
  let category = "";
  let totalPages = 0;
  let totalPosts = 0;
  let posts: PostCategory[] = [];

  try {
    const decodedSlug = decodeURIComponent(slug);

    const dataCategory = await prisma.category.findUnique({
      where: { slug: decodedSlug },
    });

    if (!dataCategory?.name) {
      throw new Error();
    }

    category = dataCategory.name;

    const data = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      where: { categories: { some: { slug: decodedSlug } } },
      include: { categories: true },
      skip: (page - 1) * postsPerPage,
      take: postsPerPage,
    });

    posts = data.map((post) => ({
      slug: post.slug,
      coverUrl: post.coverUrl.replace("/uploads/", "/uploads/small."),
      title: post.title,
      categories: post.categories,
      resume: post.resume,
      author: post.author,
      createdAt: post.createdAt,
    }));

    totalPosts = dataCategory.postCount;
    totalPages = Math.ceil(totalPosts / postsPerPage);
  } catch (error) {
    console.log({ error });
  }

  return { posts, totalPosts, totalPages, category };
}
