"use server";

import { z } from "zod";
import {
  initializeApp,
  cert,
  getApps,
  ServiceAccount,
} from "firebase-admin/app";
import {
  getFirestore,
  DocumentSnapshot,
  QuerySnapshot,
} from "firebase-admin/firestore";
import serviceAccount from "@/angolino-app-83d2c-firebase-adminsdk-8qlyp-779a1cd13e.json";

if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
  });
}

const db = getFirestore();

const subscribeSchema = z.object({
  email: z.string().email("Por favor, insira um e-mail válido."),
});

interface NewsletterSubscription {
  email: string;
  status: "activated" | "deactivated";
  createdAt: Date;
}

export async function subscribeToNewsletter(data: unknown): Promise<void> {
  const result = subscribeSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  const { email } = result.data;

  try {
    const snapshot: QuerySnapshot = await db
      .collection("newsletterSubscriptions")
      .where("email", "==", email)
      .get();

    if (!snapshot.empty) {
      const doc: DocumentSnapshot = snapshot.docs[0];
      const docData = doc.data() as NewsletterSubscription;

      if (docData.status === "deactivated") {
        await db.collection("newsletterSubscriptions").doc(doc.id).update({
          status: "activated",
        });
        console.log("E-mail reativado com sucesso.");
      } else if (docData.status === "activated") {
        console.log("E-mail já está ativado.");
      }
      return;
    }

    await db.collection("newsletterSubscriptions").add({
      email,
      status: "activated",
      createdAt: new Date(),
    });
    console.log("Novo e-mail cadastrado com sucesso.");
  } catch (error: unknown) {
    console.log({ error });
    throw new Error("Ocorreu um erro ao tentar se inscrever.");
  }
}
