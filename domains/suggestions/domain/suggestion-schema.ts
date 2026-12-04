import { z } from "zod";

export const suggestionSchema = z.object({
  word: z.string().min(1, "Palavra é obrigatória"),
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido"),
  suggestion: z
    .string()
    .refine(
      (value) => value.trim().split(/\s+/).length >= 10,
      "A sugestão deve ter pelo menos 10 palavras",
    ),
});

export type SuggestionFormData = z.infer<typeof suggestionSchema>;
