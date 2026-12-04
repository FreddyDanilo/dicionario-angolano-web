"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { useLanguage } from "@/app/context/language-context";
import { ROUTES } from "@/shared/constants/urls";
import { Link } from "@/shared/ui/link";
import { ContributionForm } from "./contribution-form";
import { ContributionGuidelines } from "./contribution-guidelines";
import { ContributionSteps } from "./contribution-steps";

/**
 * Shared card surface, matching the rest of the project
 * (see app/[lang]/(pages)/contact and faq).
 */
const CARD = "rounded-2xl border border-gray-300 p-6";

/** Section heading treatment used across the project's content pages. */
const SECTION_TITLE =
  "text-2xl font-bold text-gray-900";

/** Small dot used as a list marker instead of an icon. */
function Dot() {
  return (
    <span
      aria-hidden="true"
      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300"
    />
  );
}

/**
 * This page used to render 30 icons of its own; the project's reference
 * content pages (contact, privacy-policy) render NONE. The decorative icons in
 * the feature and method cards are gone, and the repeated tick icons in the
 * lists became plain markers. Only the form's loading spinner remains, and
 * that one is functional.
 */
export function ContributionContent() {
  const { t } = useLanguage();

  const features = [
    t("contribute.features.love.title"),
    t("contribute.features.community.title"),
    t("contribute.features.culture.title"),
  ];

  const featureTexts = [
    t("contribute.features.love.text"),
    t("contribute.features.community.text"),
    t("contribute.features.culture.text"),
  ];

  const methods = [
    {
      title: t("contribute.methods.new_words.title"),
      text: t("contribute.methods.new_words.text"),
    },
    {
      title: t("contribute.methods.corrections.title"),
      text: t("contribute.methods.corrections.text"),
    },
    {
      title: t("contribute.methods.examples.title"),
      text: t("contribute.methods.examples.text"),
    },
    {
      title: t("contribute.methods.audio.title"),
      text: t("contribute.methods.audio.text"),
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("contribute.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("contribute.h1")}
        </h1>
        <p className="text-md text-gray-600">{t("contribute.intro")}</p>
      </div>

      {/* Why contribute — three equal cards, one per reason. */}
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((title, index) => (
          <div key={title} className={`${CARD} text-center`}>
            <h2 className="mb-2 font-semibold text-gray-700">{title}</h2>
            <p className="text-sm text-gray-600">{featureTexts[index]}</p>
          </div>
        ))}
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4">
          <section className="grid gap-4">
            <h2 className={SECTION_TITLE}>{t("contribute.methods.title")}</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {methods.map((method) => (
                <div key={method.title} className={CARD}>
                  <h3 className="mb-2 font-semibold text-gray-700">
                    {method.title}
                  </h3>
                  <p className="text-sm text-gray-600">{method.text}</p>
                </div>
              ))}
            </div>
          </section>

          <ContributionSteps />

          <ContributionGuidelines />
        </div>

        <aside className="grid gap-4">
          {/*
            The form IS the card here. It used to be nested inside another
            rounded container, which produced a box inside a box.
          */}
          <div className="grid gap-2">
            <h2 className="font-bold text-gray-700">
              {t("contribute.sidebar.quick.title")}
            </h2>
            <p className="text-sm text-gray-600">
              {t("contribute.sidebar.quick.text")}
            </p>
          </div>

          <ContributionForm />

          <div className={CARD}>
            <h2 className="mb-3 font-bold text-gray-700">
              {t("contribute.sidebar.recognition.title")}
            </h2>
            <p className="mb-4 text-sm text-gray-600">
              {t("contribute.sidebar.recognition.text")}
            </p>
            <ul className="grid gap-2 text-sm text-gray-600">
              {[0, 1, 2, 3].map((index) => (
                <li key={index} className="flex items-start gap-2">
                  <Dot />
                  <span>
                    {t(`contribute.sidebar.recognition.items.${index}`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={CARD}>
            <h2 className="mb-3 font-bold text-gray-700">
              {t("contribute.sidebar.help.title")}
            </h2>
            <p className="mb-4 text-sm text-gray-600">
              {t("contribute.sidebar.help.text")}
            </p>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center rounded-xl bg-[#821A21] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#CF2C37]"
            >
              {t("contribute.sidebar.help.button")}
            </Link>
          </div>
        </aside>
      </div>

      <SchemaOrg
        type="website"
        title={t("contribute.meta_title")}
        description={t("contribute.meta_description")}
        url={"https://dicionarioangolano.com/contribute"}
      />
    </div>
  );
}
