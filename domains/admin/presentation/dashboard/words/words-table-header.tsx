"use client";

import { SortableHeader } from "@/shared/ui/table/sortable-header";
import { SortConfig } from "@/shared/hooks/use-sort";

type SortField = "word" | "author" | "partOfSpeech" | "audio" | "examples";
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
  const currentSort = { key: sortField, direction: sortOrder } as any;
  const requestSort = (key: any) => onSort(key);

  return (
    <thead className="border-b border-gray-100 bg-gray-50/30">
      <tr>
        <SortableHeader
          label="Palavra"
          sortKey="word"
          currentSort={currentSort}
          requestSort={requestSort}
        />
        <SortableHeader
          label="Áudio"
          sortKey="audio"
          currentSort={currentSort}
          requestSort={requestSort}
          className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-gray-500 uppercase cursor-pointer hover:bg-gray-100/50 transition-colors select-none"
        />
        <SortableHeader
          label="Exemplos"
          sortKey="examples"
          currentSort={currentSort}
          requestSort={requestSort}
          className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-gray-500 uppercase cursor-pointer hover:bg-gray-100/50 transition-colors select-none"
        />
        <SortableHeader
          label="Autor"
          sortKey="author"
          currentSort={currentSort}
          requestSort={requestSort}
        />
        <SortableHeader
          label="Classe"
          sortKey="partOfSpeech"
          currentSort={currentSort}
          requestSort={requestSort}
        />
        <th className="sticky right-0 z-10 border-l border-gray-100 bg-gray-50/50 px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Ações
        </th>
      </tr>
    </thead>
  );
}
