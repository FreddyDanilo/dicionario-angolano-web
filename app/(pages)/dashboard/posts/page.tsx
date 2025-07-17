import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { getDashboardPosts } from "@/data-access/get-dashboard-posts";
import { ManagePosts } from "./components/manage-posts";

export default async function PostsPage() {
  const { posts } = await getDashboardPosts();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <SchemaOrg
        type="website"
        title="Gerenciar Postagens - Dashboard"
        description="Gerencie todas as postagens do blog. Visualize, edite e remova postagens."
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard/posts`}
      />

      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Postagens" },
        ]}
      />

      <ManagePosts posts={posts} />
    </div>
  );
}
