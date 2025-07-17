"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { ROUTES } from "@/constants/urls";
import { HomeIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import { UsefulLinksSection } from "./(pages)/(home)/components/useful-links-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada - Dicionário angolano",
  description:
    "A página que você está procurando não foi encontrada. Explore nosso dicionário de português angolano.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px]">
      <div className="flex flex-col gap-4 p-4">
        <Breadcrumbs items={[{ label: "Página não encontrada" }]} />

        <div className="grid gap-4">
          <div className="text-center">
            <div className="mb-6">
              <h1 className="text-6xl font-bold text-gray-300">404</h1>
              <h2 className="mt-2 text-2xl font-bold text-gray-700">
                Página não encontrada
              </h2>
            </div>

            <p className="mb-8 text-gray-600">
              Ops! A página que você está procurando não existe ou foi movida.
              Talvez você tenha digitado o endereço incorretamente ou a página
              tenha sido removida.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-md border border-gray-200 bg-white p-6">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-blue-100 p-3">
                    <HomeIcon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  Voltar ao Início
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  Visite nossa página inicial e explore nosso dicionário
                </p>
                <Link
                  href={ROUTES.home}
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <HomeIcon size={16} />
                  Página Inicial
                </Link>
              </div>

              <div className="rounded-md border border-gray-200 bg-white p-6">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-green-100 p-3">
                    <SearchIcon className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  Buscar Palavras
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  Use nossa busca para encontrar palavras e significados
                </p>
                <Link
                  href={ROUTES.search}
                  className="inline-flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
                >
                  <SearchIcon size={16} />
                  Busca Avançada
                </Link>
              </div>
            </div>
          </div>

          <UsefulLinksSection />
        </div>
      </div>

      <SchemaOrg
        type="website"
        title="Página não encontrada - Dicionário angolano"
        description="A página que você está procurando não foi encontrada no Dicionário angolano"
        url={`https://dicionarioangolano.com/404`}
      />
    </div>
  );
}
