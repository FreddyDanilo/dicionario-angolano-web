import { prisma } from "@/prisma/db";
import { Category, Post } from "@prisma/client";

interface Props {
  slug: string;
}

type PostBlog = Omit<Post, "id"> & {
  keywords: string;
  smallCoverUrl: string;
  categories: Category[];
};

export async function getBlogPost({ slug }: Props) {
  let post: PostBlog | null = null;

  try {
    const decodedSlug = decodeURIComponent(slug);

    const data = await prisma.post.findFirst({
      where: { slug: decodedSlug },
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
      const smallCoverUrl = data.coverUrl.replace(
        "/uploads/",
        "/uploads/small.",
      );

      post = {
        slug: data.slug,
        title: data.title,
        author: data.author,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        coverUrl: data.coverUrl,
        categories: data.categories,
        resume: data.resume,
        content,
        keywords,
        smallCoverUrl,
      };
    }
  } catch (error) {
    console.log({ error });
  }
  return { post };
}
