"use client";

import { useLanguage } from "@/app/context/language-context";
import { Example } from "@/domains/dictionary/domain/word";
import { MessageSquareIcon } from "lucide-react";

interface Props {
  examples: Example[] | undefined;
}

export function WordExamples({ examples }: Props) {
  const { t } = useLanguage();

  if (!examples || examples.length === 0) return null;

  return (
    <div className="rounded-3xl bg-gray-50 p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
        <MessageSquareIcon size={20} className="text-gray-600" />
        {t("word.sections.examples")}
      </h2>

      <div className="space-y-4">
        {examples.map((example, index) => (
          <div key={index} className="rounded-2xl bg-white p-5">
            <div className="space-y-2">
              <div className="border-l-4 border-gray-400 pl-3">
                <p className="font-semibold text-gray-800">{example.angolan}</p>
                <p className="text-gray-600">{example.portuguese}</p>
              </div>

              {example.english && (
                <div className="mt-3 border-l-4 border-gray-200 pl-3">
                  <p className="text-sm font-medium text-gray-500">
                    <span className="text-gray-400">🌍</span>{" "}
                    {t("word.example_translation_label")}:
                  </p>
                  <p className="font-medium text-gray-700">
                    {example.english}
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
