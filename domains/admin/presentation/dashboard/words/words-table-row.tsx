"use client";

import { Word } from "@/domains/dictionary/domain/word";
import { Edit, Trash2, Volume2 } from "lucide-react";
import { Link } from "@/shared/ui/link";
import { deleteWord } from "@/domains/dictionary/actions/word.actions";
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

  const handlePlayAudio = () => {
    if (word.audio) {
      const audioPath = word.audio.startsWith('/audios/') ? word.audio : `/audios/${word.audio}`;
      const audio = new Audio(audioPath);
      audio.play().catch(e => console.error("Error playing audio:", e));
    }
  };

  const parseClasses = (cls: string | string[]) => {
    if (Array.isArray(cls)) return cls;
    if (typeof cls === "string") return cls.split(",").map(s => s.trim()).filter(Boolean);
    return [];
  };
  const classes = parseClasses(word.partOfSpeech);

  return (
    <tr className="group transition-colors hover:bg-gray-50">
      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
        {word.word}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-center text-sm text-gray-500">
        {word.audio ? (
          <button 
            onClick={handlePlayAudio}
            title="Reproduzir Áudio"
            className="mx-auto rounded-full p-1.5 transition-colors hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <Volume2 size={16} className="text-green-500" />
          </button>
        ) : (
          <span className="text-gray-300">-</span>
        )}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-center text-sm text-gray-500">
        {word.examples && word.examples.length > 0 ? (
          <div className="group/tooltip relative inline-flex items-center justify-center">
            <span className="inline-flex cursor-help items-center justify-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
              {word.examples.length}
            </span>
            <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-80 -translate-x-1/2 translate-y-2 rounded-3xl border border-gray-200 bg-gray-50 p-4 text-left text-sm text-gray-600 opacity-0 shadow-xl transition-all duration-300 ease-out group-hover/tooltip:pointer-events-auto group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100">
              <div className="mb-3 font-bold text-gray-900">Exemplos:</div>
              <div className="space-y-3">
                {word.examples.map((ex, i) => (
                  <div key={i} className="rounded-2xl bg-white p-3 border border-gray-100">
                    <div className="border-l-4 border-gray-400 pl-2">
                      <p className="font-semibold text-gray-800">{ex.angolan}</p>
                      <p className="text-gray-600 text-xs mt-1">{ex.portuguese}</p>
                    </div>
                    {ex.english && (
                      <div className="mt-2 border-l-4 border-gray-200 pl-2">
                        <p className="font-medium text-gray-700 text-xs flex items-center">
                          <span className="text-gray-400 mr-1 text-sm">🌍</span>
                          {ex.english}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-200 bg-gray-50"></div>
            </div>
          </div>
        ) : (
          <span className="text-gray-300">-</span>
        )}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
        {Array.isArray(word.author) ? word.author.join(", ") : word.author}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
        <div className="flex flex-wrap items-center gap-1">
          {classes.length > 0 ? (
            classes.map((cls, i) => (
              <span key={i} className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                {cls}
              </span>
            ))
          ) : (
            <span className="text-gray-300">-</span>
          )}
        </div>
      </td>
      <td className="sticky right-0 z-10 whitespace-nowrap border-l border-gray-100 bg-white px-6 py-4 text-right text-sm transition-colors group-hover:bg-gray-50">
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
