"use client";

import { deleteWord } from "@/actions/delete-word";
import { Word } from "@/interfaces/word";
import { Edit, Plus, Trash2, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function WordsTable({ words: initialWords }: { words: Word[] }) {
  const [words, setWords] = useState(initialWords);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;
  const router = useRouter();

  const filteredWords = words.filter((word) =>
    word.word.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredWords.length / itemsPerPage);
  const paginatedWords = filteredWords.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  const handleDelete = async (wordToDelete: string) => {
    if (
      confirm(`Tem certeza que deseja deletar a palavra "${wordToDelete}"?`)
    ) {
      const result = await deleteWord(wordToDelete);
      if (result.success) {
        setWords(words.filter((w) => w.word !== wordToDelete));
        router.refresh();
      } else {
        alert(result.message);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 p-4 md:flex-row">
        <h2 className="text-lg font-semibold text-gray-900">
          Dicionário ({words.length})
        </h2>
        <div className="flex w-full items-center gap-4 md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search
              className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Buscar palavra..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 transition-all outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Link
            href="/dashboard/words/add"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700"
          >
            <Plus size={16} />
            Nova Palavra
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Palavra
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Autor
              </th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Classe
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedWords.map((word) => (
              <tr key={word.word} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {word.word}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {word.author}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  <span className="rounded bg-gray-100 px-2 py-0.5 text-xs">
                    {word["part-of-speech"]}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/dashboard/words/edit/${word.word}`}
                      className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(word.word)}
                      className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 border-t border-gray-200 p-4">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="px-3 py-1 text-sm text-gray-600">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            Próxima
          </button>
        </div>
      )}

      {words.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          Nenhuma palavra encontrada.
        </div>
      )}
    </div>
  );
}
