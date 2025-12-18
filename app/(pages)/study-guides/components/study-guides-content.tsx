"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BookIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckCircleIcon,
  GraduationCapIcon,
  LightbulbIcon,
  PenToolIcon,
} from "lucide-react";
import Link from "next/link";

export function StudyGuidesContent() {
  const { t } = useLanguage();

  const guides = [
    { id: "beginner", topicsCount: 5, exercisesCount: 4 },
    { id: "intermediate", topicsCount: 5, exercisesCount: 4 },
    { id: "advanced", topicsCount: 5, exercisesCount: 4 },
  ];

  const tips = ["spaced_repetition", "context", "active_practice"];

  const weekDays = ["monday", "tuesday", "wednesday", "thursday", "friday"];

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            {
              label: t("educational_resources.title"),
              href: "/educational-resources",
            },
            { label: t("study_guides.title") },
          ]}
        />

        <h1 className="text-2xl font-bold text-gray-700">
          {t("study_guides.h1")}
        </h1>

        <p className="text-md text-gray-600">{t("study_guides.intro")}</p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("study_guides.guides.title")}
          </h2>

          <div className="grid gap-6">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="hidden rounded-full bg-blue-100 p-3 sm:block">
                    <GraduationCapIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                        {t(`study_guides.guides.${guide.id}.level`)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {t(`study_guides.guides.${guide.id}.duration`)}
                      </span>
                    </div>
                    <h3 className="mb-1 text-xl font-semibold text-gray-800">
                      {t(`study_guides.guides.${guide.id}.title`)}
                    </h3>
                    <p className="text-gray-600">
                      {t(`study_guides.guides.${guide.id}.description`)}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg bg-gray-50 p-4">
                    <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-700">
                      <BookIcon size={18} />
                      {t(`study_guides.guides.${guide.id}.topics.title`)}
                    </h4>
                    <ul className="space-y-2">
                      {Array.from({ length: guide.topicsCount }).map((_, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-400"></span>
                          <span className="text-sm text-gray-600">
                            {t(
                              `study_guides.guides.${guide.id}.topics.items.${i}`,
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-700">
                      <PenToolIcon size={18} />
                      {t(`study_guides.guides.${guide.id}.exercises.title`)}
                    </h4>
                    <ul className="space-y-2">
                      {Array.from({ length: guide.exercisesCount }).map(
                        (_, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircleIcon
                              size={16}
                              className="mt-0.5 text-green-500"
                            />
                            <span className="text-sm text-gray-600">
                              {t(
                                `study_guides.guides.${guide.id}.exercises.items.${i}`,
                              )}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="grid gap-4">
            <h2 className="text-xl font-semibold text-gray-700">
              {t("study_guides.study_tips.title")}
            </h2>
            <div className="space-y-4">
              {tips.map((tip) => (
                <div
                  key={tip}
                  className="flex gap-4 rounded-xl border border-yellow-200 bg-yellow-50 p-4"
                >
                  <LightbulbIcon className="h-6 w-6 shrink-0 text-yellow-600" />
                  <div>
                    <h3 className="font-semibold text-yellow-900">
                      {t(`study_guides.study_tips.${tip}.title`)}
                    </h3>
                    <p className="text-sm text-yellow-800">
                      {t(`study_guides.study_tips.${tip}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-4">
            <h2 className="text-xl font-semibold text-gray-700">
              {t("study_guides.weekly_plan.title")}
            </h2>
            <div className="rounded-xl border border-gray-200 p-6">
              <p className="mb-4 text-sm text-gray-600">
                {t("study_guides.weekly_plan.intro")}
              </p>
              <div className="space-y-4">
                {weekDays.map((day) => (
                  <div key={day} className="flex items-start gap-3">
                    <CalendarIcon size={18} className="mt-0.5 text-blue-500" />
                    <div>
                      <h4 className="font-medium text-gray-800">
                        {t(`study_guides.weekly_plan.days.${day}.day`)}
                      </h4>
                      <ul className="text-sm text-gray-600">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <li key={i}>
                            •{" "}
                            {t(
                              `study_guides.weekly_plan.days.${day}.activities.${i}`,
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">
              {t("study_guides.complementary_resources.title")}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                <h3 className="mb-2 text-xl font-semibold">
                  {t("study_guides.complementary_resources.quiz.title")}
                </h3>
                <p className="mb-4 text-blue-100">
                  {t("study_guides.complementary_resources.quiz.description")}
                </p>
                <Link
                  href="/quiz"
                  className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50"
                >
                  {t("study_guides.complementary_resources.quiz.link_text")}
                </Link>
              </div>
              <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                <h3 className="mb-2 text-xl font-semibold">
                  {t("study_guides.complementary_resources.blog.title")}
                </h3>
                <p className="mb-4 text-blue-100">
                  {t("study_guides.complementary_resources.blog.description")}
                </p>
                <Link
                  href="/blog"
                  className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50"
                >
                  {t("study_guides.complementary_resources.blog.link_text")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title={t("study_guides.meta_title")}
        description={t("study_guides.meta_description")}
        url={`https://dicionarioangolano.com/study-guides`}
      />
    </div>
  );
}
