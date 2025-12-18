"use client";

import { useLanguage } from "@/app/context/language-context";
import { CheckCircleIcon } from "lucide-react";

export function ContributionSteps() {
  const { t } = useLanguage();

  const steps = [
    { number: 1, id: "step1", tipsCount: 3 },
    { number: 2, id: "step2", tipsCount: 4 },
    { number: 3, id: "step3", tipsCount: 3 },
    { number: 4, id: "step4", tipsCount: 3 },
    { number: 5, id: "step5", tipsCount: 3 },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-700">
        {t("contribute.steps.title")}
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={step.number} className="flex gap-4">
            <div className="shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="mx-auto mt-2 h-6 w-0.5 bg-gray-200"></div>
              )}
            </div>

            <div className="flex-1">
              <h3 className="mb-2 font-semibold text-gray-700">
                {t(`contribute.steps.${step.id}.title`)}
              </h3>
              <p className="mb-3 text-sm text-gray-600">
                {t(`contribute.steps.${step.id}.description`)}
              </p>
              <div className="space-y-1">
                {Array.from({ length: step.tipsCount }).map((_, tipIndex) => (
                  <div
                    key={tipIndex}
                    className="flex items-center gap-2 text-xs text-gray-500"
                  >
                    <CheckCircleIcon size={12} className="text-green-500" />
                    {t(`contribute.steps.${step.id}.tips.${tipIndex}`)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
