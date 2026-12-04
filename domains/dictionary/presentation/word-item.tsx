"use client";

import { ROUTES } from "@/shared/constants/urls";
import { Word } from "@/domains/dictionary/domain/word";
import {
  MessageCircleMoreIcon,
  TriangleAlertIcon,
  Volume2Icon,
} from "lucide-react";
import { Link } from "@/shared/ui/link";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  item: Word;
}

export function WordItem({ item }: Props) {
  const { t } = useLanguage();
  const hasAudio = item.audio;
  const hasExample = item.examples;

  return (
    <Link
      href={ROUTES.word + `/${item.word}`}
      prefetch={false}
      className={
        "flex items-center justify-between gap-2 rounded-2xl border border-gray-300 p-5 transition duration-200 hover:border-gray-500"
      }
      aria-label={`${t("words.word_card.read_more")}: ${item.word}${
        item.isSensitive ? ` (${t("word.sensitive")})` : ""
      }`}
    >
      <p className="flex items-center gap-2 font-bold capitalize">
        {item.word}
      </p>

      <div
        className="flex items-center gap-1"
        aria-label={t("words.word_card.features")}
      >
        {item.isSensitive && (
          <div title={t("word.sensitive")} className="flex items-center gap-1">
            <TriangleAlertIcon
              size={16}
              className="text-yellow-500"
              aria-label={t("word.sensitive")}
            />
          </div>
        )}

        {hasExample && (
          <div
            title={t("words.word_card.examples")}
            className="flex items-center gap-1"
          >
            <MessageCircleMoreIcon
              size={16}
              className="text-gray-700"
              aria-label={t("words.word_card.examples")}
            />
          </div>
        )}

        {hasAudio && (
          <div
            title={t("word.sections.audio")}
            className="flex items-center gap-1"
          >
            <Volume2Icon
              size={16}
              className="text-gray-700"
              aria-label={t("word.sections.audio")}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
