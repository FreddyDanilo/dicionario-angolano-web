import { BlogCategories } from "@/app/components/blog-categories";
import { BlogHighlightsPosts } from "@/app/components/blog-highlights-posts";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { Dudopost } from "@/app/components/dudopost";
import { Newsletter } from "@/app/components/newsletter";
import { QuizHighlights } from "@/app/components/quiz-highlights";
import { RandomWord } from "@/app/components/random-word";
import { SchemaOrg } from "@/app/components/schema-org";
import { getTotalWords } from "@/data-access/get-total-words";
import data from "@/public/app-version.json";
import { MegaphoneIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FeaturesSection } from "./components/features-section";
import { RandomWords } from "./components/random-words";
import { ReviewsCarousel } from "./components/reviews-carousel";
import { UsefulLinksSection } from "./components/useful-links-section";
import { REVIEWS } from "./reviews";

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
  authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
};

export default function HomePage() {
  const { totalWords } = getTotalWords();

  return (
    <div className="">
      <div className="mx-auto grid w-full max-w-[1080px]">
        <div className="flex flex-col gap-4 p-4 pb-0">
          <Breadcrumbs
            items={[{ label: "Um pouco do nosso dicionário", href: "/words" }]}
          />
        </div>

        <div className="grid items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <RandomWords />

            <Suspense>
              <BlogHighlightsPosts />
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

      <FeaturesSection />

      <UsefulLinksSection />

      <div className="bg-[url('/wallpaper.png')] bg-cover bg-center">
        <div className="mx-auto grid w-full max-w-[1080px] p-4 md:mt-4 md:py-8">
          <div className="grid gap-4 rounded-md bg-white p-8">
            <div className="grid gap-2">
              <h1 className="text-2xl font-bold text-gray-700">
                O que é o Dicionário angolano?
              </h1>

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
              <h2 className="text-lg font-bold text-gray-700">Nossa Missão</h2>

              <p>
                Preservar, promover e democratizar o acesso ao conhecimento da
                língua portuguesa de Angola. Acreditamos que a linguagem é parte
                fundamental da identidade cultural e deve ser valorizada e
                compartilhada com o mundo.
              </p>

              <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-gray-700">Nossos Valores:</h3>
                <ul className="ml-4 space-y-1 text-gray-600">
                  <li>
                    • <strong>Preservação Cultural:</strong> Mantemos viva a
                    riqueza linguística angolana
                  </li>
                  <li>
                    • <strong>Educação Gratuita:</strong> Conhecimento acessível
                    para todos
                  </li>
                  <li>
                    • <strong>Qualidade:</strong> Conteúdo verificado e
                    confiável
                  </li>
                  <li>
                    • <strong>Inclusão:</strong> Respeitamos todas as variações
                    linguísticas
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid gap-2">
              <h2 className="text-lg font-bold text-gray-700">
                Perguntas Frequentes
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700">
                    O dicionário é gratuito?
                  </h3>
                  <p className="text-gray-600">
                    Sim, o Dicionário angolano é completamente gratuito e sempre
                    será. Nosso objetivo é democratizar o acesso ao conhecimento
                    da língua portuguesa de Angola.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700">
                    Como posso contribuir com novas palavras?
                  </h3>
                  <p className="text-gray-600">
                    Você pode sugerir novas palavras através da nossa página de
                    contato. Todas as sugestões são analisadas pela nossa equipe
                    antes de serem publicadas.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700">
                    O dicionário funciona offline?
                  </h3>
                  <p className="text-gray-600">
                    Sim, temos a versão para android que funciona inteiramente
                    offline.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <h2 className="text-lg font-bold text-gray-700">
                O que dizem sobre nós
              </h2>

              <ReviewsCarousel reviews={REVIEWS} />
            </div>

            <div className="rounded-lg bg-blue-50 p-6 text-center">
              <h2 className="mb-2 text-lg font-bold text-gray-700">
                Contribua para o Crescimento do Dicionário
              </h2>
              <p className="mb-4 text-gray-600">
                Ajude-nos a expandir nosso dicionário enviando sugestões de
                palavras, correções ou feedback sobre o projeto.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700"
                >
                  Enviar Sugestão
                </Link>
              </div>
            </div>

            <div className="grid gap-2">
              <div className="flex items-center space-x-2">
                <MegaphoneIcon size={16} className="text-gray-600" />

                <span className="font-semibold text-gray-600">
                  Última atualização {app?.date && `aos ${app.date}`}
                </span>
              </div>

              <p>{app.news.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Dicionário de Português de Angola"
        description="Mergulhe nas expressões vibrantes e únicas do português angolano com o nosso dicionário exclusivo."
        url="https://dicionarioangolano.com"
      />
    </div>
  );
}
