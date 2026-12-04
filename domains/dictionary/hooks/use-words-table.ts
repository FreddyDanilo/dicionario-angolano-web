"use client";

import { Word } from "@/domains/dictionary/domain/word";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";

type SortField = "word" | "author" | "partOfSpeech" | "audio" | "examples";
type SortOrder = "asc" | "desc";

export function useWordsTable(initialWords: Word[]) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchTerm = searchParams.get("search") || "";
  const filterClass = searchParams.get("class") || "all";
  const filterAudio = searchParams.get("audio") || "all";
  const filterExamples = searchParams.get("examples") || "all";
  const sortField = (searchParams.get("sort") as SortField) || "word";
  const sortOrder = (searchParams.get("order") as SortOrder) || "asc";
  const currentPage = Number(searchParams.get("page")) || 1;
  const itemsPerPage = 20;

  const [words, setWords] = useState(initialWords);

  const partsOfSpeech = useMemo(() => {
    const classes = new Set(words.flatMap((w) => w.partOfSpeech || []));
    return Array.from(classes).sort();
  }, [words]);

  const filteredAndSortedWords = useMemo(() => {
    let result = words;

    if (searchTerm) {
      result = result.filter((word) =>
        word.word.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (filterClass !== "all") {
      result = result.filter((word) => word.partOfSpeech?.includes(filterClass));
    }

    if (filterAudio !== "all") {
      if (filterAudio === "yes") {
        result = result.filter((w) => !!w.audio);
      } else {
        result = result.filter((w) => !w.audio);
      }
    }

    if (filterExamples !== "all") {
      if (filterExamples === "yes") {
        result = result.filter((w) => w.examples && w.examples.length > 0);
      } else {
        result = result.filter((w) => !w.examples || w.examples.length === 0);
      }
    }

    result = [...result].sort((a, b) => {
      if (sortField === "audio") {
        const aVal = a.audio ? 1 : 0;
        const bVal = b.audio ? 1 : 0;
        if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
        return 0;
      }
      if (sortField === "examples") {
        const aVal = a.examples?.length || 0;
        const bVal = b.examples?.length || 0;
        if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
        return 0;
      }
      const aValue = String(a[sortField as keyof Word] || "").toLowerCase();
      const bValue = String(b[sortField as keyof Word] || "").toLowerCase();
      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [
    words,
    searchTerm,
    filterClass,
    filterAudio,
    filterExamples,
    sortField,
    sortOrder,
  ]);

  const totalPages = Math.ceil(filteredAndSortedWords.length / itemsPerPage);
  const paginatedWords = filteredAndSortedWords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === "" || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    router.push(pathname + "?" + params.toString());
  };

  const handleSort = (field: SortField) => {
    let newOrder: SortOrder = "asc";
    if (sortField === field && sortOrder === "asc") {
      newOrder = "desc";
    }
    updateUrl({ sort: field, order: newOrder, page: "1" });
  };

  const handleFilterChange = (key: string, value: string) => {
    updateUrl({ [key]: value, page: "1" });
  };

  const handlePageChange = (p: number) => {
    updateUrl({ page: String(p) });
  };

  const handleDeleteSuccess = (wordToDelete: string) => {
    setWords(words.filter((w) => w.word !== wordToDelete));
  };

  return {
    words: paginatedWords,
    totalWords: filteredAndSortedWords.length,
    totalPages,
    currentPage,
    filters: {
      search: searchTerm,
      class: filterClass,
      audio: filterAudio,
      examples: filterExamples,
    },
    sort: {
      field: sortField,
      order: sortOrder,
    },
    partsOfSpeech,
    handlers: {
      onSort: handleSort,
      onFilterChange: handleFilterChange,
      onPageChange: handlePageChange,
      onDeleteSuccess: handleDeleteSuccess,
    },
  };
}
