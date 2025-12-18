"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import { ContactForm } from "@/app/components/contact-form";

export function ContactContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("contact.title") }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">{t("contact.h1")}</h1>
        <p className="text-md">{t("contact.intro")}</p>
      </div>

      <ContactForm />

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("contact.other_forms.title")}
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-300 p-6">
            <h3 className="mb-2 font-semibold text-gray-700">
              {t("contact.other_forms.email.title")}
            </h3>
            <p className="text-sm text-gray-600">
              {t("contact.other_forms.email.text")}
            </p>
            <a
              href="mailto:contato@dicionarioangolano.com"
              className="text-blue-600 hover:underline"
            >
              contato@dicionarioangolano.com
            </a>
          </div>

          <div className="rounded-2xl border border-gray-300 p-6">
            <h3 className="mb-2 font-semibold text-gray-700">
              {t("contact.other_forms.social.title")}
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.instagram.com/freddy_danilo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/freddudo.danilo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">
          {t("contact.response_time.title")}
        </h2>
        <p>{t("contact.response_time.text")}</p>
      </div>

      <SchemaOrg
        type="website"
        title={t("contact.meta_title")}
        description={t("contact.meta_description")}
        url="https://dicionarioangolano.com/contact"
      />
    </div>
  );
}
