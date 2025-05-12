"use client";

import Link from "next/link";
import data from "@/assets/database/words.json";
import { LoaderCircleIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { capitalizeFirst } from "@/helpers/capitalize-first";
import Image from "next/image";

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
      className="relative flex flex-col gap-2 overflow-hidden rounded-md border border-gray-300 p-4 transition hover:border-gray-500"
    >
      {word && (
        <Fragment>
          <div className="flex flex-col">
            <div className="flex justify-between">
              <p className="text-sm font-semibold text-gray-700">
                Palavra aleatória
              </p>

              {/* <div className="z-10 flex h-[24px] w-[24px] items-center justify-center rounded-md bg-white/75">
                <ArrowRight size={16} color="black" />
              </div> */}
            </div>

            <p className="font-bold">{capitalizeFirst(word)}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700">Significados</p>

            <p className="mr-[80px] font-bold">{capitalizeFirst(means[0])}</p>
          </div>

          <Image
            src="/random-word.png"
            width={128}
            height={128}
            alt={word}
            className="absolute right-0 bottom-0"
          />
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
