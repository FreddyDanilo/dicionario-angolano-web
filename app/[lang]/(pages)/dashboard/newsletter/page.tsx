import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { verifyRole } from "@/lib/auth-server";
import { redirect } from "next/navigation";
import { listSubscribers } from "@/domains/users/actions/newsletter.actions";
import { NewsletterTable } from "@/domains/admin/presentation/dashboard/newsletter-table";
import Link from "next/link";
import { PenTool } from "lucide-react";

export default async function NewsletterPage() {
  const payload = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);
  if (!payload) redirect("/dashboard");

  const { subscribers } = await listSubscribers();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Newsletter" },
        ]}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">Newsletter</h1>
          <p className="text-sm text-gray-500">
            Faz a gestão dos subscritores ativos e inativos.
          </p>
        </div>
        <Link
          href="/dashboard/newsletter/compose"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:ring-4 focus:ring-blue-100 focus:outline-none"
        >
          <PenTool size={18} />
          Nova Campanha
        </Link>
      </div>

      <NewsletterTable initialSubscribers={(subscribers as any) || []} />
    </div>
  );
}
