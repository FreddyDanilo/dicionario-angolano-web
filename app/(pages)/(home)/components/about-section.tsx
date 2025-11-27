"use client";

import { getTotalWords } from "@/data-access/get-total-words";
import data from "@/public/app-version.json";
import { MegaphoneIcon } from "lucide-react";
import { REVIEWS } from "../reviews";
import { ReviewsCarousel } from "./reviews-carousel";

const app = data as AppVersion;

type AppVersion = {
  version: string;
  news: string[];
  date?: string;
};

export function AboutSection() {
  const { totalWords } = getTotalWords();

  return (
    <div className="relative overflow-hidden bg-white py-16">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative mx-auto w-full max-w-[1080px] px-4">
        <div className="grid gap-12">
          <div className="text-center">
            <h2 className="mb-2 text-2xl font-bold text-gray-700">
              O que é o Dicionário angolano?
            </h2>

            <p className="text-gray-600">
              O Dicionário angolano é um projeto acadêmico e cultural dedicado à
              preservação e promoção do português angolano.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-8">
                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  Nossa missão é documentar e compartilhar a riqueza linguística
                  de Angola, oferecendo uma plataforma educativa completa para
                  estudantes, professores, pesquisadores e entusiastas da língua
                  portuguesa.
                </p>
                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  Nosso acervo conta com aproximadamente{" "}
                  <strong className="text-red-600">
                    {totalWords} palavras
                  </strong>{" "}
                  cuidadosamente documentadas, cada uma com:
                </p>

                <ul className="grid gap-3 text-gray-700">
                  {[
                    "Definições precisas e contextualizadas",
                    "Exemplos de uso no cotidiano",
                    "Áudio com pronúncia autêntica",
                    "Informações etimológicas",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-8">
                <h3 className="mb-2 text-xl font-bold text-gray-700">
                  Por que é importante?
                </h3>
                <p className="text-gray-700">
                  Não se trata apenas de um dicionário de gírias, mas um
                  registro científico do patrimônio linguístico angolano. Muitas
                  das palavras têm origem nas línguas nacionais de Angola e são
                  parte fundamental da nossa identidade cultural.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-8">
                <h3 className="mb-2 text-xl font-bold text-gray-700">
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

          <div className="rounded-2xl bg-white p-6 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="mb-2 text-2xl font-bold text-gray-700">
                  Como consultar no Dicionário?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Para obter os melhores resultados, prefira pesquisar por
                    termos no masculino singular ou por verbos no infinitivo.
                  </p>
                  <p>
                    O Dicionário angolano possui um algoritmo de busca
                    inteligente que permite encontrar palavras mesmo que sejam
                    digitadas conforme sua pronúncia.
                  </p>
                  <div>
                    <p className="text-sm text-gray-600">
                      Exemplo: para encontrar{" "}
                      <span className="font-bold text-red-700">
                        &quot;kwanza&quot;
                      </span>
                      , você pode digitar{" "}
                      <span className="font-bold text-red-700">
                        &quot;cuanza&quot;{" "}
                      </span>
                      ou{" "}
                      <span className="font-bold text-red-700">
                        &quot;quanza&quot;
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4">
                <h3 className="font-bold text-gray-900">Nossos Valores:</h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: "Preservação Cultural",
                      desc: "Mantemos viva a riqueza linguística",
                    },
                    {
                      title: "Educação Gratuita",
                      desc: "Conhecimento acessível para todos",
                    },
                    {
                      title: "Qualidade",
                      desc: "Conteúdo verificado e confiável",
                    },
                    {
                      title: "Inclusão",
                      desc: "Respeitamos todas as variações",
                    },
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl bg-white p-3"
                    >
                      <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                      <div>
                        <strong className="block text-gray-900">
                          {item.title}
                        </strong>
                        <span className="text-sm text-gray-600">
                          {item.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-700">
              O que dizem sobre nós
            </h2>
            <ReviewsCarousel reviews={REVIEWS} />
          </div>

          <div className="mx-auto flex w-fit items-center justify-center gap-2 rounded-full bg-white px-6 py-2 text-center text-sm text-gray-500">
            <MegaphoneIcon size={16} className="text-red-600" />
            <span>Última atualização: {app.date && `aos ${app.date}`}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{app.news.join(", ")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
