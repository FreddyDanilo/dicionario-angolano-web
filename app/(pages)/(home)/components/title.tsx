import { motion } from "framer-motion";

export function Title() {
  return (
    <div className="relative overflow-hidden">
      <h1 className="mb-6 text-5xl font-bold text-black md:text-7xl md:leading-[1.1]">
        Dicionário de <br />
        Português de Angola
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
        className="absolute top-0 left-0 h-full w-1/4 rotate-[15deg] bg-gradient-to-r from-transparent via-white/70 to-transparent blur-md"
      />
    </div>
  );
}
