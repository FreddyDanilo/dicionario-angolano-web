import data from "@/assets/database/quizzes.json";
import { Quiz } from "@/interfaces/quiz";

export function getQuizzes() {
  const quizzes: Quiz[] = data.quizzes
    .map((item) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return { quizzes };
}
