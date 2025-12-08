import { getQuiz } from "./get-quiz";

jest.mock("@/assets/database/quizzes.json", () => ({
  quizzes: [
    {
      slug: "quiz-1",
      title: "Quiz 1",
      createdAt: "2023-01-01T00:00:00.000Z",
    },
    {
      slug: "quiz-2",
      title: "Quiz 2",
      createdAt: "2023-01-02T00:00:00.000Z",
    },
  ],
}));

describe("getQuiz", () => {
  it("should return the quiz matching the slug", () => {
    const result = getQuiz({ slug: "quiz-1" });
    expect(result.quiz).toBeDefined();
    expect(result.quiz?.slug).toBe("quiz-1");
    expect(result.quiz?.createdAt).toEqual(expect.any(Date));
  });

  it("should return undefined if quiz not found", () => {
    const result = getQuiz({ slug: "unknown" });
    expect(result.quiz).toBeUndefined();
  });
});
