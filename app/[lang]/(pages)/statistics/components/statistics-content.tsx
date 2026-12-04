"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { useLanguage } from "@/app/context/language-context";

interface CategoryCount {
  category: string;
  count: number;
}

interface StatisticsContentProps {
  /** Four values, in the order the labels below expect them. */
  quickStats: string[];
  wordsPerCategory: CategoryCount[];
  lengthDistribution: Record<string, number>;
  partOfSpeechStats: Record<string, number>;
  totalWords: number;
  wordsWithExamples: number;
  wordsWithAudio: number;
  wordsWithMultipleMeanings: number;
}

/**
 * Section wrapper and heading, matching the contribute and language-history
 * pages.
 *
 * The gap lives on the section and the heading carries no margin: in CSS Grid
 * gaps do not collapse with margins, so `grid gap-2` plus `mb-6` used to put
 * 8 + 24 = 32px under every heading. With the margin gone the gap is the only
 * spacing, which makes it predictable and consistent with the other pages.
 */
const SECTION = "grid gap-4";
const SECTION_TITLE = "text-2xl font-bold text-gray-900";
const STAT_LIST = "list-inside list-disc pl-4 text-gray-600";

/** Label/description pairs for the four quick statistics, in order. */
const QUICK_STAT_KEYS = [
  "total_words",
  "categories",
  "avg_length",
  "with_examples",
] as const;

export function StatisticsContent({
  quickStats,
  wordsPerCategory,
  lengthDistribution,
  partOfSpeechStats,
  totalWords,
  wordsWithExamples,
  wordsWithAudio,
  wordsWithMultipleMeanings,
}: StatisticsContentProps) {
  const { t } = useLanguage();

  const percent = (value: number) =>
    Math.round((value / totalWords) * 100);

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("statistics.breadcrumbs") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("statistics.h1")}
        </h1>
        <p className="text-md text-gray-600">{t("statistics.intro")}</p>
      </div>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>
          {t("statistics.quick_stats_title")}
        </h2>
        <ul className={STAT_LIST}>
          {QUICK_STAT_KEYS.map((key, index) => (
            <li key={key}>
              <span className="font-bold">
                {t(`statistics.quick_stats.${key}.title`)}:
              </span>{" "}
              {quickStats[index]} -{" "}
              {t(`statistics.quick_stats.${key}.description`)}
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>
          {t("statistics.charts.category_distribution")}
        </h2>
        <ul className={STAT_LIST}>
          {wordsPerCategory.map((item) => (
            <li key={item.category}>
              <span className="font-bold">{item.category}:</span> {item.count}
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>
          {t("statistics.charts.length_distribution")}
        </h2>
        <ul className={STAT_LIST}>
          {Object.entries(lengthDistribution)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([range, count]) => (
              <li key={range}>
                <span className="font-bold">
                  {range} {t("statistics.charts.characters")}:
                </span>{" "}
                {count}
              </li>
            ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>
          {t("statistics.charts.part_of_speech")}
        </h2>
        <ul className={STAT_LIST}>
          {Object.entries(partOfSpeechStats)
            .sort(([, a], [, b]) => b - a)
            .map(([pos, count]) => (
              <li key={pos}>
                <span className="font-bold">{pos}:</span> {count}
              </li>
            ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>{t("statistics.charts.quality")}</h2>
        <ul className={STAT_LIST}>
          <li>
            <span className="font-bold">
              {t("statistics.quality_metrics.with_examples")}:
            </span>{" "}
            {wordsWithExamples} ({percent(wordsWithExamples)}%)
          </li>
          <li>
            <span className="font-bold">
              {t("statistics.quality_metrics.with_audio")}:
            </span>{" "}
            {wordsWithAudio} ({percent(wordsWithAudio)}%)
          </li>
          <li>
            <span className="font-bold">
              {t("statistics.quality_metrics.multi_meaning")}:
            </span>{" "}
            {wordsWithMultipleMeanings} ({percent(wordsWithMultipleMeanings)}%)
          </li>
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className={SECTION_TITLE}>{t("statistics.growth.title")}</h2>

        {/*
          Each sub-heading + paragraph is wrapped in its own block. As direct
          children of the grid, the heading margins added to the grid gap
          (the second one had `mt-2 mb-3`, giving 28px instead of 20px).
        */}
        <div>
          <h3 className="mb-3 text-xl font-semibold text-gray-800">
            {t("statistics.growth.how_it_grows.title")}
          </h3>
          <p className="text-gray-600">
            {t("statistics.growth.how_it_grows.description")}
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-gray-800">
            {t("statistics.growth.next_goals.title")}
          </h3>
          <p className="text-gray-600">
            {t("statistics.growth.next_goals.description")}
          </p>
        </div>
      </section>

      <SchemaOrg
        type="website"
        title={t("statistics.meta_title")}
        description={t("statistics.meta_description")}
        url={"https://dicionarioangolano.com/statistics"}
      />
    </div>
  );
}
