"use client";

import { useLanguage } from "@/app/context/language-context";
import { motion } from "framer-motion";

/**
 * Hero title.
 *
 * The `\n` embedded in `home.hero.title` (pt and en) marks a deliberate line
 * break, so the heading reads as two balanced lines instead of one long one:
 *
 *   Dicionário de
 *   Português de Angola.
 *
 * `whitespace-pre-line` turns that `\n` into a real break while still
 * collapsing any other whitespace. Keeping the break in the translation files
 * means each language decides where its own line falls — a hardcoded `<br />`
 * would force the same split onto every language.
 */
export function Title() {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      <h1 className="mb-6 whitespace-pre-line text-5xl leading-[1.15] font-bold text-black md:text-7xl md:leading-[1.05]">
        {t("home.hero.title")}
        <span className="text-red-500">.</span>
      </h1>

      <motion.div
        initial={{ x: "-150%" }}
        animate={{ x: "350%" }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
          repeatDelay: 1.5,
        }}
        className="absolute top-0 left-0 h-full w-1/4 rotate-15 bg-linear-to-r from-transparent via-white/70 to-transparent blur-md"
      />
    </div>
  );
}
