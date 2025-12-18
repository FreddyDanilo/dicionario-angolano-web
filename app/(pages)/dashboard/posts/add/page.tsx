import { PostForm } from "@/app/components/dashboard/post-form";
import { getDasboardCategories } from "@/data-access/get-dashboard-categories";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

export default async function AddPostPage() {
  const { categories } = await getDasboardCategories();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Artigos", href: "/dashboard/posts" },
          { label: "Novo Artigo" },
        ]}
      />
      <h1 className="text-2xl font-bold text-gray-700">Novo Artigo</h1>
      <PostForm categories={categories} />
    </div>
  );
}
