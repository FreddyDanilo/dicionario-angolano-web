import type { Metadata } from "next";
import { RandomWord } from "@/app/components/random-word";
import { Dudopost } from "@/app/components/dudopost";
import { getTotalWords } from "@/data-access/get-total-words";
import { RandomWords } from "./components/random-words";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { BlogCategories } from "@/app/components/blog-categories";
import { Suspense } from "react";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { MegaphoneIcon } from "lucide-react";
import data from "@/public/app-version.json";
import { Newsletter } from "@/app/components/newsletter";

const app = data as AppVersion;

type AppVersion = {
  version: string;
  news: string[];
  date?: string;
};

export const metadata: Metadata = {
  title: "Dicionário de Português de Angola",
  description:
    "Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo. Surpreenda-se ao descobrir o verdadeiro significado por trás das palavras que dão vida à cultura de Angola. Seja você estudante, professor, pesquisador, jornalista ou tradutor, esta ferramenta essencial vai te conectar profundamente com a alma linguística e cultural do país. Não perca a chance de enriquecer seu vocabulário e entender Angola como nunca antes!",
  openGraph: {
    url: process.env.NEXT_PUBLIC_URL_NAKED,
    type: "website",
    title: "Dicionário de Português de Angola",
    siteName: "Dicionário angolano",
    images: [`${process.env.NEXT_PUBLIC_URL!}banner.png`],
  },
  keywords: [
    "angolino",
    "angolano",
    "dicionário",
    "angola",
    "mwangolé",
    "dicionário angolano",
    "dicionário de português de angola",
  ],
  alternates: { canonical: process.env.NEXT_PUBLIC_URL_NAKED! },
  authors: [
    { name: "Freddy Danilo", url: "https://portfolio.freddydanilo.com" },
  ],
};

export default function HomePage() {
  const { totalWords } = getTotalWords();

  return (
    <div className="">
      <div className="mx-auto grid w-full max-w-[1080px]">
        <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <RandomWords />

            <Suspense>
              <div className="md:row-start-1">
                <BlogHighlightsPosts />
              </div>
            </Suspense>

            <Suspense>
              <QuizHighlights />
            </Suspense>
          </div>

          <div className="grid gap-4 md:sticky md:top-[96px]">
            <RandomWord />

            <Dudopost />

            <Suspense>
              <BlogCategories />
            </Suspense>
          </div>
        </div>
      </div>

      <Newsletter />

      <div className="bg-[url('/wallpaper.png')] bg-cover bg-center">
        <div className="mx-auto grid w-full max-w-[1080px] p-4 md:mt-4 md:py-8">
          <div className="grid gap-4 rounded-md bg-white p-8">
            <div className="grid gap-2">
              <h2 className="text-xl font-bold text-gray-700">
                O que é o Dicionário angolano?
              </h2>

              <p>
                O Dicionário angolano é um projeto dedicado à preservação e
                promoção do português angolano. Nosso objetivo é fornecer uma
                plataforma para que todos possam aprender e entender melhor as
                palavras e expressões que fazem parte da rica cultura
                linguística de Angola.
              </p>

              <p>
                Não se trata de gírias, mas de palavras autênticas do nosso
                português, muitas das quais têm origem nas línguas nacionais de
                Angola. É importante ressaltar que estas palavras fazem parte da
                identidade e cultura de nosso povo, e não devem ser tratadas
                como gírias.
              </p>

              <p>
                Atualmente, contamos com aproximadamente {totalWords} palavras
                registradas em nossa plataforma, e estamos constantemente
                trabalhando para expandir nosso conteúdo e trazer mais riqueza
                para a nossa língua.
              </p>
            </div>

            <div className="grid gap-2">
              <h2 className="text-lg font-bold text-gray-700">
                Como consultar no Dicionário angolano?
              </h2>

              <p>
                Para obter os melhores resultados ao buscar palavras no
                Dicionário angolano, prefira pesquisar por termos no masculino
                singular ou por verbos no infinitivo.
              </p>

              <p>
                Por se tratar de um dicionário em constante crescimento e que
                inclui palavras com origens nas línguas nacionais ou regionais,
                algumas palavras podem estar escritas de formas diferentes.
              </p>

              <p>
                Para facilitar, o Dicionário angolano possui um algoritmo de
                busca inteligente que permite encontrar palavras mesmo que sejam
                digitadas conforme sua pronúncia.
              </p>

              <p>
                Por exemplo, para encontrar a palavra{" "}
                <span className="font-bold">&quot;kwanza&quot;</span>, você pode
                digitar{" "}
                <span className="font-bold">&quot;cuanza ou quanza&quot;</span>.
                Assim, enquanto a pronúncia for a mesma, o sistema ajudará você
                a localizar a palavra desejada.
              </p>
            </div>

            <div className="grid gap-2">
              <div className="flex items-center space-x-2">
                <MegaphoneIcon size={16} className="text-gray-600" />

                <span className="text-sm font-semibold text-gray-600">
                  Última atualização {app?.date && `aos ${app.date}`}
                </span>
              </div>

              <p>{app.news.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
