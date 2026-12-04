"use server";

import {
  getRevision,
  listRevisions,
  updateRevision,
} from "@/domains/dictionary/data-access/revision.repository";
import { verifyRole } from "@/lib/auth-server";
import { unstable_rethrow } from "next/navigation";
import { addWord, editWord } from "./word.actions";
import { AddWordSchema, EditWordSchema } from "../domain/word.schema";

export async function listPendingRevisions() {
  await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

  try {
    const revisions = await listRevisions("PENDING");
    return { success: true, revisions };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error listing revisions:", error);
    return { success: false, revisions: [] };
  }
}

export async function approveRevision(revisionId: string, isEdit: boolean) {
  const user = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);
  if (!user) return { success: false, message: "Não autorizado" };

  try {
    const revision = await getRevision(revisionId);

    if (!revision || revision.status !== "PENDING") {
      return { success: false, message: "Revisão não encontrada ou já processada" };
    }

    const payload = revision.payload as any;

    if (isEdit) {

      const result = await editWord(payload, true);
      if (!result.success) return result;
    } else {

      const result = await addWord(payload, true);
      if (!result.success) return result;
    }

    await updateRevision(revisionId, { status: "APPROVED" });

    return { success: true, message: "Palavra aprovada e adicionada ao dicionário!" };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error approving revision:", error);
    return { success: false, message: "Erro ao aprovar revisão" };
  }
}

export async function rejectRevision(revisionId: string, comments: string) {
  await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

  try {
    await updateRevision(revisionId, { status: "REJECTED", comments });

    return { success: true, message: "Revisão rejeitada com sucesso." };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error rejecting revision:", error);
    return { success: false, message: "Erro ao rejeitar revisão" };
  }
}
