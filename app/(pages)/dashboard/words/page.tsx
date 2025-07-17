"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { getWords } from "@/data-access/get-words";
import { useWordsManagement } from "@/hooks/use-words-management";
import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CircleCheckIcon,
  CircleXIcon,
  EditIcon,
  EyeIcon,
  LanguagesIcon,
  SearchIcon,
  Trash2Icon,
  UserIcon,
  Volume2Icon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { WordsManagementInstructions } from "./components/words-management-instructions";

type SortField = "word" | "author" | "partOfSpeech" | "meansCount" | "hasAudio";
type SortDirection = "asc" | "desc";

export default function WordsPage() {
  const { words } = getWords();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("word");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const {
    handleDeleteWord,
    isDeleting,
    successMessage,
    errorMessage,
    clearMessages,
  } = useWordsManagement();

  const totalWords = words.length;
  const wordsWithAudio = words.filter(
    (word) => word.audio && word.audio.trim() !== "",
  ).length;
  const uniqueAuthors = new Set(words.map((word) => word.author)).size;
  const totalMeanings = words.reduce((acc, word) => acc + word.means.length, 0);

  const stats = [
    {
      label: "Total de Palavras",
      value: totalWords,
      icon: BookOpenIcon,
      color: "bg-blue-500",
    },
    {
      label: "Palavras com Áudio",
      value: wordsWithAudio,
      icon: Volume2Icon,
      color: "bg-green-500",
    },
    {
      label: "Autores Únicos",
      value: uniqueAuthors,
      icon: UserIcon,
      color: "bg-purple-500",
    },
    {
      label: "Total de Significados",
      value: totalMeanings,
      icon: LanguagesIcon,
      color: "bg-orange-500",
    },
  ];

  const filteredWords = words.filter(
    (word) =>
      word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word["part-of-speech"].toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.means.some((meaning) =>
        meaning.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  const sortedWords = [...filteredWords].sort((a, b) => {
    let valueA: string | number;
    let valueB: string | number;

    switch (sortField) {
      case "word":
        valueA = a.word.toLowerCase();
        valueB = b.word.toLowerCase();
        break;
      case "author":
        valueA = a.author.toLowerCase();
        valueB = b.author.toLowerCase();
        break;
      case "partOfSpeech":
        valueA = a["part-of-speech"].toLowerCase();
        valueB = b["part-of-speech"].toLowerCase();
        break;
      case "meansCount":
        valueA = a.means.length;
        valueB = b.means.length;
        break;
      case "hasAudio":
        valueA = a.audio && a.audio.trim() !== "" ? 1 : 0;
        valueB = b.audio && b.audio.trim() !== "" ? 1 : 0;
        break;
      default:
        valueA = a.word.toLowerCase();
        valueB = b.word.toLowerCase();
    }

    if (sortDirection === "asc") {
      return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
    } else {
      return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
    }
  });

  const totalPages = Math.ceil(sortedWords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedWords = sortedWords.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUpIcon className="h-4 w-4" />
    ) : (
      <ChevronDownIcon className="h-4 w-4" />
    );
  };

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <SchemaOrg
        type="website"
        title="Gerenciar Palavras - Dashboard"
        description="Gerencie todas as palavras do dicionário angolano. Visualize, edite e remova palavras."
        url={`${process.env.NEXT_PUBLIC_URL!}dashboard/words`}
      />

      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Palavras" },
        ]}
      />

      <div className="grid gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid gap-2">
            <h1 className="text-xl font-bold text-gray-700">
              Gerenciar Palavras
            </h1>
            <p className="text-sm text-gray-600">
              Visualize e gerencie todas as palavras do dicionário
            </p>
          </div>

          <Link
            href="/dashboard/words/add"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            <BookOpenIcon size={16} />
            Adicionar Palavra
          </Link>
        </div>

        <WordsManagementInstructions />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-lg border border-gray-200 bg-white p-6"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-gray-200 bg-white">
          {successMessage && (
            <div className="flex items-center gap-2 rounded-t-lg bg-green-50 p-4 text-green-700">
              <CircleCheckIcon className="h-5 w-5" />
              <span className="text-sm font-medium">{successMessage}</span>
              <button
                onClick={clearMessages}
                className="ml-auto text-green-500 hover:text-green-700"
              >
                <CircleXIcon className="h-4 w-4" />
              </button>
            </div>
          )}

          {errorMessage && (
            <div className="flex items-center gap-2 rounded-t-lg bg-red-50 p-4 text-red-700">
              <CircleXIcon className="h-5 w-5" />
              <span className="text-sm font-medium">{errorMessage}</span>
              <button
                onClick={clearMessages}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                <CircleXIcon className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="border-b border-gray-200 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Lista de Palavras ({filteredWords.length})
              </h2>

              <div className="relative">
                <SearchIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar palavras..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-md border border-gray-300 py-2 pr-4 pl-10 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none sm:w-80"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    className="cursor-pointer px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase hover:bg-gray-100"
                    onClick={() => handleSort("word")}
                  >
                    <div className="flex items-center gap-1">
                      Palavra
                      <SortIcon field="word" />
                    </div>
                  </th>
                  <th
                    className="cursor-pointer px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase hover:bg-gray-100"
                    onClick={() => handleSort("partOfSpeech")}
                  >
                    <div className="flex items-center gap-1">
                      Classe
                      <SortIcon field="partOfSpeech" />
                    </div>
                  </th>
                  <th
                    className="cursor-pointer px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase hover:bg-gray-100"
                    onClick={() => handleSort("meansCount")}
                  >
                    <div className="flex items-center gap-1">
                      Significados
                      <SortIcon field="meansCount" />
                    </div>
                  </th>
                  <th
                    className="cursor-pointer px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase hover:bg-gray-100"
                    onClick={() => handleSort("author")}
                  >
                    <div className="flex items-center gap-1">
                      Autor
                      <SortIcon field="author" />
                    </div>
                  </th>
                  <th
                    className="cursor-pointer px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase hover:bg-gray-100"
                    onClick={() => handleSort("hasAudio")}
                  >
                    <div className="flex items-center gap-1">
                      Áudio
                      <SortIcon field="hasAudio" />
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {paginatedWords.map((word, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <div className="text-sm font-medium text-gray-900">
                          {word.word}
                        </div>
                        <div className="text-sm text-gray-500">
                          {word.syllables}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex rounded-full bg-blue-100 px-2 text-xs leading-5 font-semibold text-blue-800">
                        {word["part-of-speech"]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">
                          {word.means.length} significado(s)
                        </span>
                        <span className="text-xs text-gray-500">
                          {word["english-meanings"]?.length || 0} tradução(ões)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900">
                      {word.author}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {word.audio && word.audio.trim() !== "" ? (
                        <div className="flex items-center gap-2">
                          <Volume2Icon className="h-4 w-4 text-green-500" />
                          <span className="text-xs text-green-600">
                            Disponível
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">Sem áudio</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={`/words/${word.word}`}
                          target="_blank"
                          className="rounded-md bg-green-100 p-2 text-green-600 hover:bg-green-200 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                          title="Visualizar palavra"
                        >
                          <EyeIcon size={16} />
                        </Link>

                        <Link
                          href={`/dashboard/words/edit/${encodeURIComponent(word.word)}`}
                          className="rounded-md bg-blue-100 p-2 text-blue-600 hover:bg-blue-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                          title="Editar Palavra"
                        >
                          <EditIcon size={16} />
                        </Link>

                        <button
                          onClick={() => handleDeleteWord(word.word)}
                          disabled={isDeleting}
                          className="rounded-md bg-red-100 p-2 text-red-600 hover:bg-red-200 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
                          title="Deletar Palavra"
                        >
                          <Trash2Icon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="border-t border-gray-200 px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Mostrando {startIndex + 1} a{" "}
                  {Math.min(startIndex + itemsPerPage, sortedWords.length)} de{" "}
                  {sortedWords.length} palavras
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Anterior
                  </button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`rounded-md px-3 py-2 text-sm font-medium ${
                            currentPage === pageNum
                              ? "bg-blue-600 text-white"
                              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Próxima
                  </button>
                </div>
              </div>
            </div>
          )}

          {filteredWords.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <SearchIcon className="h-12 w-12" />
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Nenhuma palavra encontrada
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm
                  ? `Nenhuma palavra corresponde à busca "${searchTerm}".`
                  : "Nenhuma palavra disponível."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
