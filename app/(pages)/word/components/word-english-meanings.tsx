"use client";

import { LanguagesIcon } from "lucide-react";
import { WordMeans } from "./word-means";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  meanings: string[];
}

export function WordEnglishMeanings({ meanings }: Props) {
  const { t } = useLanguage();

  if (meanings.length === 0) return null;

  return (
    <div className="rounded-2xl bg-linear-to-r from-amber-50 to-orange-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <LanguagesIcon size={18} className="text-amber-600" />
        {t("word.sections.english_meanings")}
      </h2>

      <div className="rounded-2xl bg-white p-3">
        <WordMeans means={meanings} />
      </div>
    </div>
  );
}
