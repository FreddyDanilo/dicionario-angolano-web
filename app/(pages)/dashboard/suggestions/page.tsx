import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { getSuggestions } from "@/data-access/get-suggestions";
import { SuggestionsTable } from "@/app/components/dashboard/suggestions-table";
import { Suspense } from "react";
import { PageLoading } from "@/app/components/loading";

export default async function SuggestionsPage() {
  const { suggestions } = await getSuggestions();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Sugestões" },
        ]}
      />

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-700">
          Sugestões Recebidas
        </h1>
      </div>

      <Suspense fallback={<PageLoading />}>
        <SuggestionsTable suggestions={suggestions} />
      </Suspense>
    </div>
  );
}
