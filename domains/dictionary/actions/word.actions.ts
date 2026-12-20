"use server";

import wordsSnapshot from "@/assets/database/words.json";
import { AddWord, EditWord, EditWordSchema } from "@/domains/dictionary/domain/word.schema";
import { Word } from "@/domains/dictionary/domain/word";
import { verifyRole } from "@/lib/auth-server";
import { getWordsSearched } from "@/domains/dictionary/data-access/word.queries";
import { unstable_rethrow } from "next/navigation";
import { createRevision } from "@/domains/dictionary/data-access/revision.repository";
import { ROLE_HIERARCHY } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { listDocuments, setDocument } from "@/lib/firebase/client";
import { revalidatePath } from "next/cache";

const WORD_OVERRIDES_COLLECTION = "word_overrides";

interface WordOverrideDoc {
  word: string;
  deleted?: boolean;
  data?: Word;
  updatedAt: string;
  updatedBy: string;
}

function normalizeWordKey(word: string): string {
  return word.trim().toLocaleLowerCase();
}

function toDocId(word: string): string {
  return encodeURIComponent(normalizeWordKey(word));
}

async function getEffectiveWordsMap(): Promise<Map<string, Word>> {
  const map = new Map<string, Word>();
  for (const entry of wordsSnapshot.words as Word[]) {
    map.set(normalizeWordKey(entry.word), entry);
  }

  const overrides = await listDocuments<WordOverrideDoc>(WORD_OVERRIDES_COLLECTION);
  for (const doc of overrides) {
    const key = normalizeWordKey(doc.word || decodeURIComponent(doc.id));
    if (doc.deleted) {
      map.delete(key);
    } else if (doc.data) {
      map.set(key, doc.data);
    }
  }

  return map;
}

function revalidateWordDashboard() {
  revalidatePath("/pt/dashboard/words");
  revalidatePath("/en/dashboard/words");
  revalidatePath("/pt/dashboard/revisions");
  revalidatePath("/en/dashboard/revisions");
}

export async function addWord(data: AddWord, bypassRevision = false) {
  const user = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR"]);
  if (!user) return { success: false, message: "Não autorizado" };

  const isAuthor = ROLE_HIERARCHY[user.role] === ROLE_HIERARCHY.AUTHOR;

  /*
   * SECURITY: `bypassRevision` is a client-supplied argument. It is only
   * honoured for EDITOR and above; for an AUTHOR it is ignored.
   */
  const canBypassRevision = bypassRevision && !isAuthor;

  const { AddWordSchema } = await import("@/domains/dictionary/domain/word.schema");
  AddWordSchema.parse(data);

  try {
    const wordsMap = await getEffectiveWordsMap();

    if (wordsMap.has(normalizeWordKey(data.word))) {
      throw new Error("Esta palavra já existe no dicionário");
    }

    if (isAuthor && !canBypassRevision) {
      await createRevision({
        word: data.word,
        payload: data as any,
        authorId: user.userId,
        status: "PENDING",
      });
      revalidateWordDashboard();
      return { success: true, message: "Palavra enviada para revisão com sucesso!" };
    }

    const newWord: Word = {
      word: data.word,
      syllables: data.syllables,
      meanings: data.meanings,
      author: data.author,
      description: data.description || "",
      partOfSpeech: data.partOfSpeech,
      englishMeanings: data.englishMeanings,
      audio: data.audio,
      isSensitive: data.isSensitive,
      examples: data.examples,
      synonyms: data.synonyms || [],
      antonyms: data.antonyms || [],
    };

    await setDocument<WordOverrideDoc>(
      WORD_OVERRIDES_COLLECTION,
      toDocId(newWord.word),
      {
        word: newWord.word,
        deleted: false,
        data: newWord,
        updatedAt: new Date().toISOString(),
        updatedBy: user.userId,
      },
    );

    if (!isAuthor && !bypassRevision) {
      await createRevision({
        word: data.word,
        payload: data as any,
        authorId: user.userId,
        status: "APPROVED",
      }).catch((e) => console.error("Error logging historical approval", e));
    }

    revalidateWordDashboard();
    return { success: true, message: "Palavra adicionada com sucesso!" };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }

    return {
      success: false,
      message: "Erro interno do servidor. Tente novamente mais tarde.",
    };
  }
}

export interface EditWordResult {
  success: boolean;
  message: string;
}

