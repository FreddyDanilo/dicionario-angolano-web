"use client";

import Link from "next/link";
import data from "@/assets/database/words.json";
import { ArrowRight, LoaderCircleIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { capitalizeFirst } from "@/helpers/capitalize-first";

function getRandomWord() {
  const filteredWords = data.words.filter((item) => !item.isSensitive);
  const { word, means } =
    filteredWords[Math.floor(Math.random() * filteredWords.length)];
  return { word, means };
}

export function RandomWord() {
  const [word, setWord] = useState("");
  const [means, setMeans] = useState<string[]>([]);

  useEffect(() => {
    const data = getRandomWord();
    setWord(data.word);
    setMeans(data.means);
  }, []);

  return (
    <Link
      href={`/word/${word}`}
      className="flex flex-col gap-2 rounded-md border border-gray-300 p-4 transition hover:border-gray-500"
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

            <p className="font-bold">{capitalizeFirst(word)}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700">Significados</p>

            <p className="font-bold">{capitalizeFirst(means[0])}</p>
          </div>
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
