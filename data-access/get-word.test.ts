import { getWord } from "./get-word";

jest.mock("@/assets/database/words.json", () => ({
  words: [{ word: "word1" }],
}));

describe("getWord", () => {
  it("should return the correct word object when found", () => {
    const result = getWord({ word: "word1" });
    expect(result).toEqual({ word: { word: "word1" } });
  });

  it("should return undefined when the word is not found", () => {
    const result = getWord({ word: "unknown" });
    expect(result).toEqual({ word: undefined });
  });
});
