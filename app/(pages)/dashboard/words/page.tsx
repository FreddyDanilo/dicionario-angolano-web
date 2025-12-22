import { WordsTable } from "@/app/components/dashboard/words-table";
import { getWords } from "@/data-access/get-words";
import { Breadcrumbs } from "@/app/components/breadcrumbs";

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
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-700">Gerenciar Palavras</h1>
      </div>
      <Suspense fallback={<div>Carregando...</div>}>
        <WordsTable words={words} />
      </Suspense>
    </div>
  );
}
