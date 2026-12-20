"use server";

import { checkRateLimit } from "@/lib/rate-limit";
import { z } from "zod";
import { verifyRole } from "@/lib/auth-server";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { NEWSLETTER_ENABLED } from "@/shared/constants/features";
import {
  createSubscriber,
  getSubscriber,
  removeSubscriber,
  updateSubscriber,
} from "@/domains/newsletter/data-access/newsletter.repository";

const subscribeSchema = z.object({
  email: z.string().email("Por favor, insira um e-mail válido."),
});

export async function subscribeToNewsletter(data: unknown): Promise<void> {
  /*
   * Server actions are public POST endpoints: hiding the form is not enough,
   * a stale page or a script could still replay the request. While the signup
   * is paused nothing may reach the subscribers collection.
   */
  if (!NEWSLETTER_ENABLED) {
    throw new Error("As inscrições na newsletter estão temporariamente desativadas.");
  }

  await checkRateLimit("newsletter");
  const result = subscribeSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  const { email } = result.data;

  try {
    const existingSubscription = await getSubscriber(email);

    if (existingSubscription) {
      if (existingSubscription.status === "deactivated") {
        await updateSubscriber(email, { status: "activated", deletedAt: null });
        console.log("E-mail reativado com sucesso.");
      } else if (existingSubscription.status === "activated") {
        console.log("E-mail já está ativado.");
      }
      return;
    }

    await createSubscriber(email, { status: "activated" });
    console.log("Novo e-mail cadastrado com sucesso.");
  } catch (error: unknown) {
    unstable_rethrow(error);
    console.log({ error });
    throw new Error("Ocorreu um erro ao tentar se inscrever.");
  }
}

export async function updateNewsletterSubscriber(
  id: string,
  data: { status?: "activated" | "deactivated"; deleted?: boolean },
) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  try {
    if (data.deleted) {
      await updateSubscriber(id, { deletedAt: new Date() });
      revalidatePath("/pt/dashboard/newsletter");
      revalidatePath("/en/dashboard/newsletter");
      return { success: true, message: "Assinante removido com sucesso." };
    }

    if (data.status) {
      await updateSubscriber(id, { status: data.status, deletedAt: null });
      revalidatePath("/pt/dashboard/newsletter");
      revalidatePath("/en/dashboard/newsletter");
      return { success: true, message: `Status atualizado para ${data.status}.` };
    }

    return { success: false, message: "Nenhuma alteração fornecida." };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error updating newsletter subscriber:", error);
    return { success: false, message: "Erro ao atualizar assinante." };
  }
}

export async function deleteSubscriberPermanent(id: string) {
  await verifyRole(["SUPER_ADMIN", "ADMIN"]);

  try {
    await removeSubscriber(id);
    revalidatePath("/pt/dashboard/newsletter");
    revalidatePath("/en/dashboard/newsletter");
    return { success: true, message: "Assinante apagado permanentemente." };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error deleting newsletter subscriber:", error);
    return { success: false, message: "Erro ao apagar assinante." };
  }
}

const unsubscribeEmailSchema = z.string().trim().toLowerCase().email();

/**
 * Public unsubscribe endpoint.
 *
 * SECURITY: previously hard-deleted a subscriber row based on an
 * unvalidated, unrate-limited email address. Now rate-limited, strictly
 * validated and reversible.
 */
export async function unsubscribeNewsletter(email: string) {
  try {
    await checkRateLimit("unsubscribe-newsletter", {
      limit: 5,
      windowMs: 60_000,
    });

    const parsed = unsubscribeEmailSchema.safeParse(email);
    if (!parsed.success) {
      return { success: false, message: "E-mail inválido." };
    }

    const existingSubscription = await getSubscriber(parsed.data);

    if (!existingSubscription) {
      // Do not leak whether an address is subscribed.
      return { success: true, message: "Subscrição cancelada." };
    }

    await updateSubscriber(parsed.data, { status: "deactivated" });

    return {
      success: true,
      message: "A tua subscrição foi cancelada com sucesso.",
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error unsubscribing:", error);
    return { success: false, message: "Ocorreu um erro ao tentar remover o seu e-mail." };
  }
}
