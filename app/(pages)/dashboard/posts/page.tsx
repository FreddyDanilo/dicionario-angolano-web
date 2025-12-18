import { PostsTable } from "@/app/components/dashboard/posts-table";
import { getDashboardPosts } from "@/data-access/get-dashboard-posts";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

export default async function PostsPage() {
  const { posts } = await getDashboardPosts();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Artigos" },
        ]}
      />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-700">Gerenciar Artigos</h1>
      </div>
      <PostsTable posts={posts} />
    </div>
  );
}
