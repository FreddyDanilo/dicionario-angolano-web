import { Metadata } from "next";
import { PotentialPolicyViolationsContent } from "./components/potential-policy-violations-content";
import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Potenciais Violações de Política" : "Policy Violations",
    description: isPt ? "Informações sobre possíveis violações de políticas, como reportar conteúdo inadequado e nosso processo de revisão no Dicionário angolano." : "Report potential policy violations on the Angolan Dictionary.",
    url: "https://dicionarioangolano.com/potential-policy-violations",
  }),
  };
}

export default function PotentialPolicyViolationsPage() {
  return <PotentialPolicyViolationsContent />;
}
