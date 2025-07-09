"use client";

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { Quiz } from "@/data-access/get-quiz";
import { Star, Clock, User } from "lucide-react";

interface Props {
  quizzes: Quiz[];
}

export function FeaturedQuizzes({ quizzes }: Props) {
  const featuredQuizzes = quizzes.slice(0, 3);

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Star size={20} className="text-yellow-500" />
        <h2 className="text-lg font-bold text-gray-700">Quizzes em Destaque</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {featuredQuizzes.map((quiz) => (
          <Link
            href={`${ROUTES.quiz}/${quiz.slug}`}
            key={quiz.slug}
            className="group relative overflow-hidden rounded-md border border-gray-200 bg-gradient-to-br from-blue-50 to-purple-50 transition-all"
          >
            <div className="aspect-video overflow-hidden">
              <Image
                src={quiz.coverUrl}
                alt={quiz.title}
                className="aspect-video w-full object-cover transition-transform group-hover:scale-105"
                width={0}
                sizes="100vw"
                height={0}
              />
            </div>

            <div className="p-4">
              <h3 className="mb-2 font-semibold text-gray-800 transition-colors group-hover:text-blue-600">
                {quiz.title}
              </h3>
              <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                {quiz.description}
              </p>

              <div className="grid gap-2 text-xs text-gray-500">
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
    </div>
  );
}
