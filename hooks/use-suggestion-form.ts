import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SuggestionFormData,
  suggestionSchema,
} from "@/schemas/suggestion-schema";
import { useTransition } from "react";
import { sendSuggestion } from "@/actions/send-suggestion";

export function useSuggestionForm(defaultWord: string) {
  const form = useForm<SuggestionFormData>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: { word: defaultWord },
  });

  const [isPending, startTransition] = useTransition();

  const handleSuggestionSubmit = (data: SuggestionFormData) => {
    startTransition(async () => {
      try {
        await sendSuggestion(data);
        form.reset({ word: defaultWord });
        console.log("Sugestão enviada com sucesso");
      } catch (error) {
        console.error("Erro ao enviar sugestão:", error);
      }
    });
  };

  return {
    ...form,
    handleSuggestionSubmit,
    isPending,
  };
}
