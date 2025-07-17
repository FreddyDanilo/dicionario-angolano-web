import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { Metadata } from "next";
import { TeamGrid } from "./components/team-grid";

export const metadata: Metadata = {
  title: "Sobre - Dicionário angolano",
  description:
    "Dicionário angolano é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
  openGraph: {
    url: `${process.env.NEXT_PUBLIC_URL!}about-us`,
    type: "website",
    title: "Sobre - Dicionário angolano",
    description:
      "Dicionário angolano é um projeto dedicado à preservação do português angolano, proporcionando um dicionário único com palavras e expressões da rica cultura de Angola. Descubra mais sobre nosso trabalho e como preservamos a língua.",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "angolino",
    "dicionário angolano",
    "português angolano",
    "expressões angolanas",
    "cultura de angola",
    "língua portuguesa",
  ],
  alternates: { canonical: `${process.env.NEXT_PUBLIC_URL!}about-us` },
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function AboutUsPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "Sobre" }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">Sobre</h1>

        <p>
          O Dicionário angolano é um projeto dedicado à preservação e promoção
          do português angolano. Nosso objetivo é fornecer uma plataforma para
          que todos possam aprender e entender melhor as palavras e expressões
          que fazem parte da rica cultura linguística de Angola.
        </p>

        <p>
          Não se trata de gírias, mas de palavras autênticas do nosso português,
          muitas das quais têm origem nas línguas nacionais de Angola. É
          importante ressaltar que estas palavras fazem parte da identidade e
          herança cultural do povo angolano.
        </p>
      </div>

      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Nossa Equipa</h1>
        <p>
          Conheça as pessoas que dão vida ao projeto Dicionário Angolano, que
          dedicam tempo, talento e carinho para valorizar e preservar a língua
          portuguesa de Angola. Juntos, construímos um espaço de partilha,
          aprendizagem e orgulho para todos.
        </p>
      </div>

      <TeamGrid />

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Junte-se à Nossa Missão</h2>
        <p>
          Interessado em contribuir para o Dicionário angolano? Estamos sempre à
          procura de linguistas, pesquisadores, contribuidores e entusiastas da
          língua portuguesa de Angola.
        </p>
        <p>
          Entre em contacto connosco através da nossa{" "}
          <a href="/contact" className="text-blue-600 hover:underline">
            página de contacto
          </a>{" "}
          para saber mais sobre como pode fazer parte da nossa equipa.
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Sobre - Dicionário angolano"
        description="Conheça a missão, equipe e história do Dicionário angolano"
        url="https://dicionarioangolano.com/about-us"
      />
    </div>
  );
}
