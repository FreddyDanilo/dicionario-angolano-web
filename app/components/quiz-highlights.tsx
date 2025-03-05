"use client";

import data from "@/assets/database/quizzes.json";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { useEffect, useState } from "react";
import { Quiz } from "@/data-access/get-quiz";
import { Gamepad2Icon } from "lucide-react";

function getRandomQuizzes() {
  const quizzes: Quiz[] = data.quizzes
    .map((item) => ({ ...item, createdAt: new Date(item.createdAt) }))
    .sort(() => Math.random() - 0.5)
    .slice(0, 8);
  return { quizzes };
}

export function QuizHighlights() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    const data = getRandomQuizzes();
    setQuizzes(data.quizzes);
  }, []);

  return (
    <div className="grid gap-4">
      <Link href={ROUTES.quiz}>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700 transition-all hover:gap-3">
          <Gamepad2Icon size={18} />
          Quizzes
        </h2>
      </Link>

      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz) => (
          <Link
            href={`${ROUTES.quiz}/${quiz.slug}`}
            key={quiz.slug}
            className="group relative aspect-video overflow-hidden rounded-md"
          >
            <Image
              src={quiz.coverUrl}
              alt={quiz.title}
              className="aspect-video w-full object-cover transition-all group-hover:scale-110 group-hover:blur-xs"
              width={0}
              sizes="100vw"
              height={0}
            />

            <div className="group-hover: absolute bottom-0 left-0 flex h-[75%] w-full items-end bg-gradient-to-t from-black to-transparent p-4 font-bold text-white transition-all group-hover:p-6">
              <p>{quiz.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
