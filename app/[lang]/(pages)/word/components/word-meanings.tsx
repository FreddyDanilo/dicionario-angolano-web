"use client";

import { BookIcon } from "lucide-react";
import { pluralize } from "@/shared/helpers/pluralize";
import { WordMeans } from "./word-means";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  meanings: string[];
}

export function WordMeanings({ meanings }: Props) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
        <BookIcon size={20} className="text-gray-600" />
        {pluralize({
          value: t("word.sections.definitions"),
          size: meanings.length,
        })}
      </h2>

      <div className="pt-2">
        <WordMeans means={meanings} />
      </div>
    </div>
  );
}
