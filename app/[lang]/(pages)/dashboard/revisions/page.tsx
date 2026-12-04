import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { verifyRole } from "@/lib/auth-server";
import { redirect } from "next/navigation";
import { listPendingRevisions } from "@/domains/dictionary/actions/revisions.actions";
import { RevisionsTable } from "@/domains/admin/presentation/dashboard/revisions-table";

export default async function RevisionsPage() {
  const payload = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);
  if (!payload) redirect("/dashboard");

  const { revisions, success } = await listPendingRevisions();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Fila de Revisão" },
        ]}
      />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Fila de Revisão</h1>
        <p className="text-sm text-gray-500">
          Aprova ou rejeita palavras e edições submetidas por Autores.
        </p>
      </div>

      <RevisionsTable initialRevisions={(revisions as any) || []} />
    </div>
  );
}
