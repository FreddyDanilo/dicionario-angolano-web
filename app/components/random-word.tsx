"use client";

import Link from "next/link";
import { LoaderCircleIcon, ShuffleIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getRandomWordAction } from "@/app/actions/dictionary";
import { capitalizeFirst } from "@/helpers/capitalize-first";
import Image from "next/image";
import { useLanguage } from "@/app/context/language-context";

export function RandomWord() {
  const [word, setWord] = useState("");
  const [means, setMeans] = useState<string[]>([]);
  const { t } = useLanguage();

  useEffect(() => {
    getRandomWordAction().then((data) => {
      setWord(data.word);
      setMeans(data.means);
    });
  }, []);

  return (
    <Link
      href={`/word/${word}`}
      className="relative flex flex-col gap-2 overflow-hidden rounded-2xl bg-gray-50 p-6 transition hover:bg-gray-100"
      aria-label={
        word
          ? `${t("home.random_word_widget.view_word")} ${word}`
          : t("home.random_word_widget.loading")
      }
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
                {t("home.random_word_widget.title")}
              </p>
            </div>

            <p className="font-bold">{capitalizeFirst(word)}</p>
          </div>

          <div>
            <p className="text-xs text-gray-700">
              {t("home.random_word_widget.meanings")}
            </p>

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
