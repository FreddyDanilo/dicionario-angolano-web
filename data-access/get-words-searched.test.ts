import { getWordsSearched } from "./get-words-searched";

jest.mock("@/assets/database/words.json", () => ({
  words: [
    { word: "word1", means: ["mean1word1"], "english-meanings": [] },
    { word: "word2", means: ["mean1word2"], "english-meanings": [] },
  ],
}));

jest.mock("next/navigation", () => ({ redirect: jest.fn() }));

describe("getWordsSearched", () => {
  it("should return empty results if query is empty", () => {
    const result = getWordsSearched({ query: "" });
    expect(result).toEqual({ words: [], means: [], english_meanings: [] });
  });

  it("should return words matching the query", () => {
    const result = getWordsSearched({ query: "word1" });
    expect(result.words).toEqual([
      { word: "word1", means: ["mean1word1"], "english-meanings": [] },
    ]);
  });

  it("should return means matching the query", () => {
    const result = getWordsSearched({ query: "mean1word2" });
    expect(result.means).toEqual([{ word: "word2", mean: "mean1word2" }]);
  });
});
