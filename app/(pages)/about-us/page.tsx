import { Metadata } from "next";
import { getTeamData } from "@/data-access/get-team-data";
import { AboutPageContent } from "./components/about-page-content";

export const metadata: Metadata = {
  title: "Sobre - Dicionário angolano",
  description:
    "Dicionário angolano é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
  openGraph: {
    url: "https://dicionarioangolano.com/about-us",
    type: "website",
    title: "Sobre - Dicionário angolano",
    description:
      "Dicionário angolano é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
    images: ["https://dicionarioangolano.com/banner.png"],
  },
  keywords: [
    "angolino",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "cultura de angola",
    "língua portuguesa",
  ],
  alternates: { canonical: "https://dicionarioangolano.com/about-us" },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function AboutUsPage() {
  const teamData = getTeamData();
  return <AboutPageContent teamData={teamData} />;
}
