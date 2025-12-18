import { Metadata } from "next";
import { LanguageHistoryContent } from "./components/language-history-content";

export const metadata: Metadata = {
  title: "História da Língua Portuguesa em Angola - Dicionário Angolano",
  description:
    "Conheça a rica história da evolução da língua portuguesa em Angola e sua influência cultural única. Descubra como a língua portuguesa se desenvolveu no contexto angolano.",
  openGraph: {
    url: `https://dicionarioangolano.com/language-history`,
    type: "website",
    title: "História da Língua - Dicionário Angolano",
    siteName: "Dicionário Angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: [
    "história língua portuguesa",
    "português angola",
    "kimbundu",
    "umbundu",
    "evolução linguística",
  ],
  alternates: { canonical: `https://dicionarioangolano.com/language-history` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function LanguageHistoryPage() {
  return <LanguageHistoryContent />;
}
