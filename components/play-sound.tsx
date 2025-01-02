"use client";

import { useRef } from "react";
import { getAudio } from "@/data-access/get-audio";
import { Volume2 } from "lucide-react";

interface Props {
  word: string;
}

export function PlaySound({ word }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const result = getAudio({ word });

  if (!result?.audio) return null;

  const handlePlaySoundClick = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  return (
    <div>
      <audio ref={audioRef}>
        <source src={result.audio} type="audio/mpeg" />O seu navegador não
        suporta o elemento de áudio.
      </audio>

      <button
        onClick={handlePlaySoundClick}
        aria-label="Ouvir palavra"
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-gray-300 hover:bg-gray-100"
      >
        <Volume2 size={22} color="rgb(20,20,20)" />
      </button>
    </div>
  );
}
