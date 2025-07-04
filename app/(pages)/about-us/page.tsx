import Link from "next/link";
import { CREDITS } from "./credits";
import { Metadata } from "next";
import { getTotalWords } from "@/data-access/get-total-words";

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
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function AboutUsPage() {
  const { totalWords } = getTotalWords();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <div className="grid gap-2">
        <h1 className="text-xl font-bold text-gray-700">Sobre</h1>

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
          cultura de nosso povo, e não devem ser tratadas como gírias.
        </p>

        <p>
          Atualmente, contamos com aproximadamente {totalWords} palavras
          registradas em nossa plataforma, e estamos constantemente trabalhando
          para expandir nosso conteúdo e trazer mais riqueza para a nossa
          língua.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="text-lg font-bold text-gray-700">
          Como consultar no Dicionário angolano?
        </h2>

        <p>
          Para obter os melhores resultados ao buscar palavras no Dicionário
          angolano, prefira pesquisar por termos no masculino singular ou por
          verbos no infinitivo.
        </p>

        <p>
          Por se tratar de um dicionário em constante crescimento e que inclui
          palavras com origens nas línguas nacionais ou regionais, algumas
          palavras podem estar escritas de formas diferentes.
        </p>

        <p>
          Para facilitar, o Dicionário angolano possui um algoritmo de busca
          inteligente que permite encontrar palavras mesmo que sejam digitadas
          conforme sua pronúncia.
        </p>
        <p>
          Por exemplo, para encontrar a palavra{" "}
          <span className="font-bold">&quot;kwanza&quot;</span>, você pode
          digitar{" "}
          <span className="font-bold">&quot;cuanza ou quanza&quot;</span>.
          Assim, enquanto a pronúncia for a mesma, o sistema ajudará você a
          localizar a palavra desejada.
        </p>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Créditos</h2>

        <p>
          O Dicionário angolano não seria possível sem a colaboração de várias
          pessoas que contribuíram com seu tempo e conhecimento.
        </p>

        <p>
          Agradecemos imensamente a todos os envolvidos na construção deste
          projeto.
        </p>

        <p className="font-bold">Aqui estão alguns dos nossos colaboradores:</p>

        <div className="grid gap-4 md:grid-cols-3">
          {CREDITS.map((user, index) => (
            <Link
              className="text-decoration-none flex items-center justify-between gap-2 rounded-md border border-gray-300 p-4"
              href={user.link}
              key={index}
              target={user.link !== "#" ? "_blank" : "_self"}
            >
              <div className="flex flex-col">
                <p className="font-bold">{user.name}</p>
                <p className="text-sm font-semibold text-gray-700">
                  {user.role}
                </p>
              </div>

              {user.link !== "#" && (
                <p className="rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300">
                  Seguir
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
