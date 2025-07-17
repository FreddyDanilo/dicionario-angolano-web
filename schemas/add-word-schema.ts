import { z } from "zod";

export const AddWordSchema = z.object({
  word: z
    .string()
    .min(2, "A palavra deve ter pelo menos 2 caracteres")
    .max(100, "A palavra deve ter no máximo 100 caracteres"),
  syllables: z
    .string()
    .min(2, "As sílabas devem ter pelo menos 2 caracteres")
    .max(200, "As sílabas devem ter no máximo 200 caracteres"),
  means: z
    .array(
      z.string().min(3, "Cada significado deve ter pelo menos 3 caracteres"),
    )
    .min(1, "Pelo menos um significado é obrigatório")
    .max(10, "Máximo de 10 significados permitidos"),
  author: z
    .string()
    .min(3, "O nome do autor deve ter pelo menos 3 caracteres")
    .max(100, "O nome do autor deve ter no máximo 100 caracteres"),
  description: z
    .string()
    .max(500, "A descrição deve ter no máximo 500 caracteres")
    .optional(),
  partOfSpeech: z
    .string()
    .min(3, "A classe gramatical deve ter pelo menos 3 caracteres")
    .max(50, "A classe gramatical deve ter no máximo 50 caracteres"),
  englishMeanings: z
    .array(z.string().min(2, "Cada tradução deve ter pelo menos 2 caracteres"))
    .min(1, "Pelo menos uma tradução é obrigatória")
    .max(10, "Máximo de 10 traduções permitidas"),
  audio: z.string().min(5, "A URL do áudio deve ter pelo menos 5 caracteres"),
  isSensitive: z.boolean().default(false),
  examples: z
    .array(
      z.object({
        withKey: z
          .string()
          .min(5, "O exemplo deve ter pelo menos 5 caracteres"),
        withoutKey: z
          .string()
          .min(5, "O exemplo deve ter pelo menos 5 caracteres"),
        translation: z
          .string()
          .min(5, "A tradução deve ter pelo menos 5 caracteres"),
      }),
    )
    .min(1, "Pelo menos um exemplo é obrigatório")
    .max(5, "Máximo de 5 exemplos permitidos"),
});

export type AddWord = z.infer<typeof AddWordSchema>;
