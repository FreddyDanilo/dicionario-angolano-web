import { cookies } from "next/headers";
import { verifyToken, type Role, type AuthPayload } from "./auth";
import { redirect } from "next/navigation";

export async function verifyAuth(): Promise<AuthPayload> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;
  if (!token) redirect("/login");
  const payload = await verifyToken(token);
  if (!payload) redirect("/login");

  return {
    ...payload,
    userId: (payload.userId || payload.sub) as string,
  } as AuthPayload;
}

export async function verifyRole(allowedRoles: Role[]): Promise<AuthPayload> {
  const payload = await verifyAuth();
  const role = payload.role;
  if (!allowedRoles.includes(role)) throw new Error("Sem permissão");
  return payload;
}
