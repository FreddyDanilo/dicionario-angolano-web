"use client";

import { useLanguage } from "@/app/context/language-context";
import {
  BookOpenIcon,
  FilterIcon,
  LightbulbIcon,
  SearchIcon,
} from "lucide-react";

export function SearchTips() {
  const { t } = useLanguage();
  const tips = [
    {
      icon: SearchIcon,
      title: t("search.tips.items.0"), 
      description:
        "Nosso sistema encontra palavras mesmo com grafias diferentes. Tente 'cuanza' para encontrar 'kwanza'.", 
    },
    {
      icon: FilterIcon,
      title: t("search.tips.items.3"), 
      description:
        "Combine diferentes filtros para encontrar exatamente o que procura. Categoria + tamanho pode ser muito útil.",
    },
    {
      icon: BookOpenIcon,
      title: t("search.tips.items.1"), 
      description:
        "Se não souber a palavra exata, navegue pelas categorias por letra inicial.",
    },
  ];

  
























  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-amber-50 p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-amber-900">
          <LightbulbIcon size={20} />
          {t("search.tips.title")}
        </h3>

        <div className="grid gap-4">
          {}
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100">
                <LightbulbIcon size={16} className="text-amber-600" />
              </div>
              <div>
                <h4 className="mb-1 font-medium text-amber-900">
                  {t(`search.tips.items.${i}`)}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
