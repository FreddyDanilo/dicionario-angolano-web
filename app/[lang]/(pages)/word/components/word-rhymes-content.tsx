"use client";

import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { MusicIcon } from "lucide-react";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  rhymes: string[];
  word: string;
}

export function WordRhymesContent({ rhymes, word }: Props) {
  const { t } = useLanguage();
  const totalRhymes = rhymes.length;

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
        <MusicIcon size={20} className="text-gray-600" />
        {}
        {t("word.sections.rhymes") || "Rimas com"} {word}
      </h2>

      <div className="pt-2">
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
              className="flex items-center justify-center rounded-xl bg-white p-2 text-center font-semibold text-gray-800 transition-colors hover:bg-gray-200 hover:text-gray-900"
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
