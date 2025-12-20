"use client";

import { Word } from "@/interfaces/word";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Pagination } from "./shared/pagination";
import { WordsFilters } from "./words/words-filters";
import { WordsTableHeader } from "./words/words-table-header";
import { WordsTableRow } from "./words/words-table-row";
import { useWordsTable } from "@/hooks/use-words-table";

export function WordsTable({ words: initialWords }: { words: Word[] }) {
  const {
    words,
    totalPages,
    currentPage,
    filters,
    sort,
    partsOfSpeech,
    handlers,
  } = useWordsTable(initialWords);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-gray-200 p-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <h2 className="text-lg font-semibold text-gray-900">
            Dicionário ({words.length > 0 ? words.length : "0"})
          </h2>
          <Link
            href="/dashboard/words/add"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700 md:hidden"
          >
            <Plus size={16} />
            Nova Palavra
          </Link>
        </div>

        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center">
          <WordsFilters
            filters={filters}
            partsOfSpeech={partsOfSpeech}
            onFilterChange={handlers.onFilterChange}
          />
          <Link
            href="/dashboard/words/add"
            className="hidden items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700 md:flex"
          >
            <Plus size={16} />
            Nova Palavra
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <WordsTableHeader
            sortField={sort.field}
            sortOrder={sort.order}
            onSort={handlers.onSort}
          />
          <tbody className="divide-y divide-gray-100">
            {words.map((word) => (
              <WordsTableRow
                key={word.word}
                word={word}
                onDeleteSuccess={handlers.onDeleteSuccess}
              />
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlers.onPageChange}
        />
      )}

      {words.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          Nenhuma palavra encontrada.
        </div>
      )}
    </div>
  );
}
