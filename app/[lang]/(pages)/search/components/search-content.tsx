"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { AdvancedSearchForm } from "./advanced-search-form";
import { SearchTips } from "./search-tips";
import { useLanguage } from "@/app/context/language-context";

export function SearchContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("search.breadcrumbs") }]} />

      <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="order-last grid gap-6 lg:order-first">
          <div className="grid gap-2">
            <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
              {t("search.h1")}
            </h1>
            <p className="text-md text-gray-600">{t("search.intro")}</p>
          </div>

          <AdvancedSearchForm />
        </div>

        <div className="order-first grid gap-4 lg:order-last">
          <SearchTips />
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("search.meta_title")}
        description={t("search.meta_description")}
        url={`https://dicionarioangolano.com/search`}
      />
    </div>
  );
}
