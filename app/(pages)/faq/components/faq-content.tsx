"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/app/components/schema-org";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { ChevronDownIcon } from "lucide-react";

const faqStructure = [
  { id: "q1", categoryKey: "about" },
  { id: "q2", categoryKey: "about" },
  { id: "q3", categoryKey: "about" },
  { id: "q4", categoryKey: "how_to_use" },
  { id: "q5", categoryKey: "how_to_use" },
  { id: "q6", categoryKey: "how_to_use" },
  { id: "q7", categoryKey: "how_to_use" },
  { id: "q8", categoryKey: "contributions" },
  { id: "q9", categoryKey: "contributions" },
  { id: "q10", categoryKey: "content" },
  { id: "q11", categoryKey: "content" },
  { id: "q12", categoryKey: "technical" },
  { id: "q13", categoryKey: "technical" },
];

export function FAQContent() {
  const { t } = useLanguage();

  // Get unique categories
  const categoriesKey = [
    ...new Set(faqStructure.map((item) => item.categoryKey)),
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("faq.title") }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">{t("faq.h1")}</h1>
          <p className="text-md text-gray-600">{t("faq.intro")}</p>
        </div>

        <div className="grid gap-4">
          {categoriesKey.map((catKey) => (
            <div key={catKey} className="grid gap-4">
              <h2 className="border-b border-gray-200 pb-2 text-lg font-semibold text-gray-700">
                {t(`faq.categories.${catKey}`)}
              </h2>

              <div className="grid gap-3">
                {faqStructure
                  .filter((item) => item.categoryKey === catKey)
                  .map((item) => (
                    <details
                      key={item.id}
                      className="group rounded-xl border border-gray-200"
                    >
                      <summary className="flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50">
                        <span className="font-medium text-gray-700">
                          {t(`faq.questions.${item.id}.question`)}
                        </span>
                        <ChevronDownIcon
                          size={20}
                          className="text-gray-500 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="px-4 pb-4 text-gray-600">
                        <p>{t(`faq.questions.${item.id}.answer`)}</p>
                      </div>
                    </details>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-2 text-lg font-semibold text-blue-900">
            {t("contact.other_forms.title")}?
          </h3>
          <p className="mb-4 text-blue-800">
            Se você não encontrou a resposta que procurava, não hesite em entrar
            em contato conosco.
          </p>
          <Link
            href={ROUTES.contact}
            className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {t("contact.h1")}
          </Link>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("faq.meta_title")}
        description={t("faq.meta_description")}
        url="https://dicionarioangolano.com/faq"
      />
    </div>
  );
}
