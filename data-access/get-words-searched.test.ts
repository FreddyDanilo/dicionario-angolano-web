import { getWordsSearched } from "./get-words-searched";
import { ROUTES } from "@/constants/urls";
import { redirect } from "next/navigation";

jest.mock("@/assets/database/words.json", () => ({
  words: [
    { word: "word1", means: ["mean1word1"] },
    { word: "word2", means: ["mean1word2"] },
  ],
}));

jest.mock("next/navigation", () => ({ redirect: jest.fn() }));

describe("getWordsSearched", () => {
  it("should redirect if query is empty", () => {
    getWordsSearched({ query: "" });
    expect(redirect).toHaveBeenCalledWith(ROUTES.words);
  });

  it("should return words matching the query", () => {
    const result = getWordsSearched({ query: "word1" });
    expect(result.words).toEqual([{ word: "word1", means: ["mean1word1"] }]);
  });

  it("should return means matching the query", () => {
    const result = getWordsSearched({ query: "mean1word2" });
    expect(result.means).toEqual([{ word: "word2", mean: "mean1word2" }]);
  });
});
