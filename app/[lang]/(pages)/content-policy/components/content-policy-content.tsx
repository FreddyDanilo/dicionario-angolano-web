"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";

export function ContentPolicyContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: t("content_policy.title") }]} />

        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {t("content_policy.title")}
        </h1>

        <div className="grid gap-4 text-gray-700">
          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.commitment.title")}
            </h2>
            <p className="mb-4">{t("content_policy.commitment.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("content_policy.commitment.list.0")}</li>
              <li>{t("content_policy.commitment.list.1")}</li>
              <li>{t("content_policy.commitment.list.2")}</li>
              <li>{t("content_policy.commitment.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.guidelines.title")}
            </h2>
            <p className="mb-4">{t("content_policy.guidelines.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>
                  {t("content_policy.guidelines.list_items.educational.title")}
                </strong>{" "}
                {t("content_policy.guidelines.list_items.educational.text")}
              </li>
              <li>
                <strong>
                  {t("content_policy.guidelines.list_items.accuracy.title")}
                </strong>{" "}
                {t("content_policy.guidelines.list_items.accuracy.text")}
              </li>
              <li>
                <strong>
                  {t("content_policy.guidelines.list_items.respect.title")}
                </strong>{" "}
                {t("content_policy.guidelines.list_items.respect.text")}
              </li>
              <li>
                <strong>
                  {t("content_policy.guidelines.list_items.family.title")}
                </strong>{" "}
                {t("content_policy.guidelines.list_items.family.text")}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.moderation.title")}
            </h2>
            <p className="mb-4">{t("content_policy.moderation.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("content_policy.moderation.list.0")}</li>
              <li>{t("content_policy.moderation.list.1")}</li>
              <li>{t("content_policy.moderation.list.2")}</li>
              <li>{t("content_policy.moderation.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.prohibited.title")}
            </h2>
            <p className="mb-4">{t("content_policy.prohibited.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("content_policy.prohibited.list.0")}</li>
              <li>{t("content_policy.prohibited.list.1")}</li>
              <li>{t("content_policy.prohibited.list.2")}</li>
              <li>{t("content_policy.prohibited.list.3")}</li>
              <li>{t("content_policy.prohibited.list.4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.contributions.title")}
            </h2>
            <p className="mb-4">{t("content_policy.contributions.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("content_policy.contributions.list.0")}</li>
              <li>{t("content_policy.contributions.list.1")}</li>
              <li>{t("content_policy.contributions.list.2")}</li>
              <li>{t("content_policy.contributions.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.transparency.title")}
            </h2>
            <p className="mb-4">{t("content_policy.transparency.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>{t("content_policy.transparency.list.0")}</li>
              <li>{t("content_policy.transparency.list.1")}</li>
              <li>{t("content_policy.transparency.list.2")}</li>
              <li>{t("content_policy.transparency.list.3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.contact.title")}
            </h2>
            <p className="mb-4">{t("content_policy.contact.text")}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                {t("content_policy.contact.list_items.form.text_prefix")}{" "}
                <Link
                  href={ROUTES.contact}
                  className="text-[#821A21] hover:underline"
                >
                  {t("content_policy.contact.list_items.form.link_text")}
                </Link>
              </li>
              <li>{t("content_policy.contact.list_items.button")}</li>
              <li>{t("content_policy.contact.list_items.suggestions")}</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {t("content_policy.updates.title")}
            </h2>
            <p>{t("content_policy.updates.text")}</p>
          </section>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("content_policy.meta_title")}
        description={t("content_policy.meta_description")}
        url={`https://dicionarioangolano.com/content-policy`}
      />
    </div>
  );
}
