import { en } from "./i18n/en";
import { pt } from "./i18n/pt";

export type Language = "pt" | "en";

export const translations = { pt, en } as const;
