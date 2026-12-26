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
    description: isPt
      ? "Conhece o projeto Dicionário Angolano, a equipa por trás da iniciativa e como documentamos o português falado em Angola."
      : "Learn about Dicionário Angolano, the people behind the project, and how we document Angolan Portuguese.",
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
