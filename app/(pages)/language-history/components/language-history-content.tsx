"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BookOpenIcon,
  GlobeIcon,
  HistoryIcon,
  LanguagesIcon,
  MessageCircleIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function LanguageHistoryContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            {
              label: t("educational_resources.title"),
              href: "/educational-resources",
            },
            { label: t("language_history.title") },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="mb-4 text-3xl font-bold text-gray-800">
              {t("language_history.h1")}
            </h1>
            <p className="text-lg text-gray-600">
              {t("language_history.intro")}
            </p>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100">
            <Image
              src="/history.jpg"
              alt="História da Língua - Ilustração"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <section className="grid gap-6 py-6 ring-offset-2">
          <div className="flex items-center gap-2 text-blue-700">
            <HistoryIcon className="h-6 w-6" />
            <h2 className="text-2xl font-bold">
              {t("language_history.origins.title")}
            </h2>
          </div>
          <p className="text-gray-700">
            {t("language_history.origins.description")}
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-blue-50 p-6">
              <h3 className="mb-2 text-xl font-semibold text-blue-900">
                {t("language_history.origins.colonial.title")}
              </h3>
              <span className="mb-4 inline-block rounded-md bg-blue-200 px-2 py-1 text-sm font-bold text-blue-800">
                {t("language_history.origins.colonial.period")}
              </span>
              <p className="mb-4 text-blue-800">
                {t("language_history.origins.colonial.description")}
              </p>
              <ul className="space-y-2 text-sm text-blue-900">
                {Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                    {t(`language_history.origins.colonial.highlights.${i}`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-green-50 p-6">
              <h3 className="mb-2 text-xl font-semibold text-green-900">
                {t("language_history.origins.post_independence.title")}
              </h3>
              <span className="mb-4 inline-block rounded-md bg-green-200 px-2 py-1 text-sm font-bold text-green-800">
                {t("language_history.origins.post_independence.period")}
              </span>
              <p className="mb-4 text-green-800">
                {t("language_history.origins.post_independence.description")}
              </p>
              <ul className="space-y-2 text-sm text-green-900">
                {Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    {t(
                      `language_history.origins.post_independence.highlights.${i}`,
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-6 py-6">
          <div className="flex items-center gap-2 text-purple-700">
            <LanguagesIcon className="h-6 w-6" />
            <h2 className="text-2xl font-bold">
              {t("language_history.influences.title")}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {t("language_history.influences.national_languages.title")}
              </h3>
              <p className="text-gray-600">
                {t(
                  "language_history.influences.national_languages.description",
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-sm text-purple-700"
                  >
                    {t(
                      `language_history.influences.national_languages.items.${i}`,
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {t("language_history.influences.cultural_contributions.title")}
              </h3>
              <p className="text-gray-600">
                {t(
                  "language_history.influences.cultural_contributions.description",
                )}
              </p>
              <ul className="space-y-2">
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
        </section>

        <section className="grid gap-6 py-6">
          <div className="flex items-center gap-2 text-orange-700">
            <GlobeIcon className="h-6 w-6" />
            <h2 className="text-2xl font-bold">
              {t("language_history.characteristics.title")}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-6">
              <BookOpenIcon className="mb-3 h-8 w-8 text-orange-500" />
              <h3 className="mb-2 font-semibold text-gray-800">
                {t("language_history.characteristics.lexicon.title")}
              </h3>
              <p className="text-sm text-gray-600">
                {t("language_history.characteristics.lexicon.description")}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <MessageCircleIcon className="mb-3 h-8 w-8 text-orange-500" />
              <h3 className="mb-2 font-semibold text-gray-800">
                {t("language_history.characteristics.semantics.title")}
              </h3>
              <p className="text-sm text-gray-600">
                {t("language_history.characteristics.semantics.description")}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <HistoryIcon className="mb-3 h-8 w-8 text-orange-500" />
              <h3 className="mb-2 font-semibold text-gray-800">
                {t("language_history.characteristics.syntax.title")}
              </h3>
              <p className="text-sm text-gray-600">
                {t("language_history.characteristics.syntax.description")}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            {t("language_history.recognition.title")}
          </h2>
          <p className="mb-6 text-gray-700">
            {t("language_history.recognition.description")}
          </p>
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 font-semibold text-gray-800">
              {t("language_history.recognition.milestones.title")}
            </h3>
            <ul className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-600">
                  <span className="font-bold text-blue-600">•</span>
                  {t(`language_history.recognition.milestones.items.${i}`)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-2xl bg-gradient-to-r from-gray-800 to-gray-900 p-8 text-center text-white">
          <h2 className="mb-4 text-2xl font-bold">
            {t("language_history.explore.title")}
          </h2>
          <p className="mb-8 text-gray-300">
            {t("language_history.explore.description")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/educational-resources"
              className="rounded-lg bg-white px-6 py-3 font-bold text-gray-900 transition-colors hover:bg-gray-100"
            >
              {t("language_history.explore.buttons.educational")}
            </Link>
            <Link
              href="/study-guides"
              className="rounded-lg border-2 border-white bg-transparent px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
            >
              {t("language_history.explore.buttons.guides")}
            </Link>
          </div>
        </section>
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
