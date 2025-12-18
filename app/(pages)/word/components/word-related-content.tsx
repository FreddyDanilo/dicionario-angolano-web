"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { LinkIcon } from "lucide-react";
import { capitalizeFirst } from "@/helpers/capitalize-first";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  related: string[];
}

export function WordRelatedContent({ related }: Props) {
  const { t } = useLanguage();
  const totalRelated = related.length;

  return (
    <div className="rounded-2xl bg-linear-to-r from-indigo-50 to-purple-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <LinkIcon size={18} className="text-indigo-600" />
        {t("word.sections.related")}
      </h2>

      <div className="rounded-2xl bg-white p-3">
        <div
          className={`grid gap-2 ${
            totalRelated === 2
              ? "grid-cols-2"
              : totalRelated === 3
                ? "grid-cols-2 md:grid-cols-3"
                : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          }`}
        >
          {related.map((item) => (
            <Link
              href={`${ROUTES.word}/${item}`}
              className="flex items-center justify-center rounded-xl bg-indigo-50 p-2 text-center font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 hover:text-indigo-800"
              key={item}
            >
              {capitalizeFirst(item)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
