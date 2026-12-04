"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";

export function DisclaimerPageContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("disclaimer.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("disclaimer.title")}
        </h1>
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("disclaimer.last_update")} 21 de dezembro de 2024
        </h2>

        <p className="text-md">{t("disclaimer.intro")}</p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.liability.title")}
          </span>
          : {t("disclaimer.sections.liability.text")}
        </p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.external_links.title")}
          </span>
          : {t("disclaimer.sections.external_links.text")}
        </p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.content_use.title")}
          </span>
          : {t("disclaimer.sections.content_use.text")}
        </p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.privacy.title")}
          </span>
          : {t("disclaimer.sections.privacy.text_prefix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            target="_blank"
            className="font-bold hover:underline"
          >
            {t("disclaimer.sections.privacy.link")}
          </Link>
          {t("disclaimer.sections.privacy.text_suffix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            target="_blank"
            className="font-bold hover:underline"
          >
            {t("disclaimer.sections.privacy.link")}
          </Link>
          .
        </p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.queries.title")}
          </span>
          : {t("disclaimer.sections.queries.text")}
        </p>

        <p>
          <span className="font-bold">
            {t("disclaimer.sections.changes.title")}
          </span>
          : {t("disclaimer.sections.changes.text")}
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={`${t("disclaimer.title")} - Dicionário Angolano`}
        description="Disclaimer e limitação de responsabilidade do Dicionário Angolano"
        url="https://dicionarioangolano.com/disclaimer"
      />
    </div>
  );
}
