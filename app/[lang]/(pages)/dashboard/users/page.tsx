import { listUsers } from "@/domains/users/actions/user.actions";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { UsersTable } from "@/domains/admin/presentation/dashboard/users-table";
import { verifyRole } from "@/lib/auth-server";
import { redirect, unstable_rethrow } from "next/navigation";

export default async function UsersPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  try {
    await verifyRole(["SUPER_ADMIN", "ADMIN"]);
  } catch (error) {
    unstable_rethrow(error);
    redirect("/dashboard");
  }

  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const search = typeof searchParams.search === "string" ? searchParams.search : "";
  const role = typeof searchParams.role === "string" ? searchParams.role : "ALL";
  const status = typeof searchParams.status === "string" ? searchParams.status : "ALL";

  const { users, totalPages } = await listUsers({
    page,
    limit: 10,
    search,
    role,
    status,
  });

  const payload = await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Utilizadores" },
        ]}
      />
      <div className="flex flex-col gap-1">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">Utilizadores</h1>
        <p className="text-sm text-gray-500">
          Gere os utilizadores e as suas permissões no sistema.
        </p>
      </div>
      <UsersTable
        initialUsers={users || []}
        totalPages={totalPages || 0}
        currentUserId={payload.userId}
        currentUserRole={payload.role}
      />
    </div>
  );
}
