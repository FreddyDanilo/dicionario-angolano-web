import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { getFailedSearches } from "@/domains/dictionary/actions/failed-searches.actions";
import { FailedSearchesTable } from "@/domains/admin/presentation/dashboard/failed-searches-table";
import { Suspense } from "react";
import { PageLoading } from "@/shared/ui/loading";
import { verifyRole } from "@/lib/auth-server";
import { redirect } from "next/navigation";

export default async function FailedSearchesPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const payload = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);
  if (!payload) redirect("/dashboard");

  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const q = typeof searchParams.q === "string" ? searchParams.q : "";

  const { searches, totalPages } = await getFailedSearches({ page, limit: 20, q });

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Pesquisas sem Resultado" },
        ]}
      />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Pesquisas sem Resultado</h1>
        <p className="text-sm text-gray-500">
          Monitoriza o que os utilizadores pesquisam mas não encontram no dicionário.
        </p>
      </div>

      <Suspense fallback={<PageLoading />}>
        <FailedSearchesTable searches={searches || []} totalPages={totalPages || 0} />
      </Suspense>
    </div>
  );
}
