"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";

export function DisclaimerPageContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("disclaimer.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          {t("disclaimer.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("disclaimer.last_update")} {new Date().toLocaleDateString("pt-AO")}
        </p>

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
