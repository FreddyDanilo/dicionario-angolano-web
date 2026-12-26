"use client";

import { PlaySound } from "@/domains/dictionary/presentation/play-sound";
import { ROUTES } from "@/shared/constants/urls";
import { trackEvent } from "@/shared/helpers/analytics";
import { Link } from "@/shared/ui/link";
import { useLanguage } from "@/app/context/language-context";
import { useEffect } from "react";

interface Props {
  word: string;
  audio?: string;
  syllables: string;
}

export function WordHeader({ word, audio, syllables }: Props) {
  const { t } = useLanguage();

  useEffect(() => {
    trackEvent("word_viewed", {
      word,
      has_audio: Boolean(audio),
      screen: "word_detail",
    });
  }, [word, audio]);

  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold text-gray-900 capitalize md:text-5xl">
            <Link href={ROUTES.word + `/${word}`} className="hover:underline">
              {word}
            </Link>
          </h1>
          <p
            className="text-sm font-semibold text-gray-500"
            title={t("word.syllables_label") || "Separação silábica"}
          >
            {syllables}
          </p>
        </div>

        <div className="-mt-4">
          <PlaySound audio={audio} />
        </div>
      </div>
    </div>
  );
}
