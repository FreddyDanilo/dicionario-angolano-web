import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { getSuggestions } from "@/domains/suggestions/data-access/get-suggestions";
import { SuggestionsTable } from "@/domains/admin/presentation/dashboard/suggestions-table";
import { Suspense } from "react";
import { PageLoading } from "@/shared/ui/loading";

export default async function SuggestionsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  
  const page = Number(searchParams.page) || 1;
  const status = typeof searchParams.status === "string" ? searchParams.status : "all";

  const { suggestions, totalPages } = await getSuggestions({
    page,
    limit: 20,
    status,
  });

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Sugestões" },
        ]}
      />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Sugestões</h1>
        <p className="text-sm text-gray-500">
          Revê e modera as sugestões submetidas pelos utilizadores.
        </p>
      </div>

      <Suspense fallback={<PageLoading />}>
        <SuggestionsTable suggestions={suggestions} totalPages={totalPages || 0} />
      </Suspense>
    </div>
  );
}
