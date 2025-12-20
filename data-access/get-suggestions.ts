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

export interface Suggestion {
  id: string;
  word: string;
  name: string;
  email: string | null;
  suggestion: string;
  status: "approved" | "discarded" | "pending";
  createdAt: Date;
}

export async function getSuggestions() {
  const snapshot = await db
    .collection("suggestions")
    .orderBy("createdAt", "desc")
    .get();

  const suggestions: Suggestion[] = snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      word: data.word,
      name: data.name,
      email: data.email || null,
      suggestion: data.suggestion,
      status: data.status || "pending",
      createdAt: data.createdAt.toDate(),
    };
  });

  return { suggestions };
}
