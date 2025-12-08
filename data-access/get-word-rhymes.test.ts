import { getWordRhymes } from "./get-word-rhymes";

jest.mock("@/assets/database/words.json", () => ({
  words: [
    { word: "Testing", isSensitive: false },
    { word: "Ring", isSensitive: false },
    { word: "Sing", isSensitive: false },
    { word: "Song", isSensitive: false },
    { word: "SensitiveThing", isSensitive: true },
  ],
}));

jest.mock("@/helpers/shuffle-array", () => ({
  shuffleArray: (arr: any[]) => arr,
}));

describe("getWordRhymes", () => {
  it("should return rhymes based on last 3 characters", () => {
    const result = getWordRhymes({ word: "Thing" });

    expect(result.rhymes).toContain("Testing");
    expect(result.rhymes).toContain("Ring");
    expect(result.rhymes).toContain("Sing");

    expect(result.rhymes).toContain("Song");
  });

  it("should filter out sensitive words", () => {
    const result = getWordRhymes({ word: "Anything" });
    expect(result.rhymes).not.toContain("SensitiveThing");
  });

  it("should return empty if word is too long", () => {
    const longWord = "a".repeat(20);
    const result = getWordRhymes({ word: longWord });
    expect(result.rhymes).toEqual([]);
  });
});
