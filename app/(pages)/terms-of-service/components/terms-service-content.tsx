"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";

export function TermsOfServiceContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("terms_of_service.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          {t("terms_of_service.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("terms_of_service.last_update")}{" "}
          {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("terms_of_service.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.services.title")}
        </h2>
        <p>{t("terms_of_service.sections.services.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_service.sections.services.list.0")}</li>
          <li>{t("terms_of_service.sections.services.list.1")}</li>
          <li>{t("terms_of_service.sections.services.list.2")}</li>
          <li>{t("terms_of_service.sections.services.list.3")}</li>
          <li>{t("terms_of_service.sections.services.list.4")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.usage.title")}
        </h2>
        <p>{t("terms_of_service.sections.usage.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_service.sections.usage.list.0")}</li>
          <li>{t("terms_of_service.sections.usage.list.1")}</li>
          <li>{t("terms_of_service.sections.usage.list.2")}</li>
          <li>{t("terms_of_service.sections.usage.list.3")}</li>
          <li>{t("terms_of_service.sections.usage.list.4")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.content.title")}
        </h2>
        <p>{t("terms_of_service.sections.content.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_service.sections.content.list.0")}</li>
          <li>{t("terms_of_service.sections.content.list.1")}</li>
          <li>{t("terms_of_service.sections.content.list.2")}</li>
          <li>{t("terms_of_service.sections.content.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.ip.title")}
        </h2>
        <p>{t("terms_of_service.sections.ip.p1")}</p>
        <p>
          {t("terms_of_service.sections.ip.p2_prefix")}{" "}
          <Link
            href={ROUTES.content_policy}
            className="text-blue-600 hover:underline"
          >
            {t("terms_of_service.sections.ip.p2_link")}
          </Link>
          {t("terms_of_service.sections.ip.p2_suffix")}
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.liabilities.title")}
        </h2>
        <p>{t("terms_of_service.sections.liabilities.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_service.sections.liabilities.list.0")}</li>
          <li>{t("terms_of_service.sections.liabilities.list.1")}</li>
          <li>{t("terms_of_service.sections.liabilities.list.2")}</li>
          <li>{t("terms_of_service.sections.liabilities.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.changes.title")}
        </h2>
        <p>{t("terms_of_service.sections.changes.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("terms_of_service.sections.changes.list.0")}</li>
          <li>{t("terms_of_service.sections.changes.list.1")}</li>
          <li>{t("terms_of_service.sections.changes.list.2")}</li>
          <li>{t("terms_of_service.sections.changes.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.privacy.title")}
        </h2>
        <p>
          {t("terms_of_service.sections.privacy.text_prefix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-blue-600 hover:underline"
          >
            {t("terms_of_service.sections.privacy.privacy_link")}
          </Link>{" "}
          {t("terms_of_service.sections.privacy.text_middle")}{" "}
          <Link
            href={ROUTES.cookie_policy}
            className="text-blue-600 hover:underline"
          >
            {t("terms_of_service.sections.privacy.cookie_link")}
          </Link>
          {t("terms_of_service.sections.privacy.text_suffix")}
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("terms_of_service.sections.contact.title")}
        </h2>
        <p>
          {t("terms_of_service.sections.contact.text_prefix")}{" "}
          <Link href={ROUTES.contact} className="text-blue-600 hover:underline">
            {t("terms_of_service.sections.contact.contact_link")}
          </Link>
          {t("terms_of_service.sections.contact.text_suffix")}
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={`${t("terms_of_service.title")} - Dicionário angolano`}
        description="Conheça os termos de serviço do Dicionário angolano"
        url="https://dicionarioangolano.com/terms-of-service"
      />
    </div>
  );
}
