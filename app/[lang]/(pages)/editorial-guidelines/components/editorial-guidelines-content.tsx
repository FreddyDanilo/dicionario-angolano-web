"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";

export function EditorialGuidelinesContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: t("editorial_guidelines.title") }]} />

        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("editorial_guidelines.title")}
        </h1>

        <div className="text-md grid gap-4 text-gray-700">
          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.mission.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.mission.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.mission.list.0")}</li>
              <li>{t("editorial_guidelines.mission.list.1")}</li>
              <li>{t("editorial_guidelines.mission.list.2")}</li>
              <li>{t("editorial_guidelines.mission.list.3")}</li>
              <li>{t("editorial_guidelines.mission.list.4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.process.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.process.intro")}</p>
            <div className="space-y-4">
              <div className="border-l-4 border-[#821A21] pl-4">
                <h3 className="font-semibold">
                  {t("editorial_guidelines.process.stages.research.title")}
                </h3>
                <p className="text-sm">
                  {t("editorial_guidelines.process.stages.research.text")}
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold">
                  {t("editorial_guidelines.process.stages.verification.title")}
                </h3>
                <p className="text-sm">
                  {t("editorial_guidelines.process.stages.verification.text")}
                </p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold">
                  {t("editorial_guidelines.process.stages.definition.title")}
                </h3>
                <p className="text-sm">
                  {t("editorial_guidelines.process.stages.definition.text")}
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-semibold">
                  {t("editorial_guidelines.process.stages.examples.title")}
                </h3>
                <p className="text-sm">
                  {t("editorial_guidelines.process.stages.examples.text")}
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold">
                  {t("editorial_guidelines.process.stages.review.title")}
                </h3>
                <p className="text-sm">
                  {t("editorial_guidelines.process.stages.review.text")}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.quality.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.quality.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>
                  {t("editorial_guidelines.quality.list_items.accuracy.title")}
                </strong>{" "}
                {t("editorial_guidelines.quality.list_items.accuracy.text")}
              </li>
              <li>
                <strong>
                  {t("editorial_guidelines.quality.list_items.context.title")}
                </strong>{" "}
                {t("editorial_guidelines.quality.list_items.context.text")}
              </li>
              <li>
                <strong>
                  {t("editorial_guidelines.quality.list_items.clarity.title")}
                </strong>{" "}
                {t("editorial_guidelines.quality.list_items.clarity.text")}
              </li>
              <li>
                <strong>
                  {t("editorial_guidelines.quality.list_items.updates.title")}
                </strong>{" "}
                {t("editorial_guidelines.quality.list_items.updates.text")}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.sources.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.sources.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.sources.list.0")}</li>
              <li>{t("editorial_guidelines.sources.list.1")}</li>
              <li>{t("editorial_guidelines.sources.list.2")}</li>
              <li>{t("editorial_guidelines.sources.list.3")}</li>
              <li>{t("editorial_guidelines.sources.list.4")}</li>
              <li>{t("editorial_guidelines.sources.list.5")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.team.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.team.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.team.list.0")}</li>
              <li>{t("editorial_guidelines.team.list.1")}</li>
              <li>{t("editorial_guidelines.team.list.2")}</li>
              <li>{t("editorial_guidelines.team.list.3")}</li>
              <li>{t("editorial_guidelines.team.list.4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.inclusion.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.inclusion.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.inclusion.list.0")}</li>
              <li>{t("editorial_guidelines.inclusion.list.1")}</li>
              <li>{t("editorial_guidelines.inclusion.list.2")}</li>
              <li>{t("editorial_guidelines.inclusion.list.3")}</li>
              <li>{t("editorial_guidelines.inclusion.list.4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.review_cycle.title")}
            </h2>
            <p className="mb-4">
              {t("editorial_guidelines.review_cycle.intro")}
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.review_cycle.list.0")}</li>
              <li>{t("editorial_guidelines.review_cycle.list.1")}</li>
              <li>{t("editorial_guidelines.review_cycle.list.2")}</li>
              <li>{t("editorial_guidelines.review_cycle.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.innovation.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.innovation.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.innovation.list.0")}</li>
              <li>{t("editorial_guidelines.innovation.list.1")}</li>
              <li>{t("editorial_guidelines.innovation.list.2")}</li>
              <li>{t("editorial_guidelines.innovation.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.community.title")}
            </h2>
            <p className="mb-4">{t("editorial_guidelines.community.intro")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("editorial_guidelines.community.list.0")}</li>
              <li>{t("editorial_guidelines.community.list.1")}</li>
              <li>{t("editorial_guidelines.community.list.2")}</li>
              <li>{t("editorial_guidelines.community.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("editorial_guidelines.future.title")}
            </h2>
            <p>{t("editorial_guidelines.future.text")}</p>
          </section>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("editorial_guidelines.meta_title")}
        description={t("editorial_guidelines.meta_description")}
        url={`https://dicionarioangolano.com/editorial-guidelines`}
      />
    </div>
  );
}
