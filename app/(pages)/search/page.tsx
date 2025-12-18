import { Metadata } from "next";
import { SearchContent } from "./components/search-content";

export const metadata: Metadata = {
  title: "Busca Avançada - Dicionário angolano",
  description:
    "Use nossa busca avançada para encontrar palavras e expressões específicas no Dicionário angolano. Filtre por categoria, tipo de palavra e muito mais.",
  openGraph: {
    url: `https://dicionarioangolano.com/search`,
    type: "website",
    title: "Busca Avançada - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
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
  alternates: { canonical: `https://dicionarioangolano.com/search` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function AdvancedSearchPage() {
  return <SearchContent />;
}
