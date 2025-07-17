"use client";

import { useState } from "react";
import { deleteWord } from "@/actions/delete-word";

export function useWordsManagement() {
  const [isDeleting, setIsDeleting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDeleteWord = async (word: string) => {
    if (
      !confirm(
        `Tem certeza que deseja remover a palavra "${word}"? Esta ação não pode ser desfeita.`,
      )
    ) {
      return false;
    }

    setIsDeleting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const result = await deleteWord(word);

      if (result.success) {
        setSuccessMessage(result.message);
        // Recarregar a página após 1 segundo para mostrar as mudanças
        setTimeout(() => {
          window.location.reload();
        }, 1000);
        return true;
      } else {
        setErrorMessage(result.message);
        return false;
      }
    } catch (error) {
      console.error("Erro ao deletar palavra:", error);
      setErrorMessage("Erro inesperado ao remover palavra");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  const clearMessages = () => {
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  return {
    handleDeleteWord,
    isDeleting,
    successMessage,
    errorMessage,
    clearMessages,
  };
}
