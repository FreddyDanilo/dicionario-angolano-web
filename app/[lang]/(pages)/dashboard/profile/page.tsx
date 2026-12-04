import { getUserById } from "@/domains/users/data-access/user.repository";
import { verifyAuth } from "@/lib/auth-server";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { ProfileForm } from "@/domains/admin/presentation/dashboard/profile-form";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const payload = await verifyAuth();
  const userId = payload.userId as string;

  const record = await getUserById(userId);
  const user = record
    ? { name: record.name, email: record.email, avatarUrl: record.avatarUrl }
    : null;

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "O meu Perfil" },
        ]}
      />

      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">O meu Perfil</h1>
        <p className="text-sm text-gray-500">
          Gere as tuas informações e credenciais de acesso ao sistema.
        </p>
      </div>

      <ProfileForm user={user} />
    </div>
  );
}
