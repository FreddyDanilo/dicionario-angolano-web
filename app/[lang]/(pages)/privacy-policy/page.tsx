import { Metadata } from "next";
import { PrivacyPageContent } from "./components/privacy-page-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Política de Privacidade" : "Privacy Policy",
    description: isPt ? "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!" : "Read our privacy policy.",
    url: "https://dicionarioangolano.com/privacy-policy",
  }),
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  };
}

export default function PrivacyPolicyPage() {
  return <PrivacyPageContent />;
}
