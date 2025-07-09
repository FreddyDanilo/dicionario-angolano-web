"use client";

import { Quiz } from "@/data-access/get-quiz";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { QuizList } from "./quiz-list";

interface Props {
  quizzes: Quiz[];
}

export function QuizSearch({ quizzes }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredQuizzes = useMemo(() => {
    return quizzes.filter((quiz) => {
      const matchesSearch =
        searchTerm === "" ||
        quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quiz.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    });
  }, [quizzes, searchTerm]);

  const clearFilters = () => {
    setSearchTerm("");
  };

  return (
    <div className="grid gap-4">
      <div className="relative">
        <Search
          size={20}
          className="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-400"
        />
        <input
          type="text"
          placeholder="Pesquisar quizzes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-md border border-gray-300 py-2 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {searchTerm && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-600">Filtros ativos:</span>
          {searchTerm && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-1 text-sm text-blue-800">
              Pesquisa: &quot;{searchTerm}&quot;
              <button
                onClick={() => setSearchTerm("")}
                className="rounded-full p-0.5 hover:bg-blue-200"
              >
                <X size={12} />
              </button>
            </span>
          )}

          <button
            onClick={clearFilters}
            className="text-sm text-gray-600 underline hover:text-gray-800"
          >
            Limpar filtros
          </button>
        </div>
      )}

      <div className="grid gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-700">
            {filteredQuizzes.length === quizzes.length
              ? "Todos os Quizzes"
              : `${filteredQuizzes.length} quiz${filteredQuizzes.length !== 1 ? "zes" : ""} encontrado${filteredQuizzes.length !== 1 ? "s" : ""}`}
          </h2>
          <span className="text-sm text-gray-500">
            {filteredQuizzes.length} de {quizzes.length} quizzes
          </span>
        </div>

        {filteredQuizzes.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            <Search size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">Nenhum quiz encontrado</p>
            <p className="text-sm">
              Tente ajustar os filtros ou termos de pesquisa
            </p>
          </div>
        ) : (
          <QuizList quizzes={filteredQuizzes} />
        )}
      </div>
    </div>
  );
}
