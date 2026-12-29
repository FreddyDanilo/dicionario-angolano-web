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

const RESEND_EMAILS_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_NEWSLETTER_FROM_EMAIL =
  "Dicionário Angolano <newsletter@dicionarioangolano.com>";
const NEWSLETTER_BATCH_SIZE = 10;

export async function sendNewsletter(data: { subject: string; content: string }) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  try {
    if (!data.subject || !data.content) {
      return { success: false, message: "Assunto e conteúdo são obrigatórios." };
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey) {
      return {
        success: false,
        message: "Newsletter email provider is not configured (missing RESEND_API_KEY)",
      };
    }

    const fromEmail =
      process.env.NEWSLETTER_FROM_EMAIL?.trim() || DEFAULT_NEWSLETTER_FROM_EMAIL;

    const activeSubscribers = (await listActiveSubscribers()).filter(
      (subscriber) => subscriber.status === "activated",
    );

    if (activeSubscribers.length === 0) {
      return {
        success: true,
        message: "Não existem subscritores ativos para envio.",
      };
    }

    let sentCount = 0;
    let failedCount = 0;

    for (let i = 0; i < activeSubscribers.length; i += NEWSLETTER_BATCH_SIZE) {
      const batch = activeSubscribers.slice(i, i + NEWSLETTER_BATCH_SIZE);
      const results = await Promise.allSettled(
        batch.map(async (subscriber) => {
          const response = await fetch(RESEND_EMAILS_ENDPOINT, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [subscriber.email],
              subject: data.subject,
              html: data.content,
            }),
          });

          if (!response.ok) {
            const errorBody = await response.text().catch(() => "");
            throw new Error(
              `Resend API error ${response.status}${errorBody ? `: ${errorBody}` : ""}`,
            );
          }
        }),
      );

      for (const result of results) {
        if (result.status === "fulfilled") {
          sentCount += 1;
        } else {
          failedCount += 1;
          console.error("Failed to send newsletter email:", result.reason);
        }
      }
    }

    if (failedCount > 0) {
      return {
        success: false,
        message: `Newsletter enviada para ${sentCount} de ${activeSubscribers.length} subscritores (${failedCount} falharam).`,
      };
    }

    return {
      success: true,
      message: `Newsletter enviada com sucesso para ${sentCount} subscritores ativos!`,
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
