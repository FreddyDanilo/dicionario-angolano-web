"use client";

import { DashboardPost } from "@/domains/admin/data-access/dashboard.queries";
import { Plus, FileText } from "lucide-react";
import { Link } from "@/shared/ui/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PostsFilters } from "./posts/posts-filters";
import { PostsTableHeader } from "./posts/posts-table-header";
import { PostsTableRow } from "./posts/posts-table-row";
import { Pagination } from "./shared/pagination";

interface PostsTableProps {
  posts: DashboardPost[];
  categories: { id: number; name: string }[];
  total: number;
}

export function PostsTable({ posts, categories, total }: PostsTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filterCategory = searchParams.get("category") || "all";
  const filterTitle = searchParams.get("q") || "";
  const filterAuthor = searchParams.get("author") || "";
  const sortField = searchParams.get("sort") || "createdAt";
  const sortOrder = (searchParams.get("order") as "asc" | "desc") || "desc";
  const currentPage = Number(searchParams.get("page")) || 1;
  const itemsPerPage = 20;

  const totalPages = Math.ceil(total / itemsPerPage);

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    router.push(pathname + "?" + params.toString());
  };

  const handleFilterChange = (key: string, value: string) => {
    if (key === "category") {
      updateUrl({ category: value === "all" ? "" : value, page: "1" });
    } else {
      updateUrl({ [key]: value, page: "1" });
    }
  };

  const handleSort = (field: string) => {
    let newOrder: "asc" | "desc" = "asc";
    if (sortField === field && sortOrder === "asc") {
      newOrder = "desc";
    }
    updateUrl({ sort: field, order: newOrder, page: "1" });
  };

  const handlePageChange = (page: number) => {
    updateUrl({ page: String(page) });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="flex flex-col gap-4 border-b border-gray-100 bg-gray-50/30 p-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <h2 className="text-lg font-semibold text-gray-900">
            Artigos Publicados ({total})
          </h2>
          <Link
            href="/dashboard/posts/add"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-all hover:bg-blue-700 md:hidden"
          >
            <Plus size={16} />
            Novo Artigo
          </Link>
        </div>

        <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center">
          <PostsFilters
            categories={categories}
            filterCategory={filterCategory}
            filterTitle={filterTitle}
            filterAuthor={filterAuthor}
            onFilterChange={handleFilterChange}
          />
          <div className="flex-1" />
          <Link
            href="/dashboard/posts/add"
            className="hidden items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-all hover:bg-blue-700 md:flex"
          >
            <Plus size={16} />
            Novo Artigo
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <PostsTableHeader
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
          <tbody className="divide-y divide-gray-100">
            {posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhum artigo encontrado.
                </td>
              </tr>
            ) : (
              posts.map((post) => <PostsTableRow key={post.id} post={post} />)
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
