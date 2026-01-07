import { Metadata } from "next";
import { ApiPageContent } from "./components/api-page-content";

export const metadata: Metadata = {
  title: "API para Desenvolvedores | Dicionário de Português de Angola",
  description: "Acessa o banco de dados do dicionário angolano gratuitamente.",
  openGraph: {
    url: "https://dicionarioangolano.com/api",
    type: "website",
    title: "API para Desenvolvedores | Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: ["https://dicionarioangolano.com/banner-api.png"],
    description:
      "Acessa o banco de dados do dicionário angolano gratuitamente.",
  },
  keywords: ["api dicionário angolano"],
  alternates: { canonical: "https://dicionarioangolano.com/api" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function ApiPage() {
  return <ApiPageContent />;
}
