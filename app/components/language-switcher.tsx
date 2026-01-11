"use client";

import { useLanguage } from "@/app/context/language-context";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 p-1">
      <button
        onClick={() => setLanguage("pt")}
        className={`rounded-full px-3 py-1 text-[10px] font-semibold transition-all md:text-xs ${
          language === "pt"
            ? "border border-gray-300 bg-white text-gray-900"
            : "border border-transparent text-gray-500 hover:text-gray-900"
        }`}
      >
        PT
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`rounded-full px-3 py-1 text-[10px] font-semibold transition-all md:text-xs ${
          language === "en"
            ? "border border-gray-300 bg-white text-gray-900"
            : "border border-transparent text-gray-500 hover:text-gray-900"
        }`}
      >
        EN
      </button>
    </div>
  );
}
