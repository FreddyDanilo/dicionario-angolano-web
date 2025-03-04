import data from "@/assets/database/quizzes.json";

export interface Question {
  question: string;
  options: string[];
  answer: string[];
  image?: string;
  multipleChoice?: boolean;
}

export interface Quiz {
  title: string;
  slug: string;
  coverUrl: string;
  author: string;
  createdAt: Date;
  questions: Question[];
  description: string;
}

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
