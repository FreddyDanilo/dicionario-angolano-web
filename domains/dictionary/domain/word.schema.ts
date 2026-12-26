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
  meanings: z
    .array(
      z.string().min(3, "Cada significado deve ter pelo menos 3 caracteres"),
    )
    .min(1, "Pelo menos um significado é obrigatório")
    .max(10, "Máximo de 10 significados permitidos"),
  author: z
    .array(
      z.string().min(3, "O nome do autor deve ter pelo menos 3 caracteres").max(100, "O nome do autor deve ter no máximo 100 caracteres")
    )
    .min(1, "Pelo menos um autor é obrigatório"),
  description: z
    .string()
    .max(500, "A descrição deve ter no máximo 500 caracteres"),
  englishDescription: z
    .string()
    .max(500, "A descrição em inglês deve ter no máximo 500 caracteres")
    .optional(),
  partOfSpeech: z
    .array(
      z.string().min(3, "A classe gramatical deve ter pelo menos 3 caracteres").max(50, "A classe gramatical deve ter no máximo 50 caracteres")
    )
    .min(1, "Pelo menos uma classe gramatical é obrigatória"),
  englishMeanings: z
    .array(z.string().min(2, "Cada tradução deve ter pelo menos 2 caracteres"))
    .min(1, "Pelo menos uma tradução é obrigatória")
    .max(10, "Máximo de 10 traduções permitidas"),
  audio: z.string(),
  isSensitive: z.boolean().default(false),
  examples: z
    .array(
      z.object({
        angolan: z
          .string()
          .min(5, "O exemplo em calão/angolano deve ter pelo menos 5 caracteres"),
        portuguese: z
          .string()
          .min(5, "O exemplo em português deve ter pelo menos 5 caracteres"),
        english: z
          .string()
          .min(5, "A tradução em inglês deve ter pelo menos 5 caracteres"),
      }),
    )
    .min(1, "Pelo menos um exemplo é obrigatório")
    .max(5, "Máximo de 5 exemplos permitidos"),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
});
export type AddWord = z.infer<typeof AddWordSchema>;
export const EditWordSchema = z.object({
  originalWord: z.string().min(1, "Palavra original é obrigatória"),
  word: z.string().min(1, "Palavra é obrigatória"),
  syllables: z.string().min(1, "Sílabas são obrigatórias"),
  author: z
    .array(z.string().min(1, "Autor é obrigatório"))
    .min(1, "Pelo menos um autor é obrigatório"),
  partOfSpeech: z
    .array(z.string().min(1, "Classe gramatical é obrigatória"))
    .min(1, "Pelo menos uma classe gramatical é obrigatória"),
  meanings: z
    .array(z.string().min(1, "Significado não pode estar vazio"))
    .min(1, "Pelo menos um significado é obrigatório"),
  englishMeanings: z
    .array(z.string().min(1, "Tradução não pode estar vazia"))
    .min(1, "Pelo menos uma tradução é obrigatória"),
  examples: z
    .array(
      z.object({
        angolan: z.string().min(1, "Exemplo em angolano é obrigatório"),
        portuguese: z
          .string()
          .min(1, "Exemplo em português é obrigatório"),
        english: z.string().min(1, "Tradução do exemplo é obrigatória"),
      }),
    )
    .min(1, "Pelo menos um exemplo é obrigatório"),
  audio: z.string(),
  description: z.string(),
  englishDescription: z.string().optional(),
  isSensitive: z.boolean().default(false),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
});
export type EditWord = z.infer<typeof EditWordSchema>;
