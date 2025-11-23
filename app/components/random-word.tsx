"use client";

import Link from "next/link";
import data from "@/assets/database/words.json";
import { LoaderCircleIcon, ShuffleIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { motion } from "framer-motion";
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
      className="relative flex flex-col gap-2 overflow-hidden rounded-2xl p-6 transition bg-gray-50 hover:bg-gray-100"
      aria-label={word ? `Ver palavra aleatória: ${word}` : "Carregando palavra aleatória"}
    >
      {word && (
        <Fragment>
          <div className="flex flex-col">
            <div className="mb-2 flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 2,
                  delay: 2,
                }}
              >
                <ShuffleIcon
                  size={18}
                  className="text-green-600"
                  aria-hidden="true"
                />
              </motion.div>
              <p className="text-sm font-semibold text-gray-700">
                Palavra aleatória
              </p>
            </div>

            <p className="font-bold">{capitalizeFirst(word)}</p>
          </div>

          <div>
            <p className="text-xs text-gray-700">Significados</p>

            <p className="mr-[80px] font-medium text-shadow-gray-700">
              {capitalizeFirst(means[0])}
            </p>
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
