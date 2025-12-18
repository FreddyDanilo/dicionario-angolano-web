"use client";

import { SearchIcon } from "lucide-react";
import { useSearch } from "@/hooks/use-search";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  isMobile?: boolean;
  onSearchSubmit?: () => void;
}

export function SearchItem({ isMobile, onSearchSubmit }: Props) {
  const { handleSearchFormSubmit } = useSearch({ onSearchSubmit });
  const { t } = useLanguage();

  return (
    <form
      className={`group relative md:flex ${isMobile ? "" : "hidden"}`}
      onSubmit={handleSearchFormSubmit}
      role="search"
      aria-label={t("menu.search.label")}
    >
      <button type="submit" aria-label={t("menu.search.submit")}>
        <SearchIcon
          size={22}
          className="absolute top-2 left-4"
          aria-hidden="true"
        />
      </button>

      <input
        type="text"
        name="query"
        placeholder={t("menu.search.placeholder")}
        minLength={2}
        maxLength={32}
        required
        autoComplete="off"
        aria-label={t("menu.search.field_aria")}
        className="w-[240px] rounded-xl bg-gray-100 py-2 pr-4 pl-12 font-semibold text-black transition-all group-hover:bg-gray-100 placeholder:font-semibold placeholder:text-gray-700 valid:w-[260px] valid:bg-gray-100 focus:outline-gray-300 group-hover:md:w-[260px]"
      />
    </form>
  );
}
