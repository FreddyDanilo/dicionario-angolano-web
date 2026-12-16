"use client";

import { useLanguage } from "@/app/context/language-context";
import { motion } from "framer-motion";
import CountUp from "react-countup";

/*
 * react-countup é CommonJS e o Vite/Workers o entrega como um objeto com
 * `default` aninhado. Desembrulhar evita "Element type is invalid" no SSR do
 * Worker sem mudar o comportamento do Next.js local.
 */
const CountUpComponent =
  (CountUp as unknown as { default?: typeof CountUp }).default ?? CountUp;

interface TotalVisitorsProps {
  count: number;
}

export function TotalVisitors({ count }: TotalVisitorsProps) {
  const { t } = useLanguage();

  return (
    <div
      className="mb-6 flex items-center gap-3 rounded-full border border-gray-100 bg-white/80 px-4 py-2"
      aria-label={t("home.stats_aria_label")}
    >
      <div className="flex -space-x-2">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="h-8 w-8 rounded-full border-2 border-white bg-gray-100"
            style={{
              backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=visitor-${i})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            animate={{ y: [2, -2, 2] }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
        <span className="flex items-center font-bold text-gray-900">
          <CountUpComponent end={count} duration={2} />
        </span>
        <span>{t("home.hero.monthly_visitors")}</span>
      </div>
    </div>
  );
}
