"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { useLanguage } from "@/app/context/language-context";
import {
  BookOpenIcon,
  GlobeIcon,
  LanguagesIcon,
  QuoteIcon,
  ScrollTextIcon,
  UsersIcon,
  CheckCircleIcon,
} from "lucide-react";

export function LanguageHistoryContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("language_history.breadcrumbs") }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">
            {t("language_history.h1")}
          </h1>
          <p className="text-md text-gray-600">{t("language_history.intro")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-6">
            <section className="rounded-2xl bg-amber-50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-amber-900">
                <ScrollTextIcon size={24} />
                {t("language_history.origins.title")}
              </h2>
              <div className="space-y-4 text-amber-900">
                <p>{t("language_history.origins.p1")}</p>
                <p>{t("language_history.origins.p2")}</p>
                <div className="mt-4 rounded-xl bg-amber-100 p-4">
                  <h3 className="mb-2 font-bold">
                    {t("language_history.origins.did_you_know.title")}
                  </h3>
                  <p>{t("language_history.origins.did_you_know.text")}</p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-blue-50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-blue-900">
                <GlobeIcon size={24} />
                {t("language_history.evolution.title")}
              </h2>
              <div className="space-y-4 text-blue-900">
                <p>{t("language_history.evolution.p1")}</p>
                <ul className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl bg-white p-4 shadow-sm">
                    <h3 className="mb-2 font-bold text-blue-800">
                      {t("language_history.evolution.stages.0.title")}
                    </h3>
                    <p className="text-sm">
                      {t("language_history.evolution.stages.0.text")}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4 shadow-sm">
                    <h3 className="mb-2 font-bold text-blue-800">
                      {t("language_history.evolution.stages.1.title")}
                    </h3>
                    <p className="text-sm">
                      {t("language_history.evolution.stages.1.text")}
                    </p>
                  </div>
                </ul>
              </div>
            </section>

            <section className="rounded-2xl bg-green-50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-green-900">
                <LanguagesIcon size={24} />
                {t("language_history.influences.title")}
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-bold text-green-800">
                    {t("language_history.influences.bantu.title")}
                  </h3>
                  <ul className="space-y-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                        {t(`language_history.influences.bantu.items.${i}`)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-green-800">
                    {t("language_history.influences.portuguese.title")}
                  </h3>
                  <ul className="space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <div className="h-2 w-2 rounded-full bg-blue-500" />
                        {t(`language_history.influences.portuguese.items.${i}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className="sticky top-24 grid h-fit gap-6">
            <div className="rounded-2xl bg-purple-50 p-6">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-purple-900">
                <QuoteIcon size={20} />
                {t("language_history.influences.curiosities.title")}
              </h3>
              <ul className="space-y-3">
                <li className="text-sm text-purple-800">
                  {t("language_history.influences.curiosities.items.0")}
                </li>
                <li className="text-sm text-purple-800">
                  {t("language_history.influences.curiosities.items.1")}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-700">
                <UsersIcon size={20} />
                {t("language_history.influences.cultural_contributions.title")}
              </h3>
              <ul className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <CheckCircleIcon size={16} className="text-green-500" />
                    {t(
                      `language_history.influences.cultural_contributions.items.${i}`,
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="article"
        title={t("language_history.meta_title")}
        description={t("language_history.meta_description")}
        url={`https://dicionarioangolano.com/language-history`}
      />
    </div>
  );
}
