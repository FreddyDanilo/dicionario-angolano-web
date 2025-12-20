"use server";

import {
  initializeApp,
  cert,
  getApps,
  ServiceAccount,
} from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import serviceAccount from "@/angolino-app-83d2c-firebase-adminsdk-8qlyp-779a1cd13e.json";
import { revalidatePath } from "next/cache";

if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
  });
}

const db = getFirestore();

export async function updateSuggestionStatus(
  id: string,
  status: "approved" | "discarded",
) {
  try {
    await db.collection("suggestions").doc(id).update({
      status,
    });
    revalidatePath("/dashboard/suggestions");
    return { success: true };
  } catch (error) {
    console.error("Error updating suggestion status:", error);
    return { success: false, message: "Falha ao atualizar status" };
  }
}
