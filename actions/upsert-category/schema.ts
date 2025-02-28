import { z } from "zod";

export const UpsertCategorySchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(2, "O nome da categoria deve ter pelo menos 2 caracteres"),
  slug: z.string(),
  color: z.string().min(3, "A cor deve ter pelo menos 3 caracteres"),
});

export type UpsertCategory = z.infer<typeof UpsertCategorySchema>;
