"use client";

import { Quiz } from "@/data-access/get-quiz";
import { Clock, FileText, Gamepad2 } from "lucide-react";

interface Props {
  quizzes: Quiz[];
}

export function QuizStats({ quizzes }: Props) {
  const totalQuizzes = quizzes.length;
  const totalQuestions = quizzes.reduce(
    (sum, quiz) => sum + quiz.questions.length,
    0,
  );
  const averageQuestionsPerQuiz = Math.round(totalQuestions / totalQuizzes);

  const stats = [
    {
      icon: <Gamepad2 size={20} className="text-blue-600" />,
      label: "Quizzes Disponíveis",
      value: totalQuizzes,
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: <FileText size={20} className="text-green-600" />,
      label: "Perguntas Totais",
      value: totalQuestions,
      color: "bg-green-50 border-green-200",
    },
    {
      icon: <Clock size={20} className="text-purple-600" />,
      label: "Média por Quiz",
      value: `${averageQuestionsPerQuiz} perguntas`,
      color: "bg-purple-50 border-purple-200",
    },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {stats.map((stat, index) => (
        <div key={index} className={`rounded-md border p-4 ${stat.color}`}>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">{stat.icon}</div>
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
