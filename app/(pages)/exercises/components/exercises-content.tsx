"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import {
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  PlayIcon,
  TrendingUpIcon,
} from "lucide-react";
import Link from "next/link";

export function ExercisesContent() {
  const { t } = useLanguage();

  const dailyExercises = [
    { id: "Monday", activitiesCount: 3 },
    { id: "Tuesday", activitiesCount: 3 },
    { id: "Wednesday", activitiesCount: 3 },
    { id: "Thursday", activitiesCount: 3 },
    { id: "Friday", activitiesCount: 3 },
    { id: "Saturday", activitiesCount: 2 },
    { id: "Sunday", activitiesCount: 2 },
  ];

  const progressLevels = ["beginner", "intermediate", "advanced"];

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            {
              label: t("educational_resources.title"),
              href: "/educational-resources",
            },
            { label: t("exercises.title") },
          ]}
        />

        <h1 className="text-2xl font-bold text-gray-700">
          {t("exercises.h1")}
        </h1>

        <p className="text-md text-gray-600">{t("exercises.intro")}</p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("exercises.daily_program.title")}
          </h2>

          <div className="grid gap-4">
            {dailyExercises.map((day, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">
                      {t(`exercises.daily_program.days.${day.id}`)}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {}
                      {}
                      {}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <ClockIcon className="h-4 w-4" />
                    30 min{" "}
                    {}
                  </div>
                </div>

                <div className="grid gap-2">
                  {}
                  {Array.from({ length: day.activitiesCount }).map((_, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">
                        {t(`exercises.daily_program.activities.${i}`)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("exercises.progression.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {progressLevels.map((level, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <TrendingUpIcon className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-700">
                    {t(`exercises.progression.levels.${level}`)}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2 font-medium text-gray-700">
                      {t("exercises.progression.labels.vocabulary")}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {}
                      {}
                    </p>
                  </div>

                  {}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("exercises.start_now.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/quiz"
              className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-3 flex items-center gap-3">
                <PlayIcon className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold text-gray-700">
                  {t("exercises.start_now.quiz.title")}
                </h3>
              </div>
              <p className="mb-3 text-sm text-gray-600">
                {t("exercises.start_now.quiz.description")}
              </p>
              <span className="text-sm font-medium text-blue-600">
                {t("exercises.start_now.quiz.action")} →
              </span>
            </Link>

            <Link
              href="/words"
              className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-3 flex items-center gap-3">
                <BookOpenIcon className="h-5 w-5 text-green-600" />
                <h3 className="font-semibold text-gray-700">
                  {t("exercises.start_now.explore.title")}
                </h3>
              </div>
              <p className="mb-3 text-sm text-gray-600">
                {t("exercises.start_now.explore.description")}
              </p>
              <span className="text-sm font-medium text-green-600">
                {t("exercises.start_now.explore.action")} →
              </span>
            </Link>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title={t("exercises.meta_title")}
        description={t("exercises.meta_description")}
        url={`https://dicionarioangolano.com/exercises`}
      />
    </div>
  );
}
