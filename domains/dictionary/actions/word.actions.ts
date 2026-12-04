"use server";

import { readFile, writeFile } from "fs/promises";
import path, { join } from "path";
import { AddWord } from "@/domains/dictionary/domain/word.schema";
import { Word } from "@/domains/dictionary/domain/word";
import { verifyRole } from "@/lib/auth-server";
import fs from "fs";
import { EditWord, EditWordSchema } from "@/domains/dictionary/domain/word.schema";
import { getWordsSearched } from "@/domains/dictionary/data-access/word.queries";
import { unstable_rethrow } from "next/navigation";
import { createRevision } from "@/domains/dictionary/data-access/revision.repository";
import { ROLE_HIERARCHY } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export async function addWord(data: AddWord, bypassRevision = false) {
  const user = await verifyRole(['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'AUTHOR']);
  if (!user) return { success: false, message: "Não autorizado" };

  const isAuthor = ROLE_HIERARCHY[user.role] === ROLE_HIERARCHY.AUTHOR;

  /*
   * SECURITY: `bypassRevision` is a client-supplied argument. It used to let an
   * AUTHOR skip the review queue entirely and write straight into
   * assets/database/words.json. The flag is now only honoured for EDITOR and
   * above; for an AUTHOR it is ignored. `approveRevision` still works because
   * it is already restricted to EDITOR+ callers.
   */
  const canBypassRevision = bypassRevision && !isAuthor;

  const { AddWordSchema } = await import("@/domains/dictionary/domain/word.schema");
  AddWordSchema.parse(data);

  try {
    const wordsFilePath = join(
      process.cwd(),
      "assets",
      "database",
      "words.json",
    );

    const fileContent = await readFile(wordsFilePath, "utf8");
    const wordsData = JSON.parse(fileContent);

    const wordExists = wordsData.words.some(
      (word: Word) => word.word.toLowerCase() === data.word.toLowerCase(),
    );

    if (wordExists) {
      throw new Error("Esta palavra já existe no dicionário");
    }

    if (isAuthor && !canBypassRevision) {

      await createRevision({
        word: data.word,
        payload: data as any,
        authorId: user.userId,
        status: "PENDING",
      });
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

    wordsData.words.push(newWord);

    wordsData.words.sort((a: Word, b: Word) => a.word.localeCompare(b.word));

    await writeFile(wordsFilePath, JSON.stringify(wordsData, null, 2), "utf8");

    if (!isAuthor && !bypassRevision) {

      await createRevision({
        word: data.word,
        payload: data as any,
        authorId: user.userId,
        status: "APPROVED",
      }).catch((e) => console.error("Error logging historical approval", e));
    }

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
export async function editWord(data: EditWord, bypassRevision = false): Promise<EditWordResult> {
  const user = await verifyRole(['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'AUTHOR']);
  if (!user) return { success: false, message: "Não autorizado" };

  const isAuthor = ROLE_HIERARCHY[user.role] === ROLE_HIERARCHY.AUTHOR;

  // SECURITY: see addWord — an AUTHOR can never bypass the revision queue.
  const canBypassRevision = bypassRevision && !isAuthor;

  try {
    const validatedData = EditWordSchema.parse(data);

    const wordsFilePath = path.join(
      process.cwd(),
      "assets",
      "database",
      "words.json",
    );

    if (!fs.existsSync(wordsFilePath)) {
      return {
        success: false,
        message: "Arquivo de palavras não encontrado",
      };
    }

    const fileContent = fs.readFileSync(wordsFilePath, "utf-8");
    const wordsData = JSON.parse(fileContent);

    if (!wordsData.words || !Array.isArray(wordsData.words)) {
      return {
        success: false,
        message: "Estrutura do arquivo de palavras inválida",
      };
    }

    const wordIndex = wordsData.words.findIndex(
      (word: { word: string }) => word.word === validatedData.originalWord,
    );

    if (wordIndex === -1) {
      return {
        success: false,
        message: "Palavra não encontrada",
      };
    }

    if (validatedData.word !== validatedData.originalWord) {
      const existingWord = wordsData.words.find(
        (word: { word: string }) => word.word === validatedData.word,
      );
      if (existingWord) {
        return {
          success: false,
          message: "Já existe uma palavra com este nome",
        };
      }
    }

    if (isAuthor && !canBypassRevision) {

      await createRevision({
        word: validatedData.word,
        payload: { ...validatedData, isEdit: true } as any,
        authorId: user.userId,
        status: "PENDING",
      });
      return { success: true, message: "Edição enviada para revisão com sucesso!" };
    }

    const updatedWord = {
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

    wordsData.words[wordIndex] = updatedWord;

    fs.writeFileSync(
      wordsFilePath,
      JSON.stringify(wordsData, null, 2),
      "utf-8",
    );

    if (!isAuthor && !bypassRevision) {

      await createRevision({
        word: validatedData.word,
        payload: { ...validatedData, isEdit: true } as any,
        authorId: user.userId,
        status: "APPROVED",
      }).catch((e) => console.error("Error logging historical approval", e));
    }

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
  await verifyRole(['SUPER_ADMIN', 'ADMIN', 'EDITOR']);
  try {
    const wordsFilePath = path.join(
      process.cwd(),
      "assets",
      "database",
      "words.json",
    );

    if (!fs.existsSync(wordsFilePath)) {
      return {
        success: false,
        message: "Arquivo de palavras não encontrado",
      };
    }

    const fileContent = fs.readFileSync(wordsFilePath, "utf-8");
    const data = JSON.parse(fileContent);

    if (!data.words || !Array.isArray(data.words)) {
      return {
        success: false,
        message: "Estrutura do arquivo de palavras inválida",
      };
    }

    const wordIndex = data.words.findIndex(
      (word: { word: string }) => word.word === wordToDelete,
    );

    if (wordIndex === -1) {
      return {
        success: false,
        message: "Palavra não encontrada",
      };
    }

    data.words.splice(wordIndex, 1);

    fs.writeFileSync(wordsFilePath, JSON.stringify(data, null, 2), "utf-8");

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
