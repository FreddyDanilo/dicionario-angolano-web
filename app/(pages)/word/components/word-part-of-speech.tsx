"use client";

import { BookOpenIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  pos: string;
}

export function WordPartOfSpeech({ pos }: Props) {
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
    <div className="rounded-2xl bg-linear-to-r from-blue-50 to-indigo-50 p-6">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-700">
        <BookOpenIcon size={18} className="text-blue-600" />
        {t("word.part_of_speech.title")}
      </h2>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 capitalize">
            {pos}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          {getClassDescription(pos)}
        </p>
      </div>
    </div>
  );
}
