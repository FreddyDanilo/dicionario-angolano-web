"use server";

import { readFile, writeFile } from "fs/promises";
import { join } from "path";
import type { AddWord } from "@/schemas/add-word-schema";
import type { Word } from "@/interfaces/word";

export async function addWord(data: AddWord) {
  const { AddWordSchema } = await import("@/schemas/add-word-schema");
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

    const newWord: Word = {
      word: data.word,
      syllables: data.syllables,
      means: data.means,
      author: data.author,
      description: data.description || "",
      "part-of-speech": data.partOfSpeech,
      "english-meanings": data.englishMeanings,
      audio: data.audio,
      isSensitive: data.isSensitive,
      examples: data.examples,
    };

    wordsData.words.push(newWord);

    wordsData.words.sort((a: Word, b: Word) => a.word.localeCompare(b.word));

    await writeFile(wordsFilePath, JSON.stringify(wordsData, null, 2), "utf8");

    return { success: true, message: "Palavra adicionada com sucesso!" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }

    return {
      success: false,
      message: "Erro interno do servidor. Tente novamente mais tarde.",
    };
  }
}
