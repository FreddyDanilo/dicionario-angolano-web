import { Metadata } from "next";
import { CookiePolicyContent } from "./components/cookie-policy-content";

export const metadata: Metadata = {
  title: "Política de Cookies - Dicionário angolano",
  description:
    "Entenda como utilizamos cookies no Dicionário angolano para melhorar sua experiência de navegação e personalizar conteúdo.",
  openGraph: {
    url: `https://dicionarioangolano.com/cookie-policy`,
    type: "website",
    title: "Política de Cookies - Dicionário angolano",
    siteName: "Dicionário angolano",
    images: [`https://dicionarioangolano.com/banner.png`],
  },
  keywords: ["cookies", "política", "privacidade", "dicionário angolano"],
  alternates: { canonical: `https://dicionarioangolano.com/cookie-policy` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function CookiePolicyPage() {
  return <CookiePolicyContent />;
}
