"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

export function TotalVisitors() {
  return (
    <div
      className="mb-6 flex items-center gap-3 rounded-full border border-gray-100 bg-white/80 px-4 py-2"
      aria-label="Estatísticas do site"
    >
      <div className="flex -space-x-2">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="h-8 w-8 rounded-full border-2 border-white bg-gray-100"
            style={{
              backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=${
                i * new Date().getMinutes()
              })`,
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
          <CountUp end={12000} prefix="+" duration={2} />
        </span>
        <span>Visitantes mensais</span>
      </div>
    </div>
  );
}
