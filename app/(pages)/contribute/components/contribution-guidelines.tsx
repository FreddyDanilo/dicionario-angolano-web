"use client";

import { useLanguage } from "@/app/context/language-context";
import { AlertTriangleIcon, InfoIcon, ShieldIcon } from "lucide-react";

export function ContributionGuidelines() {
  const { t } = useLanguage();

  const guidelines = [
    {
      type: "do",
      title: t("contribute.guidelines.do.title"),
      icon: InfoIcon,
      color: "blue",
      itemsCount: 6, // translations have 6 items
    },
    {
      type: "dont",
      title: t("contribute.guidelines.dont.title"),
      icon: AlertTriangleIcon,
      color: "red",
      itemsCount: 6, // translations have 6 items
    },
    {
      type: "quality",
      title: t("contribute.guidelines.quality.title"),
      icon: ShieldIcon,
      color: "green",
      itemsCount: 6, // translations have 6 items
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "text-blue-600",
        text: "text-blue-900",
      },
      red: {
        bg: "bg-red-50",
        border: "border-red-200",
        icon: "text-red-600",
        text: "text-red-900",
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        icon: "text-green-600",
        text: "text-green-900",
      },
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-700">
        {t("contribute.guidelines.title")}
      </h2>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        {guidelines.map((guideline, index) => {
          const colors = getColorClasses(guideline.color);

          return (
            <div
              key={index}
              className={`${colors.bg} ${colors.border} rounded-xl border p-4`}
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`h-8 w-8 ${colors.bg} flex items-center justify-center rounded-full`}
                >
                  <guideline.icon size={20} className={colors.icon} />
                </div>
                <h3 className={`font-semibold ${colors.text}`}>
                  {guideline.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {Array.from({ length: guideline.itemsCount }).map(
                  (_, itemIndex) => (
                    <li
                      key={itemIndex}
                      className={`text-sm ${colors.text} flex items-start gap-2`}
                    >
                      <span className="mt-1 text-xs">•</span>
                      <span>
                        {t(
                          `contribute.guidelines.${guideline.type}.items.${itemIndex}`,
                        )}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
        <h4 className="mb-2 font-semibold text-yellow-900">
          {t("contribute.guidelines.reminder.title")}
        </h4>
        <p className="text-sm text-yellow-800">
          {t("contribute.guidelines.reminder.text")}
        </p>
      </div>
    </div>
  );
}
