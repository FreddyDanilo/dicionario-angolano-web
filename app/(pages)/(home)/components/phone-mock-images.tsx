"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function PhoneMockImages() {
  return (
    <div className="mt relative mt-[-30%] ml-32">
      <motion.div
        className="absolute right-[-20%] max-h-[200px] min-h-[200px] max-w-[400px] min-w-[400px]"
        animate={{ y: [70, 50, 70] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Image
          src="/mock/IPHONE-02.png"
          alt="App Screenshot Back"
          width={0}
          height={0}
          sizes="100vw"
          unoptimized
          priority
          className="h-full w-full object-contain"
        />
      </motion.div>

      <motion.div
        className="absolute right-0 max-h-[554px] min-h-[554px] max-w-[532px] min-w-[532px]"
        animate={{ y: [130, 150, 130] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        <Image
          src="/mock/IPHONE-01.png"
          alt="App Screenshot Front"
          width={0}
          height={0}
          sizes="100vw"
          unoptimized
          priority
          className="h-full w-full object-contain"
        />
      </motion.div>

      <motion.div
        className="absolute top-40 right-50 z-40 min-h-[550px] min-w-[550px]"
        animate={{ y: [10, 30, 10] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <Image
          src="/mock/PALANCA.png"
          alt="Palanca"
          width={0}
          height={0}
          sizes="100vw"
          unoptimized
          priority
          className="h-full w-full object-contain"
        />
      </motion.div>

      <motion.div
        className="absolute top-25 right-70 z-40"
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.2,
        }}
      >
        <Image
          src="/mock/DICIONÁRIO-02.png"
          alt="Icon 1"
          width={150}
          height={150}
          sizes="100vw"
          unoptimized
          className="object-contain"
          style={{ minWidth: "150px", minHeight: "auto" }}
        />
      </motion.div>

      <motion.div
        className="absolute top-90 right-15 z-40"
        animate={{ y: [0, -14, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.7,
        }}
      >
        <Image
          src="/mock/DICIONÁRIO-01.png"
          alt="Icon 2"
          width={200}
          height={200}
          sizes="100vw"
          unoptimized
          className="object-contain"
          style={{ minWidth: "200px", minHeight: "auto" }}
        />
      </motion.div>
    </div>
  );
}
