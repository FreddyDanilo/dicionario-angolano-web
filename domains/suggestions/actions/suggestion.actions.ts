"use server";

import { checkRateLimit } from "@/lib/rate-limit";
import { suggestionSchema } from "@/domains/suggestions/domain/suggestion-schema";
import {
  createSuggestion,
  updateSuggestion,
} from "@/domains/suggestions/data-access/suggestion.repository";
import { revalidatePath } from "next/cache";
import { verifyRole } from "@/lib/auth-server";
import { unstable_rethrow } from "next/navigation";

export async function sendSuggestion(data: unknown) {
  await checkRateLimit("suggestion");
  const result = suggestionSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  const { word, name, email, suggestion } = result.data;

  await createSuggestion({
    word,
    name,
    email: email || null,
    suggestion,
  });
}
export async function updateSuggestionStatus(
  id: string,
  status: "PENDING" | "APPROVED" | "DISCARDED",
) {
  await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

  try {
    await updateSuggestion(id, { status });
    revalidatePath("/pt/dashboard/suggestions");
    revalidatePath("/en/dashboard/suggestions");
    return { success: true };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error updating suggestion status:", error);
    return { success: false, message: "Falha ao atualizar status" };
  }
}
