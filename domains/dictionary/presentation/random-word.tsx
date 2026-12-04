"use client";

import { Link } from "@/shared/ui/link";
import { ShuffleIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";
import Image from "next/image";
import { useLanguage } from "@/app/context/language-context";
import type { RandomWordPoolItem } from "@/domains/dictionary/data-access/word.queries";

interface Props {
  pool: RandomWordPoolItem[];
}

export function RandomWord({ pool }: Props) {
  const { t, language } = useLanguage();

  /**
   * Initially renders the first word for consistent SSR and Hydration.
   */
  const [picked, setPicked] = useState<RandomWordPoolItem | null>(pool[0] ?? null);

  /**
   * Picks 1 random word on the client after mount.
   */
  useEffect(() => {
    setPicked(pool[Math.floor(Math.random() * pool.length)] ?? null);
  }, [pool]);

  if (!picked) return null;

  /*
   * The widget sits on both locales, so the definition has to follow the page
   * language - an English page showing "Doença grave que afeta a perna…" is
   * only half translated. Entries without a translation fall back to the
   * Portuguese meanings rather than showing an empty line.
   */
  const meanings =
    language === "en" && picked.englishMeanings.length > 0
      ? picked.englishMeanings
      : picked.meanings;
  const firstMeaning = meanings[0];

  return (
    <Link
      href={`/word/${picked.word}`}
      className="relative flex flex-col gap-2 overflow-hidden rounded-2xl bg-gray-50 p-6 transition hover:bg-gray-100"
      aria-label={`${t("home.random_word_widget.view_word")} ${picked.word}`}
    >
      <Fragment>
        <div className="flex flex-col">
          <div className="mb-2 flex items-center gap-2">
            <ShuffleIcon
              size={18}
              className="text-green-600"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-gray-700">
              {t("home.random_word_widget.title")}
            </p>
          </div>

          <p className="font-bold">{capitalizeFirst(picked.word)}</p>
        </div>

        <div>
          <p className="text-xs text-gray-700">
            {t("home.random_word_widget.meanings")}
          </p>

          <p className="mr-[80px] font-medium text--700">
            {firstMeaning ? capitalizeFirst(firstMeaning) : ""}
          </p>
        </div>

        <Image
          src="/random-word.webp"
          width={128}
          height={128}
          alt={t("home.random_word_widget.image_alt")}
          loading="lazy"
          decoding="async"
          className="absolute right-0 bottom-0"
        />
      </Fragment>
    </Link>
  );
}
