"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { Quiz } from "@/data-access/get-quiz";
import { Clock, User, Gamepad2 } from "lucide-react";

interface Props {
  quizzes: Quiz[];
}

export function QuizList({ quizzes }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {quizzes.map((quiz) => (
        <Link
          href={`${ROUTES.quiz}/${quiz.slug}`}
          key={quiz.slug}
          className="group relative overflow-hidden rounded-md border border-gray-200 bg-white transition-all"
        >
          <div className="aspect-video overflow-hidden">
            <Image
              src={quiz.coverUrl}
              alt={quiz.title}
              className="aspect-video w-full object-cover transition-all group-hover:scale-105"
              width={0}
              sizes="100vw"
              height={0}
            />
          </div>

          <div className="grid gap-4 p-4">
            <div className="flex flex-col items-start gap-2">
              <div className="flex-shrink-0 rounded-full bg-blue-100 p-2">
                <Gamepad2 size={16} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 transition-colors group-hover:text-blue-600">
                  {quiz.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                  {quiz.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <User size={12} />
                <span>{quiz.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={12} />
                <span>{quiz.questions.length} perguntas</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
