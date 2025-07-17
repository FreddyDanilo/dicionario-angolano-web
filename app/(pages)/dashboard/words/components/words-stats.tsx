"use client";

import { Word } from "@/interfaces/word";
import {
  BookOpenIcon,
  LanguagesIcon,
  UserIcon,
  VolumeXIcon,
} from "lucide-react";

interface WordsStatsProps {
  words: Word[];
}

export function WordsStats({ words }: WordsStatsProps) {
  const totalWords = words.length;
  const wordsWithAudio = words.filter(
    (word) => word.audio && word.audio.trim() !== "",
  ).length;
  const uniqueAuthors = new Set(words.map((word) => word.author)).size;
  const totalMeanings = words.reduce((acc, word) => acc + word.means.length, 0);

  const stats = [
    {
      label: "Total de Palavras",
      value: totalWords,
      icon: BookOpenIcon,
      color: "bg-blue-500",
    },
    {
      label: "Palavras com Áudio",
      value: wordsWithAudio,
      icon: VolumeXIcon,
      color: "bg-green-500",
    },
    {
      label: "Autores Únicos",
      value: uniqueAuthors,
      icon: UserIcon,
      color: "bg-purple-500",
    },
    {
      label: "Total de Significados",
      value: totalMeanings,
      icon: LanguagesIcon,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
            >
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
