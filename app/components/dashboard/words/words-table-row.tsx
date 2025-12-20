"use client";

import { Word } from "@/interfaces/word";
import { Edit, Trash2, Volume2 } from "lucide-react";
import Link from "next/link";
import { deleteWord } from "@/actions/delete-word";
import { useRouter } from "next/navigation";

interface WordsTableRowProps {
  word: Word;
  onDeleteSuccess: (wordToDelete: string) => void;
}

export function WordsTableRow({ word, onDeleteSuccess }: WordsTableRowProps) {
  const router = useRouter();

  const handleDelete = async (wordToDelete: string) => {
    if (
      confirm(`Tem certeza que deseja deletar a palavra "${wordToDelete}"?`)
    ) {
      const result = await deleteWord(wordToDelete);
      if (result.success) {
        onDeleteSuccess(wordToDelete);
        router.refresh();
      } else {
        alert(result.message);
      }
    }
  };

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {word.word}
      </td>
      <td className="px-6 py-4 text-center text-sm text-gray-500">
        {word.audio ? (
          <Volume2 size={16} className="mx-auto text-green-500" />
        ) : (
          <span className="text-gray-300">-</span>
        )}
      </td>
      <td className="px-6 py-4 text-center text-sm text-gray-500">
        {word.examples && word.examples.length > 0 ? (
          <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
            {word.examples.length}
          </span>
        ) : (
          <span className="text-gray-300">-</span>
        )}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">{word.author}</td>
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
  );
}
