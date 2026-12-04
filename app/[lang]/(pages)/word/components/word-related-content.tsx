"use client";

import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { LinkIcon } from "lucide-react";
import { capitalizeFirst } from "@/shared/helpers/capitalize-first";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  related: string[];
}

export function WordRelatedContent({ related }: Props) {
  const { t } = useLanguage();
  const totalRelated = related.length;

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
        <LinkIcon size={20} className="text-gray-600" />
        {t("word.sections.related")}
      </h2>

      <div className="pt-2">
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
              className="flex items-center justify-center rounded-xl bg-white p-2 text-center font-semibold text-gray-800 transition-colors hover:bg-gray-200 hover:text-gray-900"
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
