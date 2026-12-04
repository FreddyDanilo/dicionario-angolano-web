import { PostForm } from "@/domains/admin/presentation/dashboard/post-form";
import { getDasboardCategories } from "@/domains/admin/data-access/dashboard.queries";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { verifyAuth } from "@/lib/auth-server";
import { getUserById } from "@/domains/users/data-access/user.repository";

export default async function AddPostPage() {
  const [auth, { categories }] = await Promise.all([
    verifyAuth(),
    getDasboardCategories(),
  ]);

  const userRecord = await getUserById(auth.userId);
  const user = userRecord
    ? { name: userRecord.name, avatarUrl: userRecord.avatarUrl }
    : null;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Artigos", href: "/dashboard/posts" },
          { label: "Novo Artigo" },
        ]}
      />
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Novo Artigo</h1>
        <p className="text-sm text-gray-500">
          Crie um novo artigo para o blog.
        </p>
      </div>
      <PostForm
        categories={categories}
        userName={user?.name || ""}
        userAvatar={user?.avatarUrl}
      />
    </div>
  );
}
