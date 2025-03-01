import { prisma } from "@/prisma/db";
import { Category, Post } from "@prisma/client";

interface Props {
  slug: string;
}

export type PostWithCategories = Omit<Post, "id"> & {
  resume: string;
  keywords: string;
  categories: Omit<Category, "id">[];
};

export async function getPost({ slug }: Props) {
  let post: PostWithCategories | null = null;

  try {
    const data = await prisma.post.findFirst({
      where: { slug },
      include: { categories: true },
    });

    if (data) {
      const keywords = [
        ...data.title.toLowerCase().split(" "),
        `${data.title.toLowerCase()} blog`,
        "dicionário angolano",
        "português de angola",
        "angolino",
      ].join(", ");

      const content = `<p>${data.content.replace(/\n\n/g, `</p><p>`).replace(/\n/g, "<br>")}</p>`;
      const resume = `${data.content.slice(0, 150)}...`;

      post = {
        slug: data.slug,
        title: data.title,
        author: data.author,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        coverUrl: data.coverUrl,
        categories: data.categories,
        resume,
        content,
        keywords,
      };
    }
  } catch (error) {
    console.log({ error });
  }
  return { post };
}
