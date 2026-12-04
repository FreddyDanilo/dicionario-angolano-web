"use client";

import { useLanguage } from "@/app/context/language-context";
import { LightbulbIcon } from "lucide-react";

export function SearchTips() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-gray-50 p-6">
        <h3 className="mb-3 flex items-center gap-2 text-xl font-semibold text-gray-800">
          <LightbulbIcon size={20} />
          {t("search.tips.title")}
        </h3>

        <div className="grid gap-4">
          {}
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <LightbulbIcon size={16} className="text-gray-600" />
              </div>
              <div>
                <h4 className="mb-1 font-medium text-gray-700">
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
