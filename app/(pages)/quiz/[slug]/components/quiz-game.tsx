"use client";

import { PostAuthor } from "@/app/(pages)/blog/components/post-author";
import { SharePage } from "@/app/components/share-page";
import { ROUTES } from "@/constants/urls";
import { Quiz } from "@/interfaces/quiz";
import { Gamepad2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useQuizGame } from "../hooks/use-quiz-game";

interface Props {
  quiz: Quiz;
}

export function QuizGame({ quiz }: Props) {
  const {
    quizEnded,
    shuffledQuestions,
    currentQuestion,
    selectedOptions,
    feedback,
    handleOptionClick,
    handleNextQuestionClick,
    getPercentage,
    getResultMessage,
    progress,
  } = useQuizGame({
    questions: quiz.questions,
  });

  const percentage = getPercentage() > 99 ? 100 : getPercentage().toFixed(2);
  const titleToShare = `${quizEnded ? `Eu acertei ${percentage}% no Quiz - ` : ""} ${quiz.title}`;

  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-bold text-gray-700">{quiz.title}</h1>

      <Link
        href={ROUTES.quiz}
        className="flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-amber-300 bg-amber-100 p-2 transition-all hover:px-3"
      >
        <span className="flex items-center gap-1 text-sm text-amber-700 transition">
          <Gamepad2Icon size={12} /> Quiz
        </span>
      </Link>

      <PostAuthor author={quiz.author} createdAt={quiz.createdAt} />

      <Image
        src={quiz.coverUrl}
        alt={quiz.title}
        className="aspect-video w-full rounded-2xl object-cover"
        width={0}
        sizes="100vw"
        height={0}
      />

      {!quizEnded && (
        <div className="grid gap-4">
          <p className="font-bold text-gray-700">
            {shuffledQuestions[currentQuestion]?.question}
          </p>

          {shuffledQuestions[currentQuestion]?.image && (
            <Image
              src={"/uploads/0a9c8d2c-0705-43d3-848a-3d3cea8ab3ff.png"}
              alt="Image for the question"
              className="mb-4 h-auto w-full rounded-xl"
              width={0}
              height={0}
              sizes="100vw"
            />
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {shuffledQuestions[currentQuestion]?.options?.map(
              (option: string, index: number) => (
                <button
                  key={index}
                  type="button"
                  className={`w-full cursor-pointer rounded-2xl border border-gray-300 p-4 ${
                    selectedOptions.includes(option)
                      ? "border-blue-300 bg-blue-50"
                      : "hover:bg-gray-50"
                  } ${
                    feedback[index] === "correct"
                      ? "border-green-300 bg-green-50"
                      : feedback[index] === "incorrect"
                        ? "border-red-300 bg-red-50"
                        : ""
                  }`}
                  onClick={() => handleOptionClick(option)}
                >
                  {option}
                </button>
              ),
            )}
          </div>

          <button
            type="submit"
            onClick={handleNextQuestionClick}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2 text-sm font-semibold transition hover:bg-gray-100"
          >
            Próxima
          </button>

          {progress > 0 && (
            <div
              className="h-2 rounded-xl bg-green-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          )}
        </div>
      )}

      {quizEnded && (
        <div className="grid gap-4 rounded-2xl border border-gray-300 p-6">
          <p className="font-bold text-gray-700">
            Você acertou {percentage}% das perguntas!
          </p>

          <div className="flex items-center gap-2">
            {getResultMessage().icon}
            <p>{getResultMessage().message}</p>
          </div>
        </div>
      )}

      <SharePage title={titleToShare} />
    </div>
  );
}
