import Link from "next/link";
import { ArrowRight, TriangleAlertIcon } from "lucide-react";
import { getRandomWord } from "@/data-access/get-random-word";

export function RandomWord() {
  const { word, means, isSensitive } = getRandomWord();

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

        <p className="font-bold capitalize">{word}</p>
      </div>

      {isSensitive !== true && (
        <div>
          <p className="text-sm font-semibold text-gray-700">Significados</p>

          <p className="font-bold capitalize">{means[0]}</p>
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
