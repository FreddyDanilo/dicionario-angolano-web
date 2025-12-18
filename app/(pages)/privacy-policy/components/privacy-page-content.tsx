"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";

export function PrivacyPageContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("privacy.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          {t("privacy.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("privacy.last_update")} {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("privacy.intro.p1")}</p>
        <p>{t("privacy.intro.p2")}</p>
        <p>{t("privacy.intro.p3")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.collection.title")}
        </h2>
        <h3 className="text-md font-bold text-gray-700">
          {t("privacy.sections.collection.provided.title")}
        </h3>
        <p>{t("privacy.sections.collection.provided.text")}</p>
        <h3 className="text-md mt-2 font-bold text-gray-700">
          {t("privacy.sections.collection.automatic.title")}
        </h3>
        <p className="font-bold">
          {t("privacy.sections.collection.automatic.intro")}
        </p>
        <ul className="list-inside list-disc pl-4">
          <li>
            <span className="font-bold">
              {t("privacy.sections.collection.usage_bold")}
            </span>{" "}
            {t("privacy.sections.collection.automatic.list.usage")}
          </li>
          <li>
            <span className="font-bold">
              {t("privacy.sections.collection.device_bold")}
            </span>{" "}
            {t("privacy.sections.collection.automatic.list.device")}
          </li>
          <li>
            <span className="font-bold">
              {t("privacy.sections.collection.location_bold")}
            </span>{" "}
            {t("privacy.sections.collection.automatic.list.location")}
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.use.title")}
        </h2>
        <p className="font-bold">{t("privacy.sections.use.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("privacy.sections.use.list.0")}</li>
          <li>{t("privacy.sections.use.list.1")}</li>
          <li>{t("privacy.sections.use.list.2")}</li>
          <li>{t("privacy.sections.use.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.sharing.title")}
        </h2>
        <p className="font-bold">{t("privacy.sections.sharing.intro")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("privacy.sections.sharing.list.0")}</li>
          <li>{t("privacy.sections.sharing.list.1")}</li>
          <li>{t("privacy.sections.sharing.list.2")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.storage.title")}
        </h2>
        <p>{t("privacy.sections.storage.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.cookies.title")}
        </h2>
        <p>{t("privacy.sections.cookies.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.changes.title")}
        </h2>
        <p>{t("privacy.sections.changes.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("privacy.sections.contact.title")}
        </h2>
        <p className="font-bold">{t("privacy.sections.contact.intro")}</p>
        <p>
          <span className="font-bold">
            {t("privacy.sections.contact.email_label")}
          </span>{" "}
          <Link
            href="mailto:freddydanilo2001@gmail.com"
            className="hover:underline"
          >
            freddydanilo2001@gmail.com
          </Link>
        </p>

        <p>
          <span className="font-bold">{t("privacy.last_update")} </span>
          21 de dezembro de 2024
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={`${t("privacy.title")} - Dicionário angolano`}
        description="Política de privacidade do Dicionário angolano sobre coleta, uso e proteção de dados pessoais"
        url="https://dicionarioangolano.com/privacy-policy"
      />
    </div>
  );
}
