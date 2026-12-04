import { Metadata } from "next";
import { getTeamData } from "@/domains/admin/data-access/metrics.queries";
import { AboutPageContent } from "./components/about-page-content";

import { getStandardMetadata } from "@/shared/helpers/seo";

export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const isPt = lang === 'pt';
  return {
  ...getStandardMetadata({
    lang,
    title: isPt ? "Sobre" : "About",
    description: isPt ? "Dicionário angolano é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua." : "Angolan Dictionary is a project dedicated to the preservation of Angolan Portuguese, providing a unique dictionary with words and expressions of the rich culture of Angola. Discover more about our work and how we preserve the language.",
    url: "https://dicionarioangolano.com/about-us",
  }),
  keywords: [
    "angolino",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "cultura de angola",
    "língua portuguesa",
  ],
  };
}

export default function AboutUsPage() {
  const teamData = getTeamData();
  return <AboutPageContent teamData={teamData} />;
}
