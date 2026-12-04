import { verifyRole } from "@/lib/auth-server";
import { cache } from "react";
import { listSubscribers } from "./newsletter.repository";

/*
 * Admin-only read of the subscriber list. The collection is small (tens of
 * documents), so one query plus an in-memory sort is cheaper than paginating
 * with a cursor on every dashboard visit.
 */

export const getNewsletterSubscribers = cache(async () => {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  try {
    const subscribers = await listSubscribers();

    return { subscribers, success: true };
  } catch (error) {
    console.error("Error fetching newsletter subscribers:", error);
    return { subscribers: [], success: false, message: "Erro ao buscar subscritores" };
  }
});
