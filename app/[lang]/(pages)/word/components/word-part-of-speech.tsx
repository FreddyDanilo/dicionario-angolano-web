"use client";

import { BookOpenIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  poses: string[];
}

export function WordPartOfSpeech({ poses }: Props) {
  const { t } = useLanguage();

  const getClassDescription = (partOfSpeech: string) => {
    const key = partOfSpeech.toLowerCase();

    const translation = t(`word.part_of_speech.definitions.${key}`);

    if (translation === `word.part_of_speech.definitions.${key}`) {
      return t("word.part_of_speech.fallback");
    }
    return translation;
  };

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
        <BookOpenIcon size={20} className="text-gray-600" />
        {t("word.part_of_speech.title")}
      </h2>

      <div className="space-y-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {poses.map((p, index) => (
            <span key={index} className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-800 capitalize">
              {p}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          {poses.map((p, index) => (
            <p key={index} className="text-sm leading-relaxed text-gray-600">
              <span className="font-semibold">{p}:</span> {getClassDescription(p)}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
