import { getTotalWords } from "@/data-access/get-total-words";
import data from "@/public/app-version.json";
import { MegaphoneIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ReviewsCarousel } from "./reviews-carousel";
import { REVIEWS } from "../reviews";

const app = data as AppVersion;

type AppVersion = {
  version: string;
  news: string[];
  date?: string;
};

export function AboutSection() {
  const { totalWords } = getTotalWords();

  return (
    <div className="relative">
      <Image
        src="/wallpaper.png"
        alt="Background"
        fill
        className="object-cover -z-10"
        quality={80}
      />
      <div className="mx-auto grid w-full max-w-[1080px] p-4 md:py-8">
        <div className="grid gap-8 rounded-md border border-white/40 bg-white/95 p-8 backdrop-blur-md">
          <div className="grid gap-6">
            <h2 className="text-3xl font-bold text-gray-800">
              O que é o Dicionário angolano?
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-4">
                <p className="text-lg leading-relaxed text-gray-700">
                  O Dicionário angolano é um projeto acadêmico e cultural
                  dedicado à preservação e promoção do português angolano. Nossa
                  missão é documentar e compartilhar a riqueza linguística de
                  Angola, oferecendo uma plataforma educativa completa para
                  estudantes, professores, pesquisadores e entusiastas da língua
                  portuguesa.
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  Nosso acervo conta com aproximadamente{" "}
                  <strong>{totalWords} palavras</strong> cuidadosamente
                  documentadas, cada uma com:
                </p>

                <ul className="grid gap-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Definições precisas e contextualizadas
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Exemplos de uso no cotidiano
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Áudio com pronúncia autêntica
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Informações etimológicas
                  </li>
                </ul>
              </div>

              <div className="grid gap-4">
                <div className="rounded-md border border-white/40 bg-white/30 p-6">
                  <h3 className="mb-4 text-xl font-semibold text-gray-800">
                    Por que é importante?
                  </h3>
                  <p className="text-gray-700">
                    Não se trata apenas de um dicionário de gírias, mas um
                    registro científico do patrimônio linguístico angolano.
                    Muitas das palavras têm origem nas línguas nacionais de
                    Angola e são parte fundamental da nossa identidade cultural.
                  </p>
                </div>

                <div className="rounded-md border border-white/40 bg-white/30 p-6">
                  <h3 className="mb-4 text-xl font-semibold text-gray-800">
                    Nossa Contribuição
                  </h3>
                  <p className="text-gray-700">
                    Através de pesquisa contínua e colaboração com linguistas,
                    professores e falantes nativos, estamos construindo o mais
                    completo e confiável recurso sobre o português angolano
                    disponível online.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-2">
            <h2 className="text-lg font-bold text-gray-700">
              Como consultar no Dicionário angolano?
            </h2>

            <p>
              Para obter os melhores resultados ao buscar palavras no Dicionário
              angolano, prefira pesquisar por termos no masculino singular ou
              por verbos no infinitivo.
            </p>

            <p>
              Por se tratar de um dicionário em constante crescimento e que
              inclui palavras com origens nas línguas nacionais ou regionais,
              algumas palavras podem estar escritas de formas diferentes.
            </p>

            <p>
              Para facilitar, o Dicionário angolano possui um algoritmo de busca
              inteligente que permite encontrar palavras mesmo que sejam
              digitadas conforme sua pronúncia.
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
                  • <strong>Qualidade:</strong> Conteúdo verificado e confiável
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
              O que dizem sobre nós
            </h2>

            <ReviewsCarousel reviews={REVIEWS} />
          </div>

          <div className="rounded-md border border-white/40 bg-white/30 p-6 text-center">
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
                className="inline-flex items-center rounded-md bg-orange-500 px-6 py-2 text-white transition-colors hover:bg-orange-600"
              >
                Enviar Sugestão
              </Link>
            </div>
          </div>

          <section className="grid gap-2">
            <div className="flex items-center space-x-2">
              <MegaphoneIcon size={16} className="text-gray-600" aria-hidden="true" />
              <span className="font-semibold text-gray-600">
                Última atualização {app.date && `aos ${app.date}`}
              </span>
            </div>
            <p>{app.news.join(", ")}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
