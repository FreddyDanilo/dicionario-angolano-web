"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { getCategories } from "@/data-access/get-categories";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  current?: string;
}

export function Categories({ current }: Props) {
  const { categories } = getCategories();
  const { t } = useLanguage();

  return (
    <div className="flex gap-1 overflow-x-auto px-4 pt-4" id="scrollbar-hidden">
      {categories.map((category, index) => (
        <Link
          href={ROUTES.category + `/${category}`}
          key={category + index}
          className={`flex aspect-square min-w-[44px] flex-1 items-center justify-center rounded-full border border-gray-300 text-sm font-semibold text-gray-700 uppercase transition hover:border-gray-500 md:min-w-fit ${
            category === current ? "bg-gray-100" : ""
          }`}
          title={`${t("category.words_in_category") || "Ver palavras de"} ${category.toUpperCase()}`}
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
