import { Metadata } from "next";
import { CookiePolicyContent } from "./components/cookie-policy-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Política de Cookies" : "Cookie Policy",
    description: isPt ? "Entenda como utilizamos cookies no Dicionário angolano para melhorar sua experiência de navegação e personalizar conteúdo." : "Read our cookie policy.",
    url: "https://dicionarioangolano.com/cookie-policy",
  }),
  keywords: ["cookies", "política", "privacidade", "dicionário angolano"],
  };
}

export default function CookiePolicyPage() {
  return <CookiePolicyContent />;
}
