"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { ROUTES } from "@/shared/constants/urls";
import { HomeIcon, SearchIcon } from "lucide-react";
import { Link } from "@/shared/ui/link";
import { UsefulLinksSection } from "./(pages)/(home)/components/useful-links-section";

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
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-[#821A21]/10 p-3">
                    <HomeIcon className="h-6 w-6 text-[#821A21]" />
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
                  className="inline-flex items-center gap-2 rounded-xl bg-[#821A21] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#CF2C37]"
                >
                  <HomeIcon size={16} />
                  Página Inicial
                </Link>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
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
