import { Volume1Icon, Volume2Icon, VolumeIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

export function usePlaySound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(2);

  useEffect(() => {
    const updateVolumeLevel = () => {
      if (audioRef.current) {
        const { currentTime, duration } = audioRef.current;
        if (duration > 0) {
          const progress = currentTime / duration;

          if (progress < 0.33) {
            setVolumeLevel(0);
          } else if (progress < 0.66) {
            setVolumeLevel(1);
          } else {
            setVolumeLevel(2);
          }
        }
      }
    };

    const audioElement = audioRef.current;

    if (audioElement) {
      audioElement.addEventListener("timeupdate", updateVolumeLevel);
      audioElement.addEventListener("ended", () => {
        setIsPlaying(false);
        setVolumeLevel(2);
      });
    }

    return () => {
      if (audioElement) {
        audioElement.removeEventListener("timeupdate", updateVolumeLevel);
      }
    };
  }, []);

  const handlePlaySoundClick = () => {
    if (audioRef.current) {
      if (!isPlaying) {
        audioRef.current.play();
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const getIcon = () => {
    switch (volumeLevel) {
      case 0:
        return <VolumeIcon size={22} color="rgb(20,20,20)" />;
      case 1:
        return <Volume1Icon size={22} color="rgb(20,20,20)" />;
      case 2:
        return <Volume2Icon size={22} color="rgb(20,20,20)" />;
      default:
        return <VolumeIcon size={22} color="rgb(20,20,20)" />;
    }
  };

  return { getIcon, handlePlaySoundClick, audioRef, volumeLevel, isPlaying };
}
