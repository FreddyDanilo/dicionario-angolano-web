import { addWord } from "@/domains/dictionary/actions/word.actions";
import { AddWord } from "@/domains/dictionary/domain/word.schema";
import { useState } from "react";

export function useWordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleWordFormSubmit = async (data: AddWord) => {
    setIsLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const result = await addWord(data);

      if (result.success) {
        setSuccessMessage(result.message);
        setTimeout(() => {
          setSuccessMessage(null);
        }, 3000);
      } else {
        setErrorMessage(result.message);
      }
    } catch (error) {
      console.error("Erro ao adicionar palavra:", error);
      setErrorMessage("Erro interno do servidor. Tente novamente mais tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  return {
    isLoading,
    successMessage,
    errorMessage,
    handleWordFormSubmit,
    clearMessages,
  };
}
