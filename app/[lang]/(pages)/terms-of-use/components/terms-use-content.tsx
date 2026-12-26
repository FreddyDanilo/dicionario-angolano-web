"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { LEGAL_CONTENT } from "@/shared/legal/content";
import { LEGAL_LAST_UPDATED } from "@/shared/legal/constants";
import { LegalDocument } from "@/shared/legal/legal-document";

export function TermsOfUseContent() {
  const { language } = useLanguage();
  const document = LEGAL_CONTENT[language].terms;
  const updatedLabel = language === "pt" ? "Última atualização" : "Last updated";

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-6 p-4">
      <Breadcrumbs items={[{ label: document.title }]} />

      <header className="grid gap-2">
        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          {document.title}
        </h1>
        <p className="text-sm text-gray-600">
          {updatedLabel}: {LEGAL_LAST_UPDATED}
        </p>
      </header>

      <LegalDocument blocks={document.blocks} locale={language} />

      <SchemaOrg
        type="website"
        title={`${document.title} - Dicionário angolano`}
        description="Termos de uso do Dicionário angolano: licença, conteúdo, anúncios, responsabilidade e lei aplicável."
        url="https://dicionarioangolano.com/terms-of-use"
      />
    </div>
  );
}
