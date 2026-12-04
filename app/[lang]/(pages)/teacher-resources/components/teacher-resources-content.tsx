"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import {
  CheckCircleIcon,
  ClipboardListIcon,
  ClockIcon,
  FileTextIcon,
  StarIcon,
  TrendingUpIcon,
} from "lucide-react";

export function TeacherResourcesContent() {
  const { t } = useLanguage();

  const lessonPlans = [
    {
      id: "beginner",
      objectivesCount: 3,
      activitiesCount: 4,
      materialsCount: 4,
    },
    {
      id: "intermediate",
      objectivesCount: 3,
      activitiesCount: 4,
      materialsCount: 4,
    },
    {
      id: "advanced",
      objectivesCount: 3,
      activitiesCount: 4,
      materialsCount: 4,
    },
  ];

  const activities = [
    { id: "bingo", materialsCount: 3, instructionsCount: 4 },
    { id: "theater", materialsCount: 3, instructionsCount: 4 },
    { id: "dictionary", materialsCount: 4, instructionsCount: 4 },
  ];

  const assessmentTools = [
    { id: "diagnostic", toolsCount: 3 },
    { id: "formative", toolsCount: 3 },
    { id: "summative", toolsCount: 3 },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs
          items={[
            {
              label: t("educational_resources.title"),
              href: "/educational-resources",
            },
            { label: t("teacher_resources.title") },
          ]}
        />

        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("teacher_resources.h1")}
        </h1>

        <p className="text-md text-gray-600">{t("teacher_resources.intro")}</p>

        <section className="grid gap-4">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            {t("teacher_resources.lesson_plans.title")}
          </h2>

          <div className="grid gap-4">
            {lessonPlans.map((plan) => (
              <div
                key={plan.id}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-3 text-xl font-semibold text-gray-800">
                      {t(`teacher_resources.lesson_plans.${plan.id}.title`)}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <TrendingUpIcon className="h-4 w-4" />
                        {t(`teacher_resources.lesson_plans.${plan.id}.level`)}
                      </span>
                      <span className="flex items-center gap-1">
                        <ClockIcon className="h-4 w-4" />
                        {t(
                          `teacher_resources.lesson_plans.${plan.id}.duration`,
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        {t(
                          "teacher_resources.lesson_plans.beginner.labels.objectives",
                        )}
                      </h4>
                      <ul className="space-y-1">
                        {Array.from({ length: plan.objectivesCount }).map(
                          (_, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                              <span className="text-sm text-gray-600">
                                {t(
                                  `teacher_resources.lesson_plans.${plan.id}.objectives.${i}`,
                                )}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        {t(
                          "teacher_resources.lesson_plans.beginner.labels.activities",
                        )}
                      </h4>
                      <ul className="space-y-1">
                        {Array.from({ length: plan.activitiesCount }).map(
                          (_, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <StarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#821A21]" />
                              <span className="text-sm text-gray-600">
                                {t(
                                  `teacher_resources.lesson_plans.${plan.id}.activities.${i}`,
                                )}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        {t(
                          "teacher_resources.lesson_plans.beginner.labels.materials",
                        )}
                      </h4>
                      <ul className="space-y-1">
                        {Array.from({ length: plan.materialsCount }).map(
                          (_, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <FileTextIcon className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" />
                              <span className="text-sm text-gray-600">
                                {t(
                                  `teacher_resources.lesson_plans.${plan.id}.materials.${i}`,
                                )}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-gray-700">
                        {t(
                          `teacher_resources.lesson_plans.${plan.id}.assessment.title`,
                        )}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {t(
                          `teacher_resources.lesson_plans.${plan.id}.assessment.text`,
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            {t("teacher_resources.activities.title")}
          </h2>

          <div className="grid gap-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-3 text-xl font-semibold text-gray-800">
                      {t(`teacher_resources.activities.${activity.id}.name`)}
                    </h3>
                    <p className="mb-3 text-gray-600">
                      {t(
                        `teacher_resources.activities.${activity.id}.description`,
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>
                        {t(`teacher_resources.activities.${activity.id}.level`)}
                      </span>
                      <span>
                        {t(
                          `teacher_resources.activities.${activity.id}.duration`,
                        )}
                      </span>
                      <span>
                        {t(
                          `teacher_resources.activities.${activity.id}.participants`,
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="mb-2 font-semibold text-gray-700">
                      {t("teacher_resources.activities.bingo.labels.materials")}
                    </h4>
                    <ul className="space-y-1">
                      {Array.from({ length: activity.materialsCount }).map(
                        (_, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ClipboardListIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#821A21]" />
                            <span className="text-sm text-gray-600">
                              {t(
                                `teacher_resources.activities.${activity.id}.materials.${i}`,
                              )}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 font-semibold text-gray-700">
                      {t(
                        "teacher_resources.activities.bingo.labels.instructions",
                      )}
                    </h4>
                    <ol className="space-y-1">
                      {Array.from({ length: activity.instructionsCount }).map(
                        (_, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-0.5 text-xs font-medium text-gray-500">
                              {i + 1}.
                            </span>
                            <span className="text-sm text-gray-600">
                              {t(
                                `teacher_resources.activities.${activity.id}.instructions.${i}`,
                              )}
                            </span>
                          </li>
                        ),
                      )}
                    </ol>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            {t("teacher_resources.assessment_tools.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {assessmentTools.map((tool) => (
              <div
                key={tool.id}
                className="rounded-xl border border-gray-200 p-6"
              >
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  {t(`teacher_resources.assessment_tools.${tool.id}.type`)}
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {t(
                    `teacher_resources.assessment_tools.${tool.id}.description`,
                  )}
                </p>

                <div className="space-y-3">
                  <div>
                    <h4 className="mb-1 font-medium text-gray-700">
                      {t(
                        "teacher_resources.assessment_tools.diagnostic.labels.tools",
                      )}
                    </h4>
                    <ul className="space-y-1">
                      {Array.from({ length: tool.toolsCount }).map((_, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          •{" "}
                          {t(
                            `teacher_resources.assessment_tools.${tool.id}.tools.${i}`,
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-1 font-medium text-gray-700">
                      {t(
                        "teacher_resources.assessment_tools.diagnostic.labels.timing",
                      )}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t(
                        `teacher_resources.assessment_tools.${tool.id}.timing`,
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SchemaOrg
        type="article"
        title={t("teacher_resources.meta_title")}
        description={t("teacher_resources.meta_description")}
        url={`https://dicionarioangolano.com/teacher-resources`}
      />
    </div>
  );
}
