"use server";

import { verifyRole } from "@/lib/auth-server";
import { listAllSubscribers } from "@/domains/newsletter/data-access/newsletter.repository";

export async function getNewsletterSubscribers(
  params: {
    page?: number;
    limit?: number;
    q?: string;
    status?: string;
  } = {},
) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  const { page = 1, limit = 20, q = "", status = "all" } = params;

  try {
    const all = await listAllSubscribers();

    const filtered = all.filter((subscriber) => {
      if (q && !subscriber.email.toLowerCase().includes(q.toLowerCase())) {
        return false;
      }

      if (status === "INEXISTENTE") return subscriber.deletedAt !== null;
      if (status === "ATIVADO") {
        return subscriber.deletedAt === null && subscriber.status === "activated";
      }
      if (status === "DESATIVADO") {
        return subscriber.deletedAt === null && subscriber.status === "deactivated";
      }

      return true;
    });

    const start = (page - 1) * limit;

    return {
      success: true,
      subscribers: filtered.slice(start, start + limit),
      total: filtered.length,
    };
  } catch (error) {
    console.error("Error fetching newsletter subscribers:", error);
    return { success: false, message: "Erro ao buscar assinantes.", total: 0 };
  }
}
