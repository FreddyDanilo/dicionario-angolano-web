import data from "@/assets/database/quizzes.json";
import { Quiz } from "@/interfaces/quiz";

interface Props {
  slug: string;
}

export function getQuiz({ slug }: Props) {
  const quiz: Quiz | undefined = data.quizzes
    .filter((item) => item.slug === slug)
    .map((item) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }))[0];

  return { quiz };
}
