"use client";

import { UsersIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  authors: string[];
}

export function WordAuthors({ authors }: Props) {
  const { t } = useLanguage();

  return (
    <div className="rounded-2xl border border-gray-300 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-gray-600">
        <UsersIcon size={18} className="text-gray-500" />
        {authors.length > 1
          ? t("word.authors.title_plural")
          : t("word.authors.title_singular")}
      </h2>

      <div className="space-y-3">
        {authors.map((author, index) => (
          <div key={index + author} className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-600">
              {author.trim().charAt(0).toUpperCase()}
            </div>
            <p className="text-sm font-medium text-gray-800">{author.trim()}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-gray-200 pt-3">
        <p className="text-xs text-gray-500">{t("word.authors.thank_you")}</p>
      </div>
    </div>
  );
}
