import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { NewsletterComposer } from "@/domains/admin/presentation/dashboard/newsletter-composer";
import { verifyRole } from "@/lib/auth-server";
import { redirect } from "next/navigation";

export default async function ComposeNewsletterPage() {
  const payload = await verifyRole(["SUPER_ADMIN", "ADMIN"]);
  if (!payload) redirect("/dashboard");

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Newsletter", href: "/dashboard/newsletter" },
          { label: "Nova Campanha" },
        ]}
      />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Compor Newsletter</h1>
        <p className="text-sm text-gray-500">
          Cria e envia um email em massa para todos os utilizadores subscritos ativos.
        </p>
      </div>

      <div className="max-w-4xl">
        <NewsletterComposer />
      </div>
    </div>
  );
}
