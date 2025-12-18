"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";

export function TransparencyPageContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("transparency.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          {t("transparency.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("transparency.last_update")}{" "}
          {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("transparency.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.mission.title")}
        </h2>
        <p>{t("transparency.sections.mission.p1")}</p>
        <p>{t("transparency.sections.mission.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.privacy.title")}
        </h2>
        <p>
          {t("transparency.sections.privacy.text_prefix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="font-bold hover:underline"
          >
            {t("transparency.sections.privacy.link")}
          </Link>
          {t("transparency.sections.privacy.text_suffix")}
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.operations.title")}
        </h2>
        <p>{t("transparency.sections.operations.p1")}</p>
        <p>{t("transparency.sections.operations.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.revenue.title")}
        </h2>
        <p>{t("transparency.sections.revenue.p1")}</p>
        <p>{t("transparency.sections.revenue.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.feedback.title")}
        </h2>
        <p>{t("transparency.sections.feedback.p1")}</p>
        <p>{t("transparency.sections.feedback.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.social.title")}
        </h2>
        <p>{t("transparency.sections.social.p1")}</p>
        <p>{t("transparency.sections.social.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("transparency.sections.contact.title")}
        </h2>
        <p className="font-bold">{t("transparency.sections.contact.intro")}</p>
        <p>
          <span className="font-bold">
            {t("transparency.sections.contact.email_label")}
          </span>{" "}
          <Link
            href="mailto:freddydanilo2001@gmail.com"
            className="hover:underline"
          >
            freddydanilo2001@gmail.com
          </Link>
        </p>

        <p>
          <span className="font-bold">{t("transparency.last_update")} </span>
          21 de dezembro de 2024
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={`${t("transparency.title")} - Dicionário angolano`}
        description="Informações sobre transparência, operações e práticas do Dicionário angolano"
        url="https://dicionarioangolano.com/transparency"
      />
    </div>
  );
}
