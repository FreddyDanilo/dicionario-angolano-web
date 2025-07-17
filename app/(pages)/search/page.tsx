import { Metadata } from "next";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { AdvancedSearchForm } from "./components/advanced-search-form";
import { SearchTips } from "./components/search-tips";

export const metadata: Metadata = {
  title: "Busca Avançada - Dicionário angolano",
  description:
    "Use nossa busca avançada para encontrar palavras e expressões específicas no Dicionário angolano. Filtre por categoria, tipo de palavra e muito mais.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}search`,
    type: "website",
    title: "Busca Avançada - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "busca avançada",
    "pesquisa",
    "filtros",
    "dicionário angolano",
    "português de angola",
    "encontrar palavras",
    "expressões",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}search` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function AdvancedSearchPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Busca Avançada" }]} />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold text-gray-700">Busca Avançada</h1>
          <p className="text-md text-gray-600">
            Use filtros avançados para encontrar exatamente o que você procura
            no nosso dicionário
          </p>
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
        title="Busca Avançada - Dicionário angolano"
        description="Use nossa busca avançada para encontrar palavras e expressões específicas no Dicionário angolano"
        url={`${process.env.NEXT_PUBLIC_URL!}search`}
      />
    </div>
  );
}
