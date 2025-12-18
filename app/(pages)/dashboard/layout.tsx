import { Sidebar } from "@/app/components/dashboard/sidebar";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="grid w-full max-w-[1080px] p-4">{children}</div>
    </div>
  );
}
