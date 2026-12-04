import { PostsTable } from "@/domains/admin/presentation/dashboard/posts-table";
import { getDashboardPosts } from "@/domains/admin/data-access/dashboard.queries";
import { getDasboardCategories } from "@/domains/admin/data-access/dashboard.queries";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";

export default async function PostsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const categoryId = searchParams.category
    ? Number(searchParams.category)
    : undefined;
  const searchQuery = searchParams.q as string | undefined;
  const authorQuery = searchParams.author as string | undefined;
  const sortField = (searchParams.sort as string) || "createdAt";
  const sortOrder = (searchParams.order as "asc" | "desc") || "desc";

  const [{ posts, total }, { categories }] = await Promise.all([
    getDashboardPosts({
      page,
      limit: 20,
      categoryId,
      searchQuery,
      authorQuery,
      sortField,
      sortOrder,
    }),
    getDasboardCategories(),
  ]);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Artigos" },
        ]}
      />
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Artigos</h1>
        <p className="text-sm text-gray-500">
          Gere todos os artigos publicados no blog.
        </p>
      </div>
      <PostsTable posts={posts} categories={categories} total={total} />
    </div>
  );
}