export async function editWord(
  data: EditWord,
  bypassRevision = false,
): Promise<EditWordResult> {
  const user = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR"]);
  if (!user) return { success: false, message: "Não autorizado" };

  const isAuthor = ROLE_HIERARCHY[user.role] === ROLE_HIERARCHY.AUTHOR;

  // SECURITY: see addWord - an AUTHOR can never bypass the revision queue.
  const canBypassRevision = bypassRevision && !isAuthor;

  try {
    const validatedData = EditWordSchema.parse(data);
    const wordsMap = await getEffectiveWordsMap();

    const originalKey = normalizeWordKey(validatedData.originalWord);
    const nextKey = normalizeWordKey(validatedData.word);

    if (!wordsMap.has(originalKey)) {
      return {
        success: false,
        message: "Palavra não encontrada",
      };
    }

    if (nextKey !== originalKey && wordsMap.has(nextKey)) {
      return {
        success: false,
        message: "Já existe uma palavra com este nome",
      };
    }

    if (isAuthor && !canBypassRevision) {
      await createRevision({
        word: validatedData.word,
        payload: { ...validatedData, isEdit: true } as any,
        authorId: user.userId,
        status: "PENDING",
      });
      revalidateWordDashboard();
      return { success: true, message: "Edição enviada para revisão com sucesso!" };
    }

    const updatedWord: Word = {
      word: validatedData.word,
      syllables: validatedData.syllables,
      author: validatedData.author,
      partOfSpeech: validatedData.partOfSpeech,
      meanings: validatedData.meanings,
      englishMeanings: validatedData.englishMeanings,
      examples: validatedData.examples,
      audio: validatedData.audio,
      description: validatedData.description || "",
      isSensitive: validatedData.isSensitive,
      synonyms: validatedData.synonyms || [],
      antonyms: validatedData.antonyms || [],
    };

    const nowIso = new Date().toISOString();

    if (nextKey !== originalKey) {
      await setDocument<WordOverrideDoc>(
        WORD_OVERRIDES_COLLECTION,
        toDocId(validatedData.originalWord),
        {
          word: validatedData.originalWord,
          deleted: true,
          updatedAt: nowIso,
          updatedBy: user.userId,
        },
      );
    }

    await setDocument<WordOverrideDoc>(
      WORD_OVERRIDES_COLLECTION,
      toDocId(updatedWord.word),
      {
        word: updatedWord.word,
        deleted: false,
        data: updatedWord,
        updatedAt: nowIso,
        updatedBy: user.userId,
      },
    );

    if (!isAuthor && !bypassRevision) {
      await createRevision({
        word: validatedData.word,
        payload: { ...validatedData, isEdit: true } as any,
        authorId: user.userId,
        status: "APPROVED",
      }).catch((e) => console.error("Error logging historical approval", e));
    }

    revalidateWordDashboard();
    return {
      success: true,
      message: "Palavra atualizada com sucesso",
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Erro ao editar palavra:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
    };
  }
}

export interface DeleteWordResult {
  success: boolean;
  message: string;
}

export async function deleteWord(
  wordToDelete: string,
): Promise<DeleteWordResult> {
  const user = await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);
  try {
    const wordsMap = await getEffectiveWordsMap();
    const targetKey = normalizeWordKey(wordToDelete);

    if (!wordsMap.has(targetKey)) {
      return {
        success: false,
        message: "Palavra não encontrada",
      };
    }

    await setDocument<WordOverrideDoc>(
      WORD_OVERRIDES_COLLECTION,
      toDocId(wordToDelete),
      {
        word: wordToDelete,
        deleted: true,
        updatedAt: new Date().toISOString(),
        updatedBy: user.userId,
      },
    );

    revalidateWordDashboard();
    return {
      success: true,
      message: "Palavra removida com sucesso",
    };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Erro ao remover palavra:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
    };
  }
}

export async function getSearchSuggestions(query: string) {
  if (typeof query !== "string" || query.length < 2) return [];

  // Public autocomplete endpoint: generous limit (interactive typing), but
  // bounded so it cannot be used to burn function invocations at will.
  const { ok } = await rateLimit("search-suggestions", {
    limit: 120,
    windowMs: 60_000,
  });
  if (!ok) return [];

  try {
    const { words } = getWordsSearched({ query: query.slice(0, 120) });

    return words.map((w) => w.word).slice(0, 8);
  } catch (error) {
    console.error("Error fetching search suggestions:", error);
    return [];
  }
}
