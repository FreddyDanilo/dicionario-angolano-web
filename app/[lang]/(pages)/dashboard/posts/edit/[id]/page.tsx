import { PostForm } from "@/domains/admin/presentation/dashboard/post-form";
import { getDasboardCategories } from "@/domains/admin/data-access/dashboard.queries";
import { getPostById } from "@/domains/blog/data-access/post.repository";
import { getUserById } from "@/domains/users/data-access/user.repository";
import { notFound } from "next/navigation";
import { UpsertPost } from "@/domains/blog/domain/post.schema";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { verifyAuth } from "@/lib/auth-server";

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

  const [auth, post, { categories }] = await Promise.all([
    verifyAuth(),
    getPostById(postId),
    getDasboardCategories(),
  ]);

  if (!post) {
    notFound();
  }

  const userRecord = await getUserById(auth.userId);
  const user = userRecord
    ? { name: userRecord.name, avatarUrl: userRecord.avatarUrl }
    : null;

  const initialData: Partial<UpsertPost> & { id: number } = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    author: post.authorName,
    coverUrl: post.coverUrl,
    resume: post.resume,
    content: post.content,
    categories: post.categories.map((c) => String(c.id)),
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
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Editar Artigo</h1>
        <p className="text-sm text-gray-500">Altere os detalhes do artigo.</p>
      </div>
      <PostForm
        categories={categories}
        initialData={initialData}
        userName={user?.name || ""}
        userAvatar={user?.avatarUrl}
      />
    </div>
  );
}
