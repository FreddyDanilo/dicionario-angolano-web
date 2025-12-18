"use client";

import { MessageSquareIcon } from "lucide-react";
import { pluralize } from "@/helpers/pluralize";
import { Example } from "@/interfaces/word";
import { useLanguage } from "@/app/context/language-context";

interface Props {
  examples: Example[] | undefined;
}

export function WordExamples({ examples }: Props) {
  const { t } = useLanguage();

  if (!examples || examples.length === 0) return null;

  return (
    <div className="rounded-2xl bg-linear-to-r from-teal-50 to-cyan-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-700">
        <MessageSquareIcon size={18} className="text-teal-600" />
        {}
        {pluralize({
          value: t("word.sections.examples"),
          size: examples.length,
        })}
      </h2>

      <div className="space-y-4">
        {examples.map((example, index) => (
          <div key={index} className="rounded-2xl bg-white p-4">
            <div className="space-y-2">
              <div className="border-l-4 border-teal-400 pl-3">
                <p className="font-semibold text-gray-800">{example.withKey}</p>
                <p className="text-gray-600">{example.withoutKey}</p>
              </div>

              {example.translation && (
                <div className="mt-3 border-l-4 border-amber-400 pl-3">
                  <p className="text-sm font-medium text-gray-600">
                    <span className="text-amber-600">🌍</span>{" "}
                    {t("word.example_translation_label") || "Tradução"}:
                  </p>
                  <p className="font-medium text-gray-700">
                    {example.translation}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
