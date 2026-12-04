"use client";

import { Suggestion } from "@/domains/suggestions/data-access/get-suggestions";
import { Check, X, Hourglass, Lightbulb } from "lucide-react";
import { updateSuggestionStatus } from "@/domains/suggestions/actions/suggestion.actions";
import { useState, useMemo } from "react";
import clsx from "clsx";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Pagination } from "./shared/pagination";
import { SuggestionsFilters } from "./suggestions/suggestions-filters";
import { useSort } from "@/shared/hooks/use-sort";
import { SortableHeader } from "@/shared/ui/table/sortable-header";

type FilterStatus = "all" | "APPROVED" | "DISCARDED" | "PENDING";

export function SuggestionsTable({
  suggestions: initialSuggestions,
  totalPages,
}: {
  suggestions: Suggestion[];
  totalPages: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filterStatus = (searchParams.get("status") as FilterStatus) || "all";
  const currentPage = Number(searchParams.get("page")) || 1;

  const [suggestions, setSuggestions] = useState(initialSuggestions);

  useMemo(() => {
    setSuggestions(initialSuggestions);
  }, [initialSuggestions]);

  const { items: sortedSuggestions, requestSort, sortConfig } = useSort(suggestions, { key: "createdAt", direction: "desc" });

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, value);
    });
    router.push(pathname + "?" + params.toString());
  };

  const handleStatusUpdate = async (
    id: string,
    newStatus: "APPROVED" | "DISCARDED",
  ) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s)),
    );

    const result = await updateSuggestionStatus(id, newStatus);
    if (!result.success) {
      setSuggestions(initialSuggestions);
      alert(result.message);
    }
  };

  const handlePageChange = (page: number) => {
    updateUrl({ page: String(page) });
  };

  const getStatusBadge = (status: Suggestion["status"]) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
            <Check size={12} />
            Aprovado
          </span>
        );
      case "DISCARDED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
            <X size={12} />
            Descartado
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
            <Hourglass size={12} />
            Em Análise
          </span>
        );
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/30 p-6 md:flex-row">
        <h2 className="text-lg font-semibold text-gray-900">
          Sugestões ({suggestions.length})
        </h2>

        <SuggestionsFilters
          filterStatus={filterStatus}
          onFilterChange={(val) => updateUrl({ status: val, page: "1" })}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-100 bg-gray-50/30">
            <tr>
              <SortableHeader label="Data" sortKey="createdAt" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Status" sortKey="status" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Palavra" sortKey="word" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Sugestão" sortKey="suggestion" currentSort={sortConfig} requestSort={requestSort} />
              <SortableHeader label="Autor" sortKey="name" currentSort={sortConfig} requestSort={requestSort} />
              <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedSuggestions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhuma sugestão encontrada.
                </td>
              </tr>
            ) : (
              sortedSuggestions.map((suggestion) => (
                <tr key={suggestion.id} className="group transition-colors hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {suggestion.createdAt.toLocaleDateString("pt-AO", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    {getStatusBadge(suggestion.status)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-blue-600">
                    {suggestion.word}
                  </td>
                  <td className="wrap-break-words max-w-md px-6 py-4 text-sm text-gray-500">
                    {suggestion.suggestion}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    <div className="flex flex-col">
                      <span>{suggestion.name}</span>
                      <span className="text-xs text-gray-500">
                        {suggestion.email || "-"}
                      </span>
                    </div>
                  </td>
                  <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right transition-colors group-hover:bg-gray-50">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          handleStatusUpdate(suggestion.id, "APPROVED")
                        }
                        className={clsx(
                          "rounded-lg p-2 transition-colors",
                          suggestion.status === "APPROVED"
                            ? "cursor-not-allowed bg-green-50 text-green-600 opacity-50"
                            : "text-gray-400 hover:bg-green-50 hover:text-green-600",
                        )}
                        disabled={suggestion.status === "APPROVED"}
                        title="Aprovar"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={() =>
                          handleStatusUpdate(suggestion.id, "DISCARDED")
                        }
                        className={clsx(
                          "rounded-lg p-2 transition-colors",
                          suggestion.status === "DISCARDED"
                            ? "cursor-not-allowed bg-red-50 text-red-600 opacity-50"
                            : "text-gray-400 hover:bg-red-50 hover:text-red-600",
                        )}
                        disabled={suggestion.status === "DISCARDED"}
                        title="Descartar"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(p) => updateUrl({ page: String(p) })}
        />
      )}
    </div>
  );
}
