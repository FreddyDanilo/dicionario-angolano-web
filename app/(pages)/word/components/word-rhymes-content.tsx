"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { MusicIcon } from "lucide-react";
import { capitalizeFirst } from "@/helpers/capitalize-first";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  rhymes: string[];
  word: string;
}

export function WordRhymesContent({ rhymes, word }: Props) {
  const { t } = useLanguage();
  const totalRhymes = rhymes.length;

  return (
    <div className="rounded-2xl bg-linear-to-r from-rose-50 to-pink-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <MusicIcon size={18} className="text-rose-600" />
        {



}
        {t("word.sections.rhymes") || "Rimas com"} {word}
      </h2>

      <div className="rounded-2xl bg-white p-3">
        <div
          className={`grid gap-2 ${
            totalRhymes === 2
              ? "grid-cols-2"
              : totalRhymes === 3
                ? "grid-cols-2 md:grid-cols-3"
                : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          }`}
        >
          {rhymes.map((item) => (
            <Link
              href={`${ROUTES.word}/${item}`}
              className="flex items-center justify-center rounded-xl bg-rose-50 p-2 text-center font-semibold text-rose-700 transition-colors hover:bg-rose-100 hover:text-rose-800"
              key={item}
            >
              {capitalizeFirst(item)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
