import { z } from "zod";

const countWords = (str: string): number =>
  str.split(/\s+/).filter(Boolean).length;

export const UpsertPostSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(5, "O título precisa ter no mínimo 5 caracteres"),
  coverUrl: z.string(),
  resume: z
    .string()
    .min(5, "O resumo precisa ter no mínimo 50 caracteres")
    .max(250, "O resumo deve ter no mínimo 250 caracteres"),
  content: z.string().refine((val) => countWords(val) >= 200, {
    message: "O conteúdo deve ter pelo menos 200 palavras",
  }),
  slug: z.string(),
  author: z.string().min(3, "O nome do autor deve ter pelo menos 3 caracteres"),
  categories: z
    .array(z.number())
    .min(1, "Pelo menos uma categoria é obrigatória"),
});

export type UpsertPost = z.infer<typeof UpsertPostSchema>;
