import { getWords } from "./get-words";

jest.mock("@/assets/database/words.json", () => ({
  words: [
    { word: "word2", means: ["mean1word2"] },
    { word: "word1", means: ["mean1word1"] },
  ],
}));

describe("getWords", () => {
  it("should return words sorted alphabetically", () => {
    const result = getWords();
    expect(result.words).toEqual([
      { word: "word1", means: ["mean1word1"] },
      { word: "word2", means: ["mean1word2"] },
    ]);
  });
});
