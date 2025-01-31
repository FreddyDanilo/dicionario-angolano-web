"use client";

import Link from "next/link";
import { ArrowRight, LoaderCircleIcon, TriangleAlertIcon } from "lucide-react";

import data from "@/assets/database/words.json";
import { Fragment, useEffect, useState } from "react";

function getRandomWord() {
  const { word, means, isSensitive } =
    data.words[Math.floor(Math.random() * data.words.length)];

  return { word, means, isSensitive };
}

export function RandomWord() {
  const [word, setWord] = useState("");
  const [means, setMeans] = useState<string[]>([]);
  const [isSensitive, setIsSensitive] = useState<boolean | undefined>(false);

  useEffect(() => {
    const data = getRandomWord();
    setWord(data.word);
    setMeans(data.means);
    setIsSensitive(data.isSensitive);
  }, []);

  return (
    <Link
      title={isSensitive === true ? "Palavra sensível" : ""}
      href={`/word/${word}`}
      className="flex flex-col gap-2 rounded-md border border-gray-300 p-4 transition duration-200 hover:border-gray-500"
    >
      {word && (
        <Fragment>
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
              <p className="text-sm font-semibold text-gray-700">
                Significados
              </p>

              <p className="font-bold capitalize">{means[0]}</p>
            </div>
          )}

          {isSensitive === true && (
            <div className="flex items-center gap-2">
              <TriangleAlertIcon size={22} className="text-yellow-500" />

              <p className="text-sm font-semibold text-gray-700">Alerta</p>
            </div>
          )}
        </Fragment>
      )}

      {!word && (
        <div className="flex w-full justify-center">
          <LoaderCircleIcon size={16} className="animate-spin text-gray-700" />
        </div>
      )}
    </Link>
  );
}
