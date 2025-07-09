"use server";

import { suggestionSchema } from "@/schemas/suggestion-schema";
import {
  initializeApp,
  cert,
  getApps,
  ServiceAccount,
} from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import serviceAccount from "@/angolino-app-83d2c-firebase-adminsdk-8qlyp-779a1cd13e.json";

if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
  });
}

const db = getFirestore();

export async function sendSuggestion(data: unknown) {
  const result = suggestionSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  const { word, name, email, suggestion } = result.data;

  await db.collection("suggestions").add({
    word,
    name,
    email: email || null,
    suggestion,
    createdAt: new Date(),
  });
}
