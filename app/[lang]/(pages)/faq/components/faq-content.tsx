"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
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

  const categoriesKey = [
    ...new Set(faqStructure.map((item) => item.categoryKey)),
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("faq.title") }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">{t("faq.h1")}</h1>
          <p className="text-md text-gray-600">{t("faq.intro")}</p>
        </div>

        <div className="grid gap-4">
          {categoriesKey.map((catKey) => (
            <div key={catKey} className="grid gap-4">
              <h2 className="mb-6 border-b border-gray-200 pb-2 text-2xl font-bold text-gray-900">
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
