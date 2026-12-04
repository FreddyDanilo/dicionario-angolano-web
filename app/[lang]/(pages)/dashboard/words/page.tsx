import { WordsTable } from "@/domains/admin/presentation/dashboard/words-table";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Suspense } from "react";

export default function WordsPage() {
  const { words } = getWords();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Dicionário" },
        ]}
      />
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Dicionário</h1>
        <p className="text-sm text-gray-500">
          Gere todas as palavras do dicionário angolano.
        </p>
      </div>
      <Suspense fallback={<div>Carregando...</div>}>
        <WordsTable words={words} />
      </Suspense>
    </div>
  );
}
