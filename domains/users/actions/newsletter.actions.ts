"use server";

import { verifyRole } from "@/lib/auth-server";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getSubscriber,
  listAllSubscribers,
  listSubscribers as listActiveSubscribers,
  removeSubscriber,
  updateSubscriber,
} from "@/domains/newsletter/data-access/newsletter.repository";

const emailSchema = z.string().trim().toLowerCase().email();

export async function sendNewsletter(data: { subject: string; content: string }) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  try {
    if (!data.subject || !data.content) {
      return { success: false, message: "Assunto e conteúdo são obrigatórios." };
    }

    const subscribersCount = (await listActiveSubscribers()).filter(
      (subscriber) => subscriber.status === "activated",
    ).length;

    console.log(`Simulated sending newsletter to ${subscribersCount} subscribers.`);
    console.log(`Subject: ${data.subject}`);
    console.log(`Content length: ${data.content.length} chars`);

    return {
      success: true,
      message: `Newsletter agendada com sucesso para ${subscribersCount} subscritores ativos!`,
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error sending newsletter:", error);
    return { success: false, message: "Ocorreu um erro ao enviar a newsletter." };
  }
}

export async function listSubscribers() {
  await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

  try {
    const subscribers = await listAllSubscribers();
    return { success: true, subscribers };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error listing subscribers:", error);
    return { success: false, subscribers: [] };
  }
}

export async function deleteSubscriber(email: string) {
  await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

  try {
    await removeSubscriber(email);
    return { success: true, message: "Subscritor apagado com sucesso!" };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error deleting subscriber:", error);
    return { success: false, message: "Erro ao apagar subscritor." };
  }
}

/**
 * Public unsubscribe endpoint.
 *
 * SECURITY: previously validated the address with only `email.includes("@")`
 * and then HARD-DELETED the matching subscriber row. That is broken access
 * control: anyone who knows or guesses an address could permanently destroy
 * another person's subscription.
 *
 * It is now rate-limited, strictly validated, and performs a reversible
 * soft-delete (status) instead of destroying the record.
 */
export async function unsubscribe(email: string) {
  try {
    await checkRateLimit("unsubscribe", { limit: 5, windowMs: 60_000 });

    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      return { success: false, message: "E-mail inválido." };
    }

    const sub = await getSubscriber(parsed.data);

    if (!sub) {
      // Do not leak whether an address is subscribed.
      return { success: true, message: "A tua subscrição foi cancelada." };
    }

    await updateSubscriber(parsed.data, { status: "deactivated" });

    return {
      success: true,
      message: "A tua subscrição foi cancelada com sucesso.",
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error unsubscribing:", error);
    return { success: false, message: "Ocorreu um erro ao cancelar a subscrição." };
  }
}
