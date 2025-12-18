"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { useLanguage } from "@/app/context/language-context";
import { StatisticsCards } from "./statistics-cards";

interface StatisticsContentProps {
  quickStats: any[];
  wordsPerCategory: any[];
  lengthDistribution: Record<string, number>;
  partOfSpeechStats: Record<string, number>;
  totalWords: number;
  wordsWithExamples: number;
  wordsWithAudio: number;
  wordsWithMultipleMeanings: number;
}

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

  const translatedQuickStats = [
    {
      ...quickStats[0],
      title: t("statistics.quick_stats.total_words.title"),
      description: t("statistics.quick_stats.total_words.description"),
    },
    {
      ...quickStats[1],
      title: t("statistics.quick_stats.categories.title"),
      description: t("statistics.quick_stats.categories.description"),
    },
    {
      ...quickStats[2],
      title: t("statistics.quick_stats.avg_length.title"),
      description: t("statistics.quick_stats.avg_length.description"),
    },
    {
      ...quickStats[3],
      title: t("statistics.quick_stats.with_examples.title"),
      description: t("statistics.quick_stats.with_examples.description"),
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("statistics.breadcrumbs") }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">
            {t("statistics.h1")}
          </h1>
          <p className="text-md text-gray-600">{t("statistics.intro")}</p>
        </div>

        <StatisticsCards stats={translatedQuickStats} />

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              {t("statistics.charts.category_distribution")}
            </h3>
            <div className="max-h-64 space-y-3 overflow-y-auto">
              {wordsPerCategory.map((item) => (
                <div
                  key={item.category}
                  className="flex items-center justify-between"
                >
                  <span className="font-medium text-gray-700">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-600"
                        style={{
                          width: `${Math.max((item.count / wordsPerCategory[0].count) * 100, 2)}%`,
                        }}
                      />
                    </div>
                    <span className="w-12 text-right text-sm text-gray-600">
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              {t("statistics.charts.length_distribution")}
            </h3>
            <div className="space-y-3">
              {Object.entries(lengthDistribution)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([range, count]) => (
                  <div
                    key={range}
                    className="flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-700">
                      {range} {t("statistics.charts.characters")}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-green-600"
                          style={{
                            width: `${Math.max((count / totalWords) * 100, 2)}%`,
                          }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              {t("statistics.charts.part_of_speech")}
            </h3>
            <div className="max-h-64 space-y-3 overflow-y-auto">
              {Object.entries(partOfSpeechStats)
                .sort(([, a], [, b]) => b - a)
                .map(([pos, count]) => (
                  <div key={pos} className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{pos}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-purple-600"
                          style={{
                            width: `${Math.max((count / totalWords) * 100, 2)}%`,
                          }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-700">
              {t("statistics.charts.quality")}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  {t("statistics.quality_metrics.with_examples")}
                </span>
                <span className="text-sm text-gray-600">
                  {wordsWithExamples} (
                  {Math.round((wordsWithExamples / totalWords) * 100)}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  {t("statistics.quality_metrics.with_audio")}
                </span>
                <span className="text-sm text-gray-600">
                  {wordsWithAudio} (
                  {Math.round((wordsWithAudio / totalWords) * 100)}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  {t("statistics.quality_metrics.multi_meaning")}
                </span>
                <span className="text-sm text-gray-600">
                  {wordsWithMultipleMeanings} (
                  {Math.round((wordsWithMultipleMeanings / totalWords) * 100)}
                  %)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-700">
            {t("statistics.growth.title")}
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-medium text-gray-700">
                {t("statistics.growth.how_it_grows.title")}
              </h4>
              <p className="text-sm text-gray-600">
                {t("statistics.growth.how_it_grows.description")}
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-medium text-gray-700">
                {t("statistics.growth.next_goals.title")}
              </h4>
              <p className="text-sm text-gray-600">
                {t("statistics.growth.next_goals.description")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("statistics.meta_title")}
        description={t("statistics.meta_description")}
        url={`https://dicionarioangolano.com/statistics`}
      />
    </div>
  );
}
