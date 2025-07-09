"use client";

import { useState } from "react";
import { SearchIcon, FilterIcon, XIcon } from "lucide-react";
import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { WordItem } from "@/app/components/word-item";
import { Word } from "@/interfaces/word";

interface SearchFilters {
  query: string;
  category: string;
  minLength: number;
  maxLength: number;
  sortBy: "alphabetical" | "length" | "relevance";
}

export function AdvancedSearchForm() {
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
  const { words } = getWords();

  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    let filteredWords = words;

    if (filters.query.trim()) {
      const query = filters.query.toLowerCase();
      filteredWords = filteredWords.filter(
        (word) =>
          word.word.toLowerCase().includes(query) ||
          word.means.some((mean) => mean.toLowerCase().includes(query)) ||
          (word.description && word.description.toLowerCase().includes(query)),
      );
    }

    if (filters.category) {
      filteredWords = filteredWords.filter((word) =>
        word.word.toLowerCase().startsWith(filters.category.toLowerCase()),
      );
    }

    filteredWords = filteredWords.filter(
      (word) =>
        word.word.length >= filters.minLength &&
        word.word.length <= filters.maxLength,
    );

    switch (filters.sortBy) {
      case "alphabetical":
        filteredWords.sort((a, b) => a.word.localeCompare(b.word));
        break;
      case "length":
        filteredWords.sort((a, b) => a.word.length - b.word.length);
        break;
      case "relevance":
      default:
        break;
    }

    setResults(filteredWords);
    setIsSearching(false);
  };

  const handleReset = () => {
    setFilters({
      query: "",
      category: "",
      minLength: 0,
      maxLength: 50,
      sortBy: "relevance",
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
      <div className="rounded-md border border-gray-200 bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-700">
          <FilterIcon size={20} />
          Filtros de Busca
        </h2>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium text-gray-700">
              Palavra ou expressão
            </label>
            <input
              type="text"
              value={filters.query}
              onChange={(e) => handleInputChange("query", e.target.value)}
              placeholder="Digite a palavra que procura..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-gray-700">
              Categoria (letra inicial)
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleInputChange("category", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">Todas as categorias</option>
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
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="relevance">Relevância</option>
              <option value="alphabetical">Alfabética</option>
              <option value="length">Tamanho da palavra</option>
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
            >
              <SearchIcon size={16} />
              {isSearching ? "Buscando..." : "Buscar"}
            </button>
            <button
              onClick={handleReset}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              <XIcon size={16} />
              Limpar
            </button>
          </div>
        </div>
      </div>

      {hasSearched && (
        <div className="rounded-md border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-700">
            Resultados da Busca
          </h3>

          {results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-gray-500">
                Nenhuma palavra encontrada com os filtros aplicados.
              </p>
              <p className="mt-2 text-sm text-gray-400">
                Tente ajustar os filtros ou usar termos diferentes.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              <p className="text-sm text-gray-600">
                Encontradas {results.length} palavra
                {results.length !== 1 ? "s" : ""}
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
