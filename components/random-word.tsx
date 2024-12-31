import Link from "next/link";
import { WORDS } from "@/assets/database/database";
import { ArrowRight, TriangleAlertIcon } from "lucide-react";
import { getWords } from "@/data-access/get-words";

export function RandomWord() {
  const { words } = getWords();
  const { word, means, isSensitive } =
    words[Math.floor(Math.random() * WORDS.length)];

  return (
    <Link
      title={isSensitive === true ? "Palavra sensível" : ""}
      href={`/word/${word}`}
      className="flex flex-col gap-2 rounded-md border border-gray-300 p-4 transition duration-200 hover:border-gray-500"
    >
      <div className="flex flex-col">
        <div className="flex justify-between">
          <p className="text-sm font-semibold text-gray-700">
            Palavra aleatória
          </p>

          <div>
            <ArrowRight size={16} color="black" />
          </div>
        </div>

        <p className="font-bold" style={{ textTransform: "capitalize" }}>
          {word}
        </p>
      </div>

      {isSensitive !== true && (
        <div>
          <p className="text-sm font-semibold text-gray-700">Significados</p>

          <p className="font-bold">{means[0]}</p>
        </div>
      )}

      {isSensitive === true && (
        <div className="flex items-center gap-2">
          <TriangleAlertIcon size={22} className="text-yellow-500" />

          <p className="text-sm font-semibold text-gray-700">Alerta</p>
        </div>
      )}
    </Link>
  );
}
