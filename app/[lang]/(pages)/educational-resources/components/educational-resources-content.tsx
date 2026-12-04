"use client";

import React from "react";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Link } from "@/shared/ui/link";

export function EducationalResourcesContent() {
  const { t } = useLanguage();

  const resources = [
    { id: "dictionary", link: "/words", featureCount: 4 },
    { id: "blog", link: "/blog", featureCount: 4 },
    { id: "audio", link: "/words", featureCount: 4 },
    { id: "study_guides", link: "/study-guides", featureCount: 4 },
    { id: "exercises", link: "/exercises", featureCount: 4 },
    { id: "teacher", link: "/teacher-resources", featureCount: 4 },
  ];

  const audienceGuides = [
    { id: "teachers", contentCount: 3 },
    { id: "students", contentCount: 4 },
    { id: "researchers", contentCount: 4 },
  ];

  const howToUse = {
    beginners: { count: 4 },
    advanced: { count: 3 },
  };

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("educational_resources.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("educational_resources.h1")}
        </h1>
        <p>{t("educational_resources.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("educational_resources.main_resources.title")}
        </h2>
        {resources.map((resource, index) => (
          <React.Fragment key={resource.id}>
            <h3 className={index === 0 ? "mb-3 text-xl font-semibold text-gray-800" : "mt-2 mb-3 text-xl font-semibold text-gray-800"}>
              {t(`educational_resources.main_resources.${resource.id}.title`)}
            </h3>
            <p>{t(`educational_resources.main_resources.${resource.id}.description`)}</p>
            <ul className="list-inside list-disc pl-4">
              {Array.from({ length: resource.featureCount }).map((_, idx) => (
                <li key={idx}>
                  {t(`educational_resources.main_resources.${resource.id}.features.${idx}`)}
                </li>
              ))}
            </ul>
            <p className="font-bold">
              <Link
                href={resource.link}
                className="hover:underline"
              >
                {t(`educational_resources.main_resources.${resource.id}.link_text`)} →
              </Link>
            </p>
          </React.Fragment>
        ))}
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("educational_resources.audience_guides.title")}
        </h2>
        {audienceGuides.map((guide, index) => (
          <React.Fragment key={guide.id}>
            <h3 className={index === 0 ? "mb-3 text-xl font-semibold text-gray-800" : "mt-2 mb-3 text-xl font-semibold text-gray-800"}>
              {t(`educational_resources.audience_guides.${guide.id}.title`)}
            </h3>
            <p>{t(`educational_resources.audience_guides.${guide.id}.description`)}</p>
            <ul className="list-inside list-disc pl-4">
              {Array.from({ length: guide.contentCount }).map((_, idx) => (
                <li key={idx}>
                  {t(`educational_resources.audience_guides.${guide.id}.content.${idx}`)}
                </li>
              ))}
            </ul>
          </React.Fragment>
        ))}
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("educational_resources.how_to_use.title")}
        </h2>
        <h3 className="mb-3 text-xl font-semibold text-gray-800">
          {t("educational_resources.how_to_use.beginners.title")}
        </h3>
        <ol className="list-inside list-decimal pl-4">
          {Array.from({ length: howToUse.beginners.count }).map((_, index) => (
            <li key={index}>
              {t(`educational_resources.how_to_use.beginners.steps.${index}`)}
            </li>
          ))}
        </ol>
        <h3 className="mt-2 mb-3 text-xl font-semibold text-gray-800">
          {t("educational_resources.how_to_use.advanced.title")}
        </h3>
        <ol className="list-inside list-decimal pl-4">
          {Array.from({ length: howToUse.advanced.count }).map((_, index) => (
            <li key={index}>
              {t(`educational_resources.how_to_use.advanced.steps.${index}`)}
            </li>
          ))}
        </ol>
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
