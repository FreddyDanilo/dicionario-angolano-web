import { Question } from "@/data-access/get-quiz";
import {
  CheckCircleIcon,
  FrownIcon,
  HeartIcon,
  SmileIcon,
  ThumbsUpIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  questions: Question[];
}

const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

export function useQuizGame({ questions }: Props) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [quizEnded, setQuizEnded] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const shuffled = questions.map((question) => ({
      ...question,
      options: shuffleArray(question.options),
    }));
    setShuffledQuestions(shuffled.sort(() => Math.random() - 0.5));
  }, [questions]);

  const handleOptionClick = (option: string) => {
    if (selectedOptions.includes(option)) {
      return setSelectedOptions(
        selectedOptions.filter((opt) => opt !== option),
      );
    }
    setSelectedOptions([...selectedOptions, option]);
  };

  const handleNextQuestionClick = () => {
    const current = shuffledQuestions[currentQuestion];

    let questionScore = 0;

    if (current.multipleChoice) {
      const correctAnswersCount = selectedOptions.filter((option) =>
        current.answer.includes(option),
      ).length;

      const totalAnswersCount = current.answer.length;

      questionScore = (correctAnswersCount / totalAnswersCount) * 1;
    } else {
      const isCorrect =
        selectedOptions.length === current.answer.length &&
        selectedOptions.every((option) => current.answer.includes(option)) &&
        current.answer.every((option) => selectedOptions.includes(option));

      if (isCorrect) questionScore = 1;
    }

    setScore(score + questionScore);

    setFeedback(
      current.options.map((option) => {
        if (
          selectedOptions.includes(option) &&
          current.answer.includes(option)
        ) {
          return "correct";
        } else if (
          selectedOptions.includes(option) &&
          !current.answer.includes(option)
        ) {
          return "incorrect";
        } else if (current.answer.includes(option)) {
          return "correct";
        } else {
          return "neutral";
        }
      }),
    );

    setTimeout(() => {
      setSelectedOptions([]);

      if (currentQuestion + 1 < shuffledQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setQuizEnded(true);
      }

      setFeedback([]);

      const progressPercentage =
        ((currentQuestion + 1) / shuffledQuestions.length) * 100;
      setProgress(progressPercentage);
    }, 1000);
  };

  const getPercentage = () => {
    const totalQuestions = shuffledQuestions.length;
    return (score / totalQuestions) * 100;
  };

  const getResultMessage = () => {
    const percentage = getPercentage();

    if (percentage === 100) {
      return {
        message: "Incrível! Você acertou tudo!",
        icon: <CheckCircleIcon size={16} className="text-green-500" />,
      };
    } else if (percentage >= 75) {
      return {
        message: "Ótimo trabalho! Essa foi quase na mosca!",
        icon: <ThumbsUpIcon size={16} className="text-lime-500" />,
      };
    } else if (percentage >= 50) {
      return {
        message: "Bom esforço! Continue a praticar!",
        icon: <SmileIcon size={16} className="text-yellow-500" />,
      };
    } else if (percentage >= 25) {
      return {
        message: "Você pode melhorar! Continue a tentar!",
        icon: <FrownIcon size={16} className="text-orange-500" />,
      };
    }

    return {
      message: "Não desista! Continue praticando!",
      icon: <HeartIcon size={16} className="text-red-500" />,
    };
  };

  return {
    quizEnded,
    shuffledQuestions,
    currentQuestion,
    selectedOptions,
    feedback,
    progress,
    handleOptionClick,
    handleNextQuestionClick,
    getPercentage,
    getResultMessage,
  };
}
