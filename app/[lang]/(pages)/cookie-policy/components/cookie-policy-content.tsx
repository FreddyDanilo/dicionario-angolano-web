"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";

export function CookiePolicyContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("cookie_policy.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("cookie_policy.title")}
        </h1>
        <p className="text-md text-gray-600">
          {t("cookie_policy.last_updated")}{" "}
          {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("cookie_policy.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.what_are_cookies.title")}
        </h2>
        <p>{t("cookie_policy.what_are_cookies.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.how_we_use.title")}
        </h2>
        <p>{t("cookie_policy.how_we_use.text")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("cookie_policy.how_we_use.list.0")}</li>
          <li>{t("cookie_policy.how_we_use.list.1")}</li>
          <li>{t("cookie_policy.how_we_use.list.2")}</li>
          <li>{t("cookie_policy.how_we_use.list.3")}</li>
          <li>{t("cookie_policy.how_we_use.list.4")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.types.title")}
        </h2>

        <div className="grid gap-4">
          <div className="rounded-xl border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              {t("cookie_policy.types.essential.title")}
            </h3>
            <p className="text-sm text-gray-600">
              {t("cookie_policy.types.essential.text")}
            </p>
          </div>

          <div className="rounded-xl border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              {t("cookie_policy.types.analytical.title")}
            </h3>
            <p className="text-sm text-gray-600">
              {t("cookie_policy.types.analytical.text")}
            </p>
          </div>

          <div className="rounded-xl border border-gray-300 p-4">
            <h3 className="mb-2 font-semibold text-gray-700">
              {t("cookie_policy.types.advertising.title")}
            </h3>
            <p className="text-sm text-gray-600">
              {t("cookie_policy.types.advertising.text")}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.manage.title")}
        </h2>
        <p>{t("cookie_policy.manage.text")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.third_party.title")}
        </h2>
        <p>{t("cookie_policy.third_party.text")}</p>
        <ul className="list-inside list-disc pl-4">
          <li>{t("cookie_policy.third_party.list.0")}</li>
          <li>{t("cookie_policy.third_party.list.1")}</li>
          <li>{t("cookie_policy.third_party.list.2")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("cookie_policy.choices.title")}
        </h2>
        <p>
          {t("cookie_policy.choices.text_prefix")}{" "}
          <Link
            href={ROUTES.privacy_policy}
            className="text-[#821A21] hover:underline"
          >
            {t("cookie_policy.choices.link_text")}
          </Link>
          .
        </p>
      </div>

      <SchemaOrg
        type="website"
        title={t("cookie_policy.meta_title")}
        description={t("cookie_policy.meta_description")}
        url="https://dicionarioangolano.com/cookie-policy"
      />
    </div>
  );
}
