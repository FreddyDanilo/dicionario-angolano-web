"use server";

import data from "@/assets/database/quizzes.json";
import { Quiz } from "@/interfaces/quiz";

export async function getQuizzesAction(): Promise<Quiz[]> {
  const quizzes: Quiz[] = data.quizzes
    .map((item) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return quizzes;
}

export async function getQuizAction(slug: string): Promise<Quiz | undefined> {
  const quiz: Quiz | undefined = data.quizzes
    .filter((item) => item.slug === slug)
    .map((item) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }))[0];

  return quiz;
}
