"use server";

import fs from "fs";
import path from "path";
import { EditWord, EditWordSchema } from "@/schemas/edit-word-schema";

export interface EditWordResult {
  success: boolean;
  message: string;
}

export async function editWord(data: EditWord): Promise<EditWordResult> {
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

    const updatedWord = {
      word: validatedData.word,
      syllables: validatedData.syllables,
      author: validatedData.author,
      "part-of-speech": validatedData["part-of-speech"],
      means: validatedData.means,
      "english-meanings": validatedData["english-meanings"],
      examples: validatedData.examples,
      audio: validatedData.audio,
      description: validatedData.description || "",
      isSensitive: validatedData.isSensitive,
    };

    wordsData.words[wordIndex] = updatedWord;

    fs.writeFileSync(
      wordsFilePath,
      JSON.stringify(wordsData, null, 2),
      "utf-8",
    );

    return {
      success: true,
      message: "Palavra atualizada com sucesso",
    };
  } catch (error) {
    console.error("Erro ao editar palavra:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
    };
  }
}
