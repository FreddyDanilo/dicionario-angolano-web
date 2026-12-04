"use server";

import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { revalidateTag } from "next/cache";
import { isRole, signToken, type Role } from "@/lib/auth";
import { isDemoAuthEnabled, shouldUseMockStore } from "@/lib/mocks/demo-mode";
import { resetMockStore } from "@/lib/mocks/firestore-store";
import { getUsers } from "@/domains/users/data-access/user.repository";

/**
 * Signs in as a seeded local demo user with the chosen role.
 *
 * SECURITY: strictly refused whenever `isDemoAuthEnabled()` is false (which is
 * always true in production or whenever real Firebase / Google credentials are
 * present).
 */
export async function loginAsDemoUser(role: Role) {
  if (!isDemoAuthEnabled()) {
    return { error: "O login de demonstração está desativado neste ambiente." };
  }

  if (!isRole(role)) {
    return { error: "Role inválida." };
  }

  let successPath = "";

  try {
    const users = await getUsers();
    const match =
      users.find((user) => user.role === role && user.deletedAt === null) ??
      users.find((user) => user.deletedAt === null);

    if (!match) {
      return { error: "Nenhum utilizador de demonstração encontrado." };
    }

    const token = await signToken({
      sub: match.id,
      email: match.email,
      role: match.role as Role,
    });

    const cookieStore = await cookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 8,
      path: "/",
    });

    successPath = "/dashboard";
  } catch (error) {
    unstable_rethrow(error);
    console.error("Demo login failed:", error);
    return { error: "Não foi possível iniciar sessão em modo demonstração." };
  }

  if (successPath) {
    redirect(successPath);
  }
}

/** Restores the local mock store back to its initial seed data. */
export async function resetDemoData() {
  if (!shouldUseMockStore()) {
    return { success: false, message: "Disponível apenas em Modo Demo local." };
  }

  resetMockStore();

  for (const tag of ["posts", "categories", "users"]) {
    revalidateTag(tag, "max");
  }

  return { success: true };
}
