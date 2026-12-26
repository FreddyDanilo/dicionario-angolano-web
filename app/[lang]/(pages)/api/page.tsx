import { Metadata } from "next";
import { ApiPageContent } from "./components/api-page-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "API para Programadores" : "API",
    description: isPt
      ? "Aceda gratuitamente à base de dados do Dicionário Angolano."
      : "Access the Angolan Dictionary API to integrate our words and meanings into your application.",
    url: "https://dicionarioangolano.com/api",
    noindex: true,
  }),
  keywords: ["api dicionário angolano"],
  };
}

export default function ApiPage() {
  return <ApiPageContent />;
}
