import { Breadcrumbs } from "@/app/components/breadcrumbs";
import Link from "next/link";
import { SearchIcon, ArrowLeftIcon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-[800px] gap-6 p-4">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Palavras", href: "/dashboard/words" },
          { label: "Palavra não encontrada" },
        ]}
      />

      <div className="text-center">
        <div className="mx-auto mb-6 h-16 w-16 text-gray-400">
          <SearchIcon className="h-16 w-16" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Palavra não encontrada
        </h1>
        <p className="mb-8 text-gray-600">
          A palavra que você está procurando não existe no dicionário ou foi
          removida.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/dashboard/words"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Voltar para Palavras
          </Link>

          <Link
            href="/dashboard/add-word"
            className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none"
          >
            Adicionar Nova Palavra
          </Link>
        </div>
      </div>
    </div>
  );
}
