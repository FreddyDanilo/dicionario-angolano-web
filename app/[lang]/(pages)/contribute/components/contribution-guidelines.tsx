"use client";

import { useLanguage } from "@/app/context/language-context";

const SECTION_TITLE = "text-2xl font-bold text-gray-900";

/**
 * Guideline groups.
 *
 * History of this block:
 *
 *  1. `getColorClasses()` ignored the `color` field and returned the same grey
 *     classes for all three groups, so they were identical — the property was
 *     dead code.
 *  2. The icon circles were removed (this page rendered 30 icons; the project's
 *     reference content pages render none) and the accents became a coloured
 *     left edge.
 *  3. Those coloured left edges are now gone too. All three groups are plain
 *     `rounded-2xl border border-gray-300` cards, distinguished by their
 *     headings rather than by colour.
 */
const GROUPS = [
  { type: "do", itemsCount: 6 },
  { type: "dont", itemsCount: 6 },
  { type: "quality", itemsCount: 6 },
] as const;

export function ContributionGuidelines() {
  const { t } = useLanguage();

  return (
    <section className="grid gap-4">
      <h2 className={SECTION_TITLE}>{t("contribute.guidelines.title")}</h2>

      <div className="grid gap-4">
        {GROUPS.map((group) => (
          <div
            key={group.type}
            className="rounded-2xl border border-gray-300 p-6"
          >
            <h3 className="mb-4 font-semibold text-gray-700">
              {t(`contribute.guidelines.${group.type}.title`)}
            </h3>

            <ul className="grid gap-2 text-sm text-gray-600">
              {Array.from({ length: group.itemsCount }).map((_, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300"
                  />
                  <span>
                    {t(
                      `contribute.guidelines.${group.type}.items.${itemIndex}`,
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-300 p-6">
        <h3 className="mb-2 font-semibold text-gray-700">
          {t("contribute.guidelines.reminder.title")}
        </h3>
        <p className="text-sm text-gray-600">
          {t("contribute.guidelines.reminder.text")}
        </p>
      </div>
    </section>
  );
}
