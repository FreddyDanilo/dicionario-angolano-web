"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { AdvancedSearchForm } from "./advanced-search-form";
import { SearchTips } from "./search-tips";
import { useLanguage } from "@/app/context/language-context";

export function SearchContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("search.breadcrumbs") }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">{t("search.h1")}</h1>
          <p className="text-md text-gray-600">{t("search.intro")}</p>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-4">
            <AdvancedSearchForm />
          </div>

          <div className="grid gap-4">
            <SearchTips />
          </div>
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
