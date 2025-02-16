import { getTotalWords } from "./get-total-words";

jest.mock("../assets/database/words.json", () => ({
  words: ["word1", "word2", "word3"],
}));

describe("getTotalWords", () => {
  it("should return the correct total number of words", () => {
    const result = getTotalWords();
    expect(result).toEqual({ totalWords: 3 });
  });
});
