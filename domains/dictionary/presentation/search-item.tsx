"use client";

import { useLanguage } from "@/app/context/language-context";
import { useSearch } from "@/shared/hooks/use-search";
import { SearchIcon } from "lucide-react";
import { SearchSuggestions } from "./search-suggestions";
import { useState } from "react";

interface Props {
  isMobile?: boolean;
  onSearchSubmit?: () => void;
}

export function SearchItem({ isMobile, onSearchSubmit }: Props) {
  const {
    query,
    setQuery,
    suggestions,
    isLoading,
    isBlogContext,
    handleSearchFormSubmit,
    handleSuggestionClick,
  } = useSearch({ onSearchSubmit });

  const { t } = useLanguage();
  const [isFocused, setIsFocused] = useState(false);

  const placeholder = isBlogContext
    ? t("blog.search_placeholder")
    : t("menu.search.placeholder");
  const formLabel = isBlogContext
    ? t("blog.search_label")
    : t("menu.search.label");
  const fieldAriaLabel = isBlogContext
    ? t("blog.search_field_aria")
    : t("menu.search.field_aria");

  /*
   * The navbar field is a translucent tint so the navbar's own frosted
   * background shows through. The mobile instance lives inside a modal over a
   * `bg-black/70` overlay, where a translucent field would turn muddy - it
   * stays opaque.
   */
  const surfaceClass = isMobile
    ? "bg-gray-100 group-hover:bg-gray-100"
    : "bg-gray-100/70 group-hover:bg-gray-100/90";

  return (
    <div className={`relative flex flex-col ${isMobile ? "w-full" : ""}`}>
      <form
        className={`group relative md:flex ${isMobile ? "" : "hidden"}`}
        onSubmit={handleSearchFormSubmit}
        role="search"
        aria-label={formLabel}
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
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={placeholder}
          minLength={2}
          maxLength={32}
          required
          autoComplete="off"
          aria-label={fieldAriaLabel}
          className={`w-full rounded-xl py-2 pr-4 pl-12 font-semibold text-black transition-all placeholder:font-semibold placeholder:text-gray-700 focus:outline-gray-300 md:w-60 md:group-hover:w-[260px] valid:md:w-[260px] ${surfaceClass}`}
        />
      </form>

      {!isBlogContext && isFocused && query.length >= 2 && (
        <SearchSuggestions
          query={query}
          suggestions={suggestions}
          isLoading={isLoading}
          onSuggestionClick={handleSuggestionClick}
        />
      )}
    </div>
  );
}
