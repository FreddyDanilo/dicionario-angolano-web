"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import {
  BookOpenIcon,
  GraduationCapIcon,
  UsersIcon,
  FileTextIcon,
  HeadphonesIcon,
  PenToolIcon,
} from "lucide-react";

export function EducationalResourcesContent() {
  const { t } = useLanguage();

  const resources = [
    { id: "dictionary", icon: BookOpenIcon, link: "/words", featureCount: 4 },
    { id: "blog", icon: FileTextIcon, link: "/blog", featureCount: 4 },
    { id: "quiz", icon: HeadphonesIcon, link: "/quiz", featureCount: 4 },
    { id: "audio", icon: HeadphonesIcon, link: "/words", featureCount: 4 },
    {
      id: "study_guides",
      icon: FileTextIcon,
      link: "/study-guides",
      featureCount: 4,
    },
    { id: "exercises", icon: PenToolIcon, link: "/exercises", featureCount: 4 },
    {
      id: "teacher",
      icon: GraduationCapIcon,
      link: "/teacher-resources",
      featureCount: 4,
    },
  ];

  const audienceGuides = [
    { id: "teachers", icon: GraduationCapIcon, contentCount: 3 },
    { id: "students", icon: UsersIcon, contentCount: 4 },
    { id: "researchers", icon: BookOpenIcon, contentCount: 4 },
  ];

  const howToUse = {
    beginners: { count: 4 },
    advanced: { count: 3 },
  };

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: t("educational_resources.title") }]} />

        <h1 className="text-2xl font-bold text-gray-700">
          {t("educational_resources.h1")}
        </h1>

        <p className="text-md text-gray-600">
          {t("educational_resources.intro")}
        </p>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("educational_resources.main_resources.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-2xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start gap-3">
                  <div className="rounded-full bg-blue-100 p-3">
                    <resource.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-700">
                      {t(
                        `educational_resources.main_resources.${resource.id}.title`,
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {t(
                        `educational_resources.main_resources.${resource.id}.description`,
                      )}
                    </p>
                  </div>
                </div>

                <ul className="mb-4 space-y-1 text-sm text-gray-600">
                  {Array.from({ length: resource.featureCount }).map(
                    (_, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                        {t(
                          `educational_resources.main_resources.${resource.id}.features.${index}`,
                        )}
                      </li>
                    ),
                  )}
                </ul>

                <Link
                  href={resource.link}
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  {t(
                    `educational_resources.main_resources.${resource.id}.link_text`,
                  )}
                  <span className="ml-1">→</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("educational_resources.audience_guides.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {audienceGuides.map((guide) => (
              <div
                key={guide.id}
                className="rounded-2xl border border-gray-200 p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-full bg-green-100 p-3">
                    <guide.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700">
                      {t(
                        `educational_resources.audience_guides.${guide.id}.title`,
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {t(
                        `educational_resources.audience_guides.${guide.id}.description`,
                      )}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  {Array.from({ length: guide.contentCount }).map(
                    (_, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                        {t(
                          `educational_resources.audience_guides.${guide.id}.content.${index}`,
                        )}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold text-gray-700">
            {t("educational_resources.how_to_use.title")}
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-blue-900">
                {t("educational_resources.how_to_use.beginners.title")}
              </h3>
              <ol className="space-y-2 text-sm text-blue-800">
                {Array.from({ length: howToUse.beginners.count }).map(
                  (_, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="font-semibold">{index + 1}.</span>
                      {t(
                        `educational_resources.how_to_use.beginners.steps.${index}`,
                      )}
                    </li>
                  ),
                )}
              </ol>
            </div>

            <div className="rounded-2xl bg-green-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-green-900">
                {t("educational_resources.how_to_use.advanced.title")}
              </h3>
              <ol className="space-y-2 text-sm text-green-800">
                {Array.from({ length: howToUse.advanced.count }).map(
                  (_, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="font-semibold">{index + 1}.</span>
                      {t(
                        `educational_resources.how_to_use.advanced.steps.${index}`,
                      )}
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </section>
      </div>

      <SchemaOrg
        type="website"
        title={t("educational_resources.meta_title")}
        description={t("educational_resources.meta_description")}
        url={`https://dicionarioangolano.com/educational-resources`}
      />
    </div>
  );
}
