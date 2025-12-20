"use client";

import { Filter, Volume2, BookOpen } from "lucide-react";
import { SearchInput } from "../shared/search-input";

interface WordsFiltersProps {
  filters: {
    class: string;
    audio: string;
    examples: string;
    search: string;
  };
  partsOfSpeech: string[];
  onFilterChange: (key: string, value: string) => void;
}

export function WordsFilters({
  filters,
  partsOfSpeech,
  onFilterChange,
}: WordsFiltersProps) {
  return (
    <div className="flex w-full flex-col gap-2 md:flex-row md:flex-wrap md:items-center">
      <div className="flex items-center gap-2">
        <Filter size={16} className="text-gray-500" />
        <select
          value={filters.class}
          onChange={(e) => onFilterChange("class", e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Todas as Classes</option>
          {partsOfSpeech.map((pos) => (
            <option key={pos} value={pos}>
              {pos}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Volume2 size={16} className="text-gray-500" />
        <select
          value={filters.audio}
          onChange={(e) => onFilterChange("audio", e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Áudio (Todos)</option>
          <option value="yes">Com Áudio</option>
          <option value="no">Sem Áudio</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <BookOpen size={16} className="text-gray-500" />
        <select
          value={filters.examples}
          onChange={(e) => onFilterChange("examples", e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Exemplos (Todos)</option>
          <option value="yes">Com Exemplos</option>
          <option value="no">Sem Exemplos</option>
        </select>
      </div>

      <SearchInput
        value={filters.search}
        onChange={(value) => onFilterChange("search", value)}
        placeholder="Buscar palavra..."
        className="md:w-48 lg:w-64"
      />
    </div>
  );
}
