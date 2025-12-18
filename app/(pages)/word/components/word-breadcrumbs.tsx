"use client";

import { Word } from "@/interfaces/word";
import { useLanguage } from "@/app/context/language-context";

interface WordBreadcrumbsProps {
  word: Word;
}

export function WordBreadcrumbs({ word }: WordBreadcrumbsProps) {
  const { t } = useLanguage();

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("menu.home"),
        item: "https://dicionarioangolano.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("words.breadcrumbs"),
        item: "https://dicionarioangolano.com/words",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${t("category.breadcrumbs")} ${word.word.charAt(0).toUpperCase()}`,
        item: `https://dicionarioangolano.com/category/${word.word.charAt(0).toLowerCase()}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: word.word,
        item: `https://dicionarioangolano.com/word/${word.word}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbStructuredData),
      }}
    />
  );
}
