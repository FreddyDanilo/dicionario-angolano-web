"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";

export function PotentialPolicyViolationsContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs
        items={[{ label: t("potential_policy_violations.title") }]}
      />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("potential_policy_violations.title")}
        </h1>
        <p className="text-sm text-gray-600">
          {t("potential_policy_violations.last_updated")}{" "}
          {new Date().toLocaleDateString("pt-AO")}
        </p>
        <p>{t("potential_policy_violations.intro")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("potential_policy_violations.what_are.title")}
        </h2>
        <p>{t("potential_policy_violations.what_are.text")}</p>
        <ul className="ml-6 list-disc">
          <li>{t("potential_policy_violations.what_are.list.0")}</li>
          <li>{t("potential_policy_violations.what_are.list.1")}</li>
          <li>{t("potential_policy_violations.what_are.list.2")}</li>
          <li>{t("potential_policy_violations.what_are.list.3")}</li>
          <li>{t("potential_policy_violations.what_are.list.4")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("potential_policy_violations.how_to_report.title")}
        </h2>
        <p>
          {t("potential_policy_violations.how_to_report.text_prefix")}{" "}
          <Link href={ROUTES.contact} className="text-[#821A21] hover:underline">
            {t("potential_policy_violations.how_to_report.link_text")}
          </Link>
          {t("potential_policy_violations.how_to_report.text_suffix")}
        </p>
        <ul className="ml-6 list-disc">
          <li>{t("potential_policy_violations.how_to_report.list.0")}</li>
          <li>{t("potential_policy_violations.how_to_report.list.1")}</li>
          <li>{t("potential_policy_violations.how_to_report.list.2")}</li>
          <li>{t("potential_policy_violations.how_to_report.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("potential_policy_violations.review_process.title")}
        </h2>
        <p>{t("potential_policy_violations.review_process.text")}</p>
        <ul className="ml-6 list-disc">
          <li>{t("potential_policy_violations.review_process.list.0")}</li>
          <li>{t("potential_policy_violations.review_process.list.1")}</li>
          <li>{t("potential_policy_violations.review_process.list.2")}</li>
          <li>{t("potential_policy_violations.review_process.list.3")}</li>
        </ul>
        <p>{t("potential_policy_violations.review_process.measures_text")}</p>
        <ul className="ml-6 list-disc">
          <li>
            {t("potential_policy_violations.review_process.measures_list.0")}
          </li>
          <li>
            {t("potential_policy_violations.review_process.measures_list.1")}
          </li>
          <li>
            {t("potential_policy_violations.review_process.measures_list.2")}
          </li>
          <li>
            {t("potential_policy_violations.review_process.measures_list.3")}
          </li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("potential_policy_violations.appeal_process.title")}
        </h2>
        <p>
          {t("potential_policy_violations.appeal_process.text_prefix")}{" "}
          <Link href={ROUTES.contact} className="text-[#821A21] hover:underline">
            {t("potential_policy_violations.appeal_process.link_text")}
          </Link>
          {t("potential_policy_violations.appeal_process.text_suffix")}
        </p>
        <ul className="ml-6 list-disc">
          <li>{t("potential_policy_violations.appeal_process.list.0")}</li>
          <li>{t("potential_policy_violations.appeal_process.list.1")}</li>
          <li>{t("potential_policy_violations.appeal_process.list.2")}</li>
          <li>{t("potential_policy_violations.appeal_process.list.3")}</li>
        </ul>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {t("potential_policy_violations.related_policies.title")}
        </h2>
        <p>{t("potential_policy_violations.related_policies.text")}</p>
        <ul className="ml-6 list-disc">
          <li>
            <Link
              href={ROUTES.content_policy}
              className="text-[#821A21] hover:underline"
            >
              {t("potential_policy_violations.related_policies.links.content")}
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.terms_of_use}
              className="text-[#821A21] hover:underline"
            >
              {t("potential_policy_violations.related_policies.links.terms")}
            </Link>
          </li>
          <li>
            <Link
              href={ROUTES.editorial_guidelines}
              className="text-[#821A21] hover:underline"
            >
              {t(
                "potential_policy_violations.related_policies.links.editorial",
              )}
            </Link>
          </li>
        </ul>
      </div>

      <SchemaOrg
        type="article"
        title={t("potential_policy_violations.meta_title")}
        description={t("potential_policy_violations.meta_description")}
        url="https://dicionarioangolano.com/potential-policy-violations"
      />
    </div>
  );
}
