"use server";

import { suggestionSchema } from "@/schemas/suggestion-schema";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getApps } from "firebase-admin/app";

if (getApps().length === 0) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

const db = getFirestore();

export async function sendSuggestion(data: unknown) {
  const result = suggestionSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  const { word, name, email, suggestion } = result.data;

  await db.collection("suggestion").add({
    word,
    name,
    email: email || null,
    suggestion,
    createdAt: new Date(),
  });
}
