import { z } from "zod";

export const EditWordSchema = z.object({
  originalWord: z.string().min(1, "Palavra original é obrigatória"),
  word: z.string().min(1, "Palavra é obrigatória"),
  syllables: z.string().min(1, "Sílabas são obrigatórias"),
  author: z.string().min(1, "Autor é obrigatório"),
  "part-of-speech": z.string().min(1, "Classe gramatical é obrigatória"),
  means: z
    .array(z.string().min(1, "Significado não pode estar vazio"))
    .min(1, "Pelo menos um significado é obrigatório"),
  "english-meanings": z
    .array(z.string().min(1, "Tradução não pode estar vazia"))
    .min(1, "Pelo menos uma tradução é obrigatória"),
  examples: z
    .array(
      z.object({
        withKey: z.string().min(1, "Exemplo com palavra-chave é obrigatório"),
        withoutKey: z
          .string()
          .min(1, "Exemplo sem palavra-chave é obrigatório"),
        translation: z.string().min(1, "Tradução do exemplo é obrigatória"),
      }),
    )
    .min(1, "Pelo menos um exemplo é obrigatório"),
  audio: z
    .string()
    .url("URL do áudio deve ser válida")
    .min(1, "URL do áudio é obrigatória"),
  description: z.string().optional(),
  isSensitive: z.boolean().default(false),
});

export type EditWord = z.infer<typeof EditWordSchema>;
