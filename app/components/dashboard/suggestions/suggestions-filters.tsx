"use client";

import { Filter } from "lucide-react";

interface SuggestionsFiltersProps {
  filterStatus: string;
  onFilterChange: (value: string) => void;
}

export function SuggestionsFilters({
  filterStatus,
  onFilterChange,
}: SuggestionsFiltersProps) {
  return (
    <div className="flex items-center gap-2">
      <Filter size={16} className="text-gray-500" />
      <select
        value={filterStatus}
        onChange={(e) => onFilterChange(e.target.value)}
        className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Todos os Status</option>
        <option value="pending">Em Análise</option>
        <option value="approved">Aprovados</option>
        <option value="discarded">Descartados</option>
      </select>
    </div>
  );
}
