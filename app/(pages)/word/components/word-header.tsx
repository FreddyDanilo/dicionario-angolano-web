"use client";

import { PlaySound } from "@/app/components/play-sound";
import { ROUTES } from "@/constants/urls";
import Link from "next/link";
import React from "react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  word: string;
  audio?: string;
  syllables: string;
}

export function WordHeader({ word, audio, syllables }: Props) {
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold capitalize md:text-2xl">
          <Link href={ROUTES.word + `/${word}`} className="hover:underline">
            {word}
          </Link>
        </h1>

        <PlaySound audio={audio} />
      </div>

      <p
        className="pl-4 text-sm font-bold text-gray-700"
        title={t("word.syllables_label") || "Separação silábica"}
      >
        • {syllables}
      </p>
    </div>
  );
}
