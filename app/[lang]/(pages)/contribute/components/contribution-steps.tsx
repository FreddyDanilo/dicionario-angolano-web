"use client";

import { useLanguage } from "@/app/context/language-context";

const SECTION_TITLE =
  "text-2xl font-bold text-gray-900";

/**
 * Steps of the contribution process.
 *
 * The tip list used a `CheckCircleIcon` per tip — 3 to 4 icons per step, 15 in
 * total on one section — which made the page noisy. Plain markers read better
 * and match the rest of the project.
 */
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
    <section className="grid gap-4">
      <h2 className={SECTION_TITLE}>{t("contribute.steps.title")}</h2>

      <ol className="grid gap-4">
        {steps.map((step, index) => (
          <li key={step.number} className="flex gap-4">
            <div className="flex shrink-0 flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#821A21]/10 text-sm font-semibold text-[#821A21]">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="mt-2 w-0.5 flex-1 bg-gray-200" />
              )}
            </div>

            <div className="flex-1 pb-2">
              <h3 className="mb-2 text-lg font-semibold text-gray-800">
                {t(`contribute.steps.${step.id}.title`)}
              </h3>
              <p className="mb-3 text-sm text-gray-600">
                {t(`contribute.steps.${step.id}.description`)}
              </p>
              <ul className="grid gap-1">
                {Array.from({ length: step.tipsCount }).map((_, tipIndex) => (
                  <li
                    key={tipIndex}
                    className="flex items-start gap-2 text-xs text-gray-500"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gray-400"
                    />
                    <span>
                      {t(`contribute.steps.${step.id}.tips.${tipIndex}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
