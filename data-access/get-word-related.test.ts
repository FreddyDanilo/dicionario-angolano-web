import { getWordRelated } from "./get-word-related";

jest.mock("@/assets/database/words.json", () => ({
  words: [
    { word: "Banana", isSensitive: false },
    { word: "Bana", isSensitive: false },
    { word: "Bandana", isSensitive: false },
    { word: "Band", isSensitive: false },
    { word: "Bank", isSensitive: false },
    { word: "Apple", isSensitive: false },
    { word: "SensitiveWord", isSensitive: true },
  ],
}));

describe("getWordRelated", () => {
  it("should return empty if word length < 2", () => {
    const result = getWordRelated({ word: "a" });
    expect(result.related).toEqual([]);
    expect(result.totalRelated).toBe(0);
  });

  it("should return related words sharing prefixes", () => {
    const result = getWordRelated({ word: "Bananamaster" });
    expect(result.related).toContain("Banana");
    expect(result.related).toContain("Bana");
    expect(result.related).toContain("Bandana");
  });

  it("should fallback to 3 chars then 2 chars if not enough matches", () => {
    const result = getWordRelated({ word: "Bannn" });
    expect(result.related).toContain("Banana");
    expect(result.related).toContain("Bandana");
  });

  it("should filter out sensitive words", () => {
    const result = getWordRelated({ word: "Sentinal" });
    expect(result.related).not.toContain("SensitiveWord");
  });
});
