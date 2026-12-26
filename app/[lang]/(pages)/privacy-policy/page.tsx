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
    description: isPt
      ? "Consulta como o Dicionário Angolano recolhe, protege e utiliza os dados dos utilizadores no site e na app."
      : "Read how Dicionário Angolano collects, protects, and uses user data across the website and mobile app.",
    url: "https://dicionarioangolano.com/privacy-policy",
  }),
  keywords: ["angolino", "angolano", "dicionário", "angola", "mwangolé"],
  };
}

export default function PrivacyPolicyPage() {
  return <PrivacyPageContent />;
}
