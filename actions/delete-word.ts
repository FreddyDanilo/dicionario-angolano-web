"use server";

import fs from "fs";
import path from "path";

export interface DeleteWordResult {
  success: boolean;
  message: string;
}

export async function deleteWord(
  wordToDelete: string,
): Promise<DeleteWordResult> {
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
    console.error("Erro ao remover palavra:", error);
    return {
      success: false,
      message: "Erro interno do servidor",
    };
  }
}
