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
