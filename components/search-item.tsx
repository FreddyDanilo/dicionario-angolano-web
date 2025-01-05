"use client";

import { SearchIcon } from "lucide-react";
import { useSearch } from "@/hooks/use-search";

interface Props {
  isMobile?: boolean;
  onSubmit?: () => void;
}

export function SearchItem({ isMobile, onSubmit }: Props) {
  const { onSearchSubmit } = useSearch({ onSubmit });
  const handleSearchFormSubmit = onSearchSubmit;

  return (
    <form
      className={`group relative md:inline ${isMobile ? "" : "hidden"}`}
      onSubmit={handleSearchFormSubmit}
    >
      <button type="submit">
        <SearchIcon size={22} className="absolute left-4 top-2" />
      </button>

      <input
        type="text"
        name="query"
        placeholder="Buscar no dicionário"
        minLength={2}
        maxLength={32}
        required
        autoComplete="off"
        className="w-[240px] rounded bg-gray-100 py-2 pl-12 pr-4 font-semibold text-black transition-all placeholder:font-semibold placeholder:text-gray-700 valid:w-[320px] valid:bg-gray-100 focus:outline-gray-300 group-hover:bg-gray-100 group-hover:md:w-[320px]"
      />
    </form>
  );
}
