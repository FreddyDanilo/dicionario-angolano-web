"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Pagination } from "./shared/pagination";
import { useSort } from "@/shared/hooks/use-sort";
import { SortableHeader } from "@/shared/ui/table/sortable-header";

export function FailedSearchesTable({
  searches,
  totalPages,
}: {
  searches: any[];
  totalPages: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, value);
    });
    router.push(pathname + "?" + params.toString());
  };

  const handlePageChange = (page: number) => {
    updateUrl({ page: String(page) });
  };

  const { items: sortedSearches, requestSort, sortConfig } = useSort(searches, { key: "count", direction: "desc" });

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-100 bg-gray-50/30">
            <tr>
              <SortableHeader label="Termo Pesquisado" sortKey="query" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Número de Tentativas" sortKey="count" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Última Tentativa" sortKey="updatedAt" currentSort={sortConfig} requestSort={requestSort} />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {searches.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhuma pesquisa encontrada.
                </td>
              </tr>
            ) : (
              sortedSearches.map((search) => (
                <tr key={search.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    "{search.query}"
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    <span className="inline-flex items-center justify-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                      {search.count}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {new Date(search.updatedAt).toLocaleDateString("pt-AO", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="border-t border-gray-100 p-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
