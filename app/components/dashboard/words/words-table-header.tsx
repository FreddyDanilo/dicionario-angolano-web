"use client";

import { ChevronDown, ChevronUp } from "lucide-react";

type SortField = "word" | "author" | "part-of-speech";
type SortOrder = "asc" | "desc";

interface WordsTableHeaderProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

export function WordsTableHeader({
  sortField,
  sortOrder,
  onSort,
}: WordsTableHeaderProps) {
  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === "asc" ? (
      <ChevronUp size={14} />
    ) : (
      <ChevronDown size={14} />
    );
  };

  return (
    <thead className="border-b border-gray-200 bg-gray-50">
      <tr>
        <th
          className="cursor-pointer px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase hover:text-gray-700"
          onClick={() => onSort("word")}
        >
          <div className="flex items-center gap-1">
            Palavra
            <SortIcon field="word" />
          </div>
        </th>

        <th className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Áudio
        </th>
        <th className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Exemplos
        </th>

        <th
          className="cursor-pointer px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase hover:text-gray-700"
          onClick={() => onSort("author")}
        >
          <div className="flex items-center gap-1">
            Autor
            <SortIcon field="author" />
          </div>
        </th>
        <th
          className="cursor-pointer px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase hover:text-gray-700"
          onClick={() => onSort("part-of-speech")}
        >
          <div className="flex items-center gap-1">
            Classe
            <SortIcon field="part-of-speech" />
          </div>
        </th>
        <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Ações
        </th>
      </tr>
    </thead>
  );
}
