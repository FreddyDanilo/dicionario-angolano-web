"use client";

import { SearchIcon } from "lucide-react";
import { useSearch } from "@/hooks/use-search";

export function SearchItem() {
  const { handleSearchFormSubmit } = useSearch();

  return (
    <form
      className="group relative hidden md:inline"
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
        className="w-[240px] rounded bg-gray-100 py-2 pl-12 pr-4 font-semibold text-black transition-all placeholder:font-semibold placeholder:text-gray-700 valid:w-[320px] valid:bg-gray-100 focus:outline-gray-300 group-hover:w-[320px] group-hover:bg-gray-100"
      />
    </form>
  );
}
