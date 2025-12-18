import { PostForm } from "@/app/components/dashboard/post-form";
import { getDasboardCategories } from "@/data-access/get-dashboard-categories";
import { prisma } from "@/prisma/db";
import { notFound } from "next/navigation";
import { UpsertPost } from "@/schemas/upsert-post-schema";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = parseInt(id);

  if (isNaN(postId)) {
    notFound();
  }

  const [post, { categories }] = await Promise.all([
    prisma.post.findUnique({
      where: { id: postId },
      include: { categories: true },
    }),
    getDasboardCategories(),
  ]);

  if (!post) {
    notFound();
  }

  const initialData: Partial<UpsertPost> & { id: number } = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    author: post.author,
    coverUrl: post.coverUrl,
    resume: post.resume,
    content: post.content,
    categories: post.categories.map((c) => c.id),
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Artigos", href: "/dashboard/posts" },
          { label: "Editar Artigo" },
        ]}
      />
      <h1 className="text-2xl font-bold text-gray-700">Editar Artigo</h1>
      <PostForm categories={categories} initialData={initialData} />
    </div>
  );
}
