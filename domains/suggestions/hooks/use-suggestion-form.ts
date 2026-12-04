import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SuggestionFormData,
  suggestionSchema,
} from "@/domains/suggestions/domain/suggestion-schema";
import { sendSuggestion } from "@/domains/suggestions/actions/suggestion.actions";
import { useState } from "react";

export function useSuggestionForm(defaultWord: string) {
  const form = useForm<SuggestionFormData>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: { word: defaultWord },
  });

  const [isPending, setIsPending] = useState(false);

  const handleSuggestionSubmit = async (data: SuggestionFormData) => {
    setIsPending(true);
    try {
      await sendSuggestion(data);
      form.reset({ word: defaultWord, email: "", name: "", suggestion: "" });
      console.log("Sugestão enviada com sucesso");
    } catch (error) {
      console.error("Erro ao enviar sugestão:", error);
      throw error;
    } finally {
      setIsPending(false);
    }
  };

  return { ...form, handleSuggestionSubmit, isPending };
}
