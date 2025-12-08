import { getQuizzes } from "./get-quizzes";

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

describe("getQuizzes", () => {
  it("should return all quizzes sorted by date descending", () => {
    const result = getQuizzes();
    expect(result.quizzes).toHaveLength(2);
    expect(result.quizzes[0].slug).toBe("quiz-2");
    expect(result.quizzes[1].slug).toBe("quiz-1");
    expect(result.quizzes[0].createdAt.getTime()).toBeGreaterThan(
      result.quizzes[1].createdAt.getTime(),
    );
  });
});
