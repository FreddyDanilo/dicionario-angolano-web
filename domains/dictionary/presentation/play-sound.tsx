"use client";

import { motion } from "framer-motion";
import { usePlaySound } from "@/hooks/use-play-sound";

interface Props {
  audio?: string;
}

export function PlaySound({ audio }: Props) {
  const { getIcon, handlePlaySoundClick, audioRef, isPlaying } = usePlaySound();

  if (!audio) {
    return null;
  }

  const audioSrc =
    audio.startsWith("/") || audio.startsWith("http://") || audio.startsWith("https://")
      ? audio
      : `/audios/${audio}`;

  return (
    <div>
      <audio ref={audioRef}>
        <source src={audioSrc} type="audio/mpeg" />O seu navegador não
        suporta o elemento de áudio.
      </audio>

      <motion.button
        onClick={handlePlaySoundClick}
        aria-label="Ouvir palavra"
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-gray-300 hover:bg-gray-100"
        animate={{ rotate: isPlaying ? [0, -10, 10, -10, 10, 0] : 0 }}
        transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
      >
        {getIcon()}
      </motion.button>
    </div>
  );
}
