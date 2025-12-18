"use client";

import { useState } from "react";
import { SearchIcon, FilterIcon, XIcon } from "lucide-react";
import { getCategories } from "@/data-access/get-categories";
import { searchWords } from "@/app/actions/dictionary";
import { WordItem } from "@/app/components/word-item";
import { Word } from "@/interfaces/word";
import { useLanguage } from "@/app/context/language-context";

interface SearchFilters {
  query: string;
  category: string;
  minLength: number;
  maxLength: number;
  sortBy: "alphabetical" | "length" | "relevance";
}

export function AdvancedSearchForm() {
  const { t } = useLanguage();
  const [filters, setFilters] = useState<SearchFilters>({
    query: "",
    category: "",
    minLength: 0,
    maxLength: 50,
    sortBy: "relevance",
  });

  const [results, setResults] = useState<Word[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const { categories } = getCategories();

  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    const filteredWords = await searchWords(filters);

    setResults(filteredWords);
    setIsSearching(false);
  };

  const handleReset = () => {
    setFilters({
      query: "",
      category: "",
      minLength: 0,
      maxLength: 50,
      sortBy: "alphabetical",
    });
    setResults([]);
    setHasSearched(false);
  };

  const handleInputChange = (
    field: keyof SearchFilters,
    value: string | number,
  ) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="grid gap-4">
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-700">
          <FilterIcon size={20} />
          {t("search.title")}
        </h2>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium text-gray-700">
              {t("search.form.placeholder")}
            </label>
            <input
              type="text"
              value={filters.query}
              onChange={(e) => handleInputChange("query", e.target.value)}
              placeholder={t("search.form.placeholder")}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-gray-700">
              {t("search.form.category_label")}
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleInputChange("category", e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">{t("blog.categories.all")}</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-2 md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-gray-700">
                Tamanho mínimo
              </label>
              <input
                type="number"
                value={filters.minLength}
                onChange={(e) =>
                  handleInputChange("minLength", Number(e.target.value))
                }
                min="0"
                max="50"
                className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium text-gray-700">
                Tamanho máximo
              </label>
              <input
                type="number"
                value={filters.maxLength}
                onChange={(e) =>
                  handleInputChange("maxLength", Number(e.target.value))
                }
                min="0"
                max="50"
                className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-gray-700">
              Ordenar por
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) =>
                handleInputChange(
                  "sortBy",
                  e.target.value as SearchFilters["sortBy"],
                )
              }
              className="w-full rounded-xl border border-gray-300 px-3 py-2 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="alphabetical">Alfabética</option>
              <option value="length">Tamanho da palavra</option>
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
            >
              <SearchIcon size={16} />
              {isSearching ? "..." : t("search.form.search_button")}
            </button>
            <button
              onClick={handleReset}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              <XIcon size={16} />
              {t("search.form.clear_filters")}
            </button>
          </div>
        </div>
      </div>

      {hasSearched && (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-700">
            Resultados
          </h3>

          {results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-gray-500">
                {t("search.results.none").replace("{query}", filters.query)}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                {t("search.results.try_again")}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              <p className="text-sm text-gray-600">
                {t("search.results.found")
                  .replace("{count}", results.length.toString())
                  .replace("{query}", filters.query)}
              </p>

              <div className="grid gap-4">
                {results.slice(0, 20).map((word, index) => (
                  <WordItem key={`${word.word}-${index}`} item={word} />
                ))}
              </div>

              {results.length > 20 && (
                <p className="pt-4 text-center text-sm text-gray-500">
                  Mostrando 20 de {results.length} resultados
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
