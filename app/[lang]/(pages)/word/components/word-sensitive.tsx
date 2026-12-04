"use client";

import { TriangleAlertIcon } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  isSensitive?: boolean;
}

export function WordSensitive({ isSensitive }: Props) {
  const { t } = useLanguage();

  if (!isSensitive) return null;

  return (
    <div className="rounded-3xl bg-amber-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-amber-900">
        <TriangleAlertIcon size={20} className="text-amber-600" />
        {t("word.sensitive.title")}
      </h2>
      <div className="pt-2">
        <p className="text-base leading-relaxed text-amber-800">
          {t("word.sensitive.description")}
        </p>
      </div>
    </div>
  );
}
