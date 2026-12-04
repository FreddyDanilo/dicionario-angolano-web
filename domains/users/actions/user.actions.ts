"use server";

import { signToken, Role } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { verifyRole, verifyAuth } from "@/lib/auth-server";
import {
  createAuthUser,
  deleteAuthUser,
  FirebaseAuthError,
  isSuperAdminEmail,
  updateAuthUser,
} from "@/lib/firebase/auth";
import { verifyGoogleIdToken } from "@/lib/google/verify";
import {
  createUserDoc,
  deleteUserDoc,
  getUserByEmail,
  getUserById,
  getUsers as listUserDocuments,
  updateUserDoc,
} from "@/domains/users/data-access/user.repository";

/**
 * "Continue with Google" is the only way into the dashboard.
 *
 * The Google ID token is verified server-side against Google's public keys and
 * the e-mail must match an existing `users` document: there is no sign-up and
 * no self-provisioning. The configured SUPER_ADMIN_EMAIL is the only bootstrap
 * exception, so a fresh project can get its first administrator in.
 */
export async function loginWithGoogle(credential: string) {
  let successPath = "";

  try {
    const identity = await verifyGoogleIdToken(credential);

    let profile = await getUserByEmail(identity.email);

    if (!profile && isSuperAdminEmail(identity.email)) {
      await createUserDoc({
        id: identity.sub,
        email: identity.email,
        name: identity.name ?? "Freddy Danilo",
        role: "SUPER_ADMIN",
        avatarUrl: identity.picture ?? null,
      });
      profile = await getUserByEmail(identity.email);
    }

    if (!profile) {
      return { error: "Esta conta não tem acesso ao painel." };
    }

    if (profile.deletedAt) {
      return { error: "Esta conta está desativada." };
    }

    if (profile.firebaseUid !== identity.sub) {
      await updateUserDoc(profile.id, {
        firebaseUid: identity.sub,
        avatarUrl: profile.avatarUrl ?? identity.picture,
      });
    }

    const token = await signToken({
      sub: profile.id,
      email: profile.email,
      role: profile.role as Role,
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
    console.error("Google login failed:", error);
    return { error: "Não foi possível iniciar sessão com o Google." };
  }

  if (successPath) {
    redirect(successPath);
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("auth-token");
  redirect("/login");
}

const ALLOWED_MANAGED_ROLES: Role[] = ["AUTHOR", "EDITOR", "ADMIN"];

export async function listUsers(params?: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
}) {
  try {
    await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const search = (params?.search || "").toLowerCase();
    const role = params?.role || "ALL";
    const status = params?.status || "ALL";

    const users = await listUserDocuments();

    const filtered = users.filter((user) => {
      if (search) {
        const haystack = `${user.name ?? ""} ${user.email}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      if (role !== "ALL" && user.role !== role) return false;
      if (status === "ACTIVE" && user.deletedAt !== null) return false;
      if (status === "DEACTIVATED" && user.deletedAt === null) return false;
      return true;
    });

    const start = (page - 1) * limit;

    return {
      success: true,
      users: filtered.slice(start, start + limit),
      total: filtered.length,
      totalPages: Math.ceil(filtered.length / limit),
    };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Sem permissão.", users: [], total: 0, totalPages: 0 };
  }
}

export async function createUser(data: {
  email: string;
  name?: string;
  password: string;
  role: Role;
  avatarUrl?: string;
}) {
  try {
    await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    if (!ALLOWED_MANAGED_ROLES.includes(data.role)) {
      return { success: false, message: "Não podes criar um utilizador com essa role." };
    }

    const existing = await getUserByEmail(data.email);
    if (existing) return { success: false, message: "Email já em uso." };

    const uid = await createAuthUser({
      email: data.email,
      password: data.password,
      displayName: data.name,
    });

    await createUserDoc({
      id: uid,
      email: data.email,
      name: data.name ?? null,
      role: data.role,
      avatarUrl: data.avatarUrl ?? null,
    });

    return { success: true, userId: uid };
  } catch (error) {
    unstable_rethrow(error);

    if (error instanceof FirebaseAuthError && error.code.startsWith("EMAIL_EXISTS")) {
      return { success: false, message: "Email já em uso." };
    }

    return { success: false, message: "Ocorreu um problema ao criar o utilizador." };
  }
}

export async function updateUser(
  userId: string,
  data: {
    email?: string;
    name?: string;
    role?: Role;
    password?: string;
    avatarUrl?: string | null;
  },
) {
  try {
    const requester = await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    const target = await getUserById(userId);
    if (!target) return { success: false, message: "Utilizador não encontrado." };

    if (target.role === "SUPER_ADMIN" && requester.role !== "SUPER_ADMIN") {
      return { success: false, message: "Não podes editar um SUPER_ADMIN." };
    }

    if (data.role && !ALLOWED_MANAGED_ROLES.includes(data.role)) {
      if (requester.role !== "SUPER_ADMIN") {
        return { success: false, message: "Não podes atribuir essa role." };
      }
    }

    if (data.email || data.password || data.name) {
      await updateAuthUser(userId, {
        email: data.email,
        password: data.password,
        displayName: data.name,
      });
    }

    const documentUpdate: Record<string, unknown> = {};
    if (data.email) documentUpdate.email = data.email.toLowerCase();
    if (data.name !== undefined) documentUpdate.name = data.name;
    if (data.role) documentUpdate.role = data.role;
    if (data.avatarUrl !== undefined) documentUpdate.avatarUrl = data.avatarUrl;

    if (Object.keys(documentUpdate).length > 0) {
      await updateUserDoc(userId, documentUpdate);
    }

    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao editar o utilizador." };
  }
}

const MIN_PASSWORD_LENGTH = 10;

export async function resetUserPassword(userId: string, newPassword: string) {
  try {
    const requester = await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    if (typeof newPassword !== "string" || newPassword.length < MIN_PASSWORD_LENGTH) {
      return {
        success: false,
        message: `A palavra-passe deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`,
      };
    }

    const target = await getUserById(userId);
    if (!target) return { success: false, message: "Utilizador não encontrado." };

    // SECURITY: without this guard an ADMIN could reset a SUPER_ADMIN's
    // password and take over the highest-privilege account.
    if (target.role === "SUPER_ADMIN" && requester.role !== "SUPER_ADMIN") {
      return { success: false, message: "Não podes editar este utilizador." };
    }

    await updateAuthUser(userId, { password: newPassword });

    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao resetar a senha." };
  }
}

export async function updateUserRole(userId: string, newRole: Role) {
  try {
    const requester = await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    if (!ALLOWED_MANAGED_ROLES.includes(newRole) && requester.role !== "SUPER_ADMIN") {
      return { success: false, message: "Não podes atribuir essa role." };
    }

    const target = await getUserById(userId);
    if (!target) return { success: false, message: "Utilizador não encontrado." };

    if (target.role === "SUPER_ADMIN" && requester.role !== "SUPER_ADMIN") {
      return { success: false, message: "Não podes editar este utilizador." };
    }

    await updateUserDoc(userId, { role: newRole });

    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao actualizar a role." };
  }
}

export async function toggleUserStatus(userId: string) {
  try {
    const requester = await verifyRole(["SUPER_ADMIN", "ADMIN"]);

    if (userId === requester.userId) {
      return { success: false, message: "Não podes desativar a tua própria conta." };
    }

    const target = await getUserById(userId);
    if (!target) return { success: false, message: "Utilizador não encontrado." };

    if (target.role === "SUPER_ADMIN" && requester.role !== "SUPER_ADMIN") {
      return { success: false, message: "Não podes gerir este utilizador." };
    }

    const deactivate = target.deletedAt === null;

    await updateUserDoc(userId, { deletedAt: deactivate ? new Date() : null });
    await updateAuthUser(userId, { disabled: deactivate });

    return { success: true, isDeactivated: deactivate };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao mudar o status." };
  }
}

export async function deleteUser(userId: string) {
  try {
    const requester = await verifyRole(["SUPER_ADMIN"]);

    if (userId === requester.userId) {
      return { success: false, message: "Não podes apagar a tua própria conta." };
    }

    const target = await getUserById(userId);
    if (!target) return { success: false, message: "Utilizador não encontrado." };

    await deleteAuthUser(userId);
    await deleteUserDoc(userId);

    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    return { success: false, message: "Ocorreu um problema ao apagar o utilizador." };
  }
}

export async function updateProfile(data: {
  name?: string;
  email?: string;
  password?: string;
  avatarUrl?: string;
}) {
  try {
    const payload = await verifyAuth();
    const userId = payload.userId as string;

    const documentUpdate: Record<string, unknown> = {};
    if (data.name) documentUpdate.name = data.name;
    if (data.avatarUrl) documentUpdate.avatarUrl = data.avatarUrl;

    if (data.email) {
      const existing = await getUserByEmail(data.email);
      if (existing && existing.id !== userId) {
        return {
          success: false,
          message: "Este email já está em uso por outro utilizador.",
        };
      }
      documentUpdate.email = data.email.toLowerCase();
    }

    if (data.email || data.password || data.name) {
      await updateAuthUser(userId, {
        email: data.email,
        password: data.password,
        displayName: data.name,
      });
    }

    if (Object.keys(documentUpdate).length > 0) {
      await updateUserDoc(userId, documentUpdate);
    }

    return { success: true };
  } catch (error: any) {
    unstable_rethrow(error);
    console.error("updateProfile error:", error);
    return { success: false, message: "Ocorreu um erro ao atualizar o perfil." };
  }
}
