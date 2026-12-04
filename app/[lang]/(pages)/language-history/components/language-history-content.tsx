"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { useLanguage } from "@/app/context/language-context";

/**
 * Section heading, matching the project's content pages (faq, privacy-policy).
 * The previous version used `mb-4 … text-xl font-bold text-gray-800`.
 */
const SECTION_TITLE =
  "text-2xl font-bold text-gray-900";

/** Sub-heading inside a section, matching privacy-policy. */
const SUB_TITLE = "mb-3 text-xl font-semibold text-gray-800";

/** Discrete item surface - the project's standard card. */
const CARD = "rounded-2xl border border-gray-300 p-6";

/** Small dot used as a list marker. */
function Dot() {
  return (
    <span
      aria-hidden="true"
      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"
    />
  );
}

export function LanguageHistoryContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("language_history.breadcrumbs") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("language_history.h1")}
        </h1>
        <p className="text-md text-gray-600">{t("language_history.intro")}</p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4">
          <section className="grid gap-4">
            <h2 className={SECTION_TITLE}>
              {t("language_history.origins.title")}
            </h2>

            <p className="text-gray-600">{t("language_history.origins.p1")}</p>
            <p className="text-gray-600">{t("language_history.origins.p2")}</p>

            {/*
              A single highlighted callout. It used to be a white card nested
              inside a grey card, which is the box-inside-a-box pattern that
              made this page look unlike the rest of the project.
            */}
            <div className="rounded-2xl bg-gray-50 p-6">
              <h3 className={SUB_TITLE}>
                {t("language_history.origins.did_you_know.title")}
              </h3>
              <p className="text-gray-600">
                {t("language_history.origins.did_you_know.text")}
              </p>
            </div>
          </section>

          <section className="grid gap-4">
            <h2 className={SECTION_TITLE}>
              {t("language_history.evolution.title")}
            </h2>

            <p className="text-gray-600">
              {t("language_history.evolution.p1")}
            </p>

            {/*
              <ol>, not <ul>: these are chronological stages.
              The previous markup was a <ul> with <div> children, which is
              invalid HTML - a list may only contain list items.
            */}
            <ol className="grid gap-4 md:grid-cols-2">
              {[0, 1].map((index) => (
                <li key={index} className={CARD}>
                  <h3 className={SUB_TITLE}>
                    {t(`language_history.evolution.stages.${index}.title`)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {t(`language_history.evolution.stages.${index}.text`)}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-4">
            <h2 className={SECTION_TITLE}>
              {t("language_history.influences.title")}
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className={SUB_TITLE}>
                  {t("language_history.influences.bantu.title")}
                </h3>
                <ul className="grid gap-2 text-gray-600">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Dot />
                      <span>
                        {t(`language_history.influences.bantu.items.${index}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={SUB_TITLE}>
                  {t("language_history.influences.portuguese.title")}
                </h3>
                <ul className="grid gap-2 text-gray-600">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Dot />
                      <span>
                        {t(
                          `language_history.influences.portuguese.items.${index}`,
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="grid gap-4 lg:sticky lg:top-24">
          <div className={CARD}>
            <h2 className="mb-3 font-bold text-gray-700">
              {t("language_history.influences.curiosities.title")}
            </h2>
            <ul className="grid gap-3 text-sm text-gray-600">
              <li>{t("language_history.influences.curiosities.items.0")}</li>
              <li>{t("language_history.influences.curiosities.items.1")}</li>
            </ul>
          </div>

          <div className={CARD}>
            <h2 className="mb-3 font-bold text-gray-700">
              {t("language_history.influences.cultural_contributions.title")}
            </h2>
            <ul className="grid gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-gray-600"
                >
                  <Dot />
                  <span>
                    {t(
                      `language_history.influences.cultural_contributions.items.${index}`,
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/*
        `type="website"`, matching every other static content page (faq,
        contact, privacy-policy). The page previously declared
        `type="article"`, which makes SchemaOrg emit a `NewsArticle` - and this
        is a history page, not news, with no publication date to support it.
      */}
      <SchemaOrg
        type="website"
        title={t("language_history.meta_title")}
        description={t("language_history.meta_description")}
        url="https://dicionarioangolano.com/language-history"
      />
    </div>
  );
}
