"use client";

import { FileText } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  description: string;
  englishDescription?: string;
}

export function WordDescription({ description, englishDescription }: Props) {
  const { language, t } = useLanguage();
  const text =
    language === "en" && englishDescription?.trim()
      ? englishDescription
      : description;

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
        <FileText size={20} className="text-gray-600" />
        {t("word.sections.description")}
      </h2>
      <p className="pt-2 leading-relaxed text-gray-700">{text}</p>
    </div>
  );
}
