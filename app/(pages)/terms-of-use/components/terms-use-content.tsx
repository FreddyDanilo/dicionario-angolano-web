"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";

export function TermsOfUseContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("terms_of_use.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          {t("terms_of_use.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("terms_of_use.last_update")}{" "}
          {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("terms_of_use.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.use.title")}
        </h2>
        <p>{t("terms_of_use.sections.use.p1")}</p>
        <p className="font-bold">{t("terms_of_use.sections.use.p2")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_use.sections.use.list.0")}</li>
          <li>{t("terms_of_use.sections.use.list.1")}</li>
          <li>{t("terms_of_use.sections.use.list.2")}</li>
          <li>{t("terms_of_use.sections.use.list.3")}</li>
          <li>{t("terms_of_use.sections.use.list.4")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.ip.title")}
        </h2>
        <p>{t("terms_of_use.sections.ip.p1")}</p>
        <p>{t("terms_of_use.sections.ip.p2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.liability.title")}
        </h2>
        <p>{t("terms_of_use.sections.liability.p1")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_use.sections.liability.list.0")}</li>
          <li>{t("terms_of_use.sections.liability.list.1")}</li>
          <li>{t("terms_of_use.sections.liability.list.2")}</li>
          <li>{t("terms_of_use.sections.liability.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.privacy.title")}
        </h2>
        <p>
          {t("terms_of_use.sections.privacy.text_prefix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-600 hover:underline"
          >
            {t("terms_of_use.sections.privacy.link")}
          </Link>{" "}
          {t("terms_of_use.sections.privacy.text_suffix")}
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.modifications.title")}
        </h2>
        <p>{t("terms_of_use.sections.modifications.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_use.sections.contact.title")}
        </h2>
        <p>
          {t("terms_of_use.sections.contact.text_prefix")}{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            {t("terms_of_use.sections.contact.link")}
          </Link>
          {t("terms_of_use.sections.contact.text_suffix")}
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={`${t("terms_of_use.title")} - Dicionário angolano`}
        description="Conheça os termos de uso do Dicionário angolano"
        url="https://dicionarioangolano.com/terms-of-use"
      />
    </div>
  );
}
