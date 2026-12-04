"use client";

import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { getCategories } from "@/domains/blog/data-access/category.queries";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  current?: string;
}

export function Categories({ current }: Props) {
  const { categories } = getCategories();
  const { t } = useLanguage();

  return (
    <nav aria-label="Categorias" className="flex gap-1 overflow-x-auto px-4 pt-4" id="scrollbar-hidden">
      {categories.map((category, index) => (
        <Link
          href={ROUTES.category + `/${category}`}
          key={category + index}
          className={`flex aspect-square min-w-[44px] flex-1 items-center justify-center rounded-full border border-gray-300 text-sm font-semibold text-gray-700 uppercase transition hover:border-gray-500 md:min-w-fit md:px-4 ${
            category === current ? "bg-gray-100" : ""
          }`}
          aria-current={category === current ? "page" : undefined}
          title={`${t("category.words_in_category") || "Ver palavras de"} ${category.toUpperCase()}`}
        >
          {category}
        </Link>
      ))}
    </nav>
  );
}
