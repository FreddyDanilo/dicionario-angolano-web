"use client";

import { getQuizzes } from "@/data-access/get-quizzes";
import { FeaturedQuizzes } from "./featured-quizzes";

export function QuizHighlights() {
  const { quizzes } = getQuizzes();

  return <FeaturedQuizzes quizzes={quizzes} />;
}
