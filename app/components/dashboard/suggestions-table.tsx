"use client";

import { Suggestion } from "@/data-access/get-suggestions";
import { Check, X, Hourglass } from "lucide-react";
import { updateSuggestionStatus } from "@/actions/update-suggestion-status";
import { useState, useMemo } from "react";
import clsx from "clsx";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Pagination } from "./shared/pagination";
import { SuggestionsFilters } from "./suggestions/suggestions-filters";

type FilterStatus = "all" | "approved" | "discarded" | "pending";

export function SuggestionsTable({
  suggestions: initialSuggestions,
}: {
  suggestions: Suggestion[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filterStatus = (searchParams.get("status") as FilterStatus) || "all";
  const currentPage = Number(searchParams.get("page")) || 1;
  const itemsPerPage = 20;

  const [suggestions, setSuggestions] = useState(initialSuggestions);

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, value);
    });
    router.push(pathname + "?" + params.toString());
  };

  const handleStatusUpdate = async (
    id: string,
    newStatus: "approved" | "discarded",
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

  const filteredSuggestions = useMemo(() => {
    return suggestions.filter((suggestion) => {
      if (filterStatus === "all") return true;
      return suggestion.status === filterStatus;
    });
  }, [suggestions, filterStatus]);

  const totalPages = Math.ceil(filteredSuggestions.length / itemsPerPage);
  const paginatedSuggestions = filteredSuggestions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const getStatusBadge = (status: Suggestion["status"]) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
            <Check size={12} />
            Aprovado
          </span>
        );
      case "discarded":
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
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 p-4 md:flex-row">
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
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Data
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Palavra
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Sugestão
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Autor
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedSuggestions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  Nenhuma sugestão encontrada para este filtro.
                </td>
              </tr>
            ) : (
              paginatedSuggestions.map((suggestion) => (
                <tr key={suggestion.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                    {suggestion.createdAt.toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(suggestion.status)}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-blue-600">
                    {suggestion.word}
                  </td>
                  <td className="wrap-break-words max-w-md px-6 py-4 text-sm text-gray-500">
                    {suggestion.suggestion}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    <div className="flex flex-col">
                      <span>{suggestion.name}</span>
                      <span className="text-xs text-gray-500">
                        {suggestion.email || "-"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          handleStatusUpdate(suggestion.id, "approved")
                        }
                        className={clsx(
                          "rounded-lg p-2 transition-colors",
                          suggestion.status === "approved"
                            ? "cursor-not-allowed bg-green-50 text-green-600 opacity-50"
                            : "text-gray-400 hover:bg-green-50 hover:text-green-600",
                        )}
                        disabled={suggestion.status === "approved"}
                        title="Aprovar"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        onClick={() =>
                          handleStatusUpdate(suggestion.id, "discarded")
                        }
                        className={clsx(
                          "rounded-lg p-2 transition-colors",
                          suggestion.status === "discarded"
                            ? "cursor-not-allowed bg-red-50 text-red-600 opacity-50"
                            : "text-gray-400 hover:bg-red-50 hover:text-red-600",
                        )}
                        disabled={suggestion.status === "discarded"}
                        title="Descartar"
                      >
                        <X size={18} />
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
