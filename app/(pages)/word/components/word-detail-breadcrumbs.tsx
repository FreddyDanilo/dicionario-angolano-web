"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  word: string;
}

export function WordDetailBreadcrumbs({ word }: Props) {
  const { t } = useLanguage();

  return (
    <Breadcrumbs
      items={[
        { label: t("words.breadcrumbs") || "Palavras", href: "/words" },
        {
          label: `${t("category.breadcrumbs")} ${word.charAt(0).toUpperCase()}`,
          href: `/category/${word.charAt(0).toLowerCase()}`,
        },
        { label: word },
      ]}
    />
  );
}
