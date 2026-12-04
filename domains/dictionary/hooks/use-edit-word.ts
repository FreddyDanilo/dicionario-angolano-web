import { useState } from "react";
import { editWord } from "@/domains/dictionary/actions/word.actions";
import { EditWord } from "@/domains/dictionary/domain/word.schema";

export function useEditWord() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEditWord = async (data: EditWord) => {
    setIsLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const result = await editWord(data);

      if (result.success) {
        setSuccessMessage(result.message);
        return true;
      } else {
        setErrorMessage(result.message);
        return false;
      }
    } catch (error) {
      console.error("Erro ao editar palavra:", error);
      setErrorMessage("Erro inesperado ao editar palavra");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  return {
    handleEditWord,
    isLoading,
    successMessage,
    errorMessage,
    clearMessages,
  };
}
