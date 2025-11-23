"use client";

import { getQuizzesAction } from "@/app/actions/quizzes";
import { FeaturedQuizzes } from "./featured-quizzes";
import { useEffect, useState } from "react";
import { Quiz } from "@/interfaces/quiz";

export function QuizHighlights() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    getQuizzesAction().then(setQuizzes);
  }, []);

  return <FeaturedQuizzes quizzes={quizzes} />;
}
