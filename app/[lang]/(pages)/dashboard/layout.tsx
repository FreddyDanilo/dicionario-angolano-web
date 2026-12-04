import { Sidebar } from "@/domains/admin/presentation/dashboard/sidebar";
import { DemoBanner } from "@/domains/admin/presentation/dashboard/demo-banner";
import { shouldUseMockStore } from "@/lib/mocks/demo-mode";
import { ReactNode } from "react";
import { type Role } from "@/lib/auth";
import { verifyAuth } from "@/lib/auth-server";
import { Metadata } from "next";

/**
 * The whole admin area is `noindex, nofollow`.
 *
 * None of the 14 dashboard pages exported metadata, so every one of them
 * inherited `index: true` from the root layout. robots.txt disallows the paths
 * as well, but a meta directive is the reliable way to keep them out of the
 * index (a robots.txt block alone can still surface a URL).
 */
export const metadata: Metadata = {
  title: "Dashboard",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const payload = await verifyAuth();
  const role = payload.role as Role;
  const isDemo = shouldUseMockStore();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={role} />
      <div className="grid w-full content-start overflow-hidden p-4">
        {isDemo && <DemoBanner />}
        {children}
      </div>
    </div>
  );
}
