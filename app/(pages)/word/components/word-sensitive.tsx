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
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
      <div className="flex items-start gap-3">
        <div className="shrink-0">
          <TriangleAlertIcon className="h-5 w-5 text-amber-600" />
        </div>

        <div className="flex-1 space-y-2">
          <h3 className="text-sm font-semibold text-amber-800">
            {t("word.sensitive.title")}
          </h3>

          <p className="text-sm leading-relaxed text-amber-700">
            {t("word.sensitive.description")}
          </p>
        </div>
      </div>
    </div>
  );
}
