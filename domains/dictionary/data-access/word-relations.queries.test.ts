import { getWordRhymes, getWordRelated } from "./word-relations.queries";

jest.mock("@/assets/database/words.json", () => ({
  __esModule: true,
  default: {
    words: [
      { word: "cumbico", isSensitive: false },
      { word: "candando", isSensitive: false },
      { word: "mambo", isSensitive: false },
      { word: "bico", isSensitive: false },
      { word: "rico", isSensitive: false },
      { word: "sensivel_ico", isSensitive: true },
      { word: "bando", isSensitive: false },
      { word: "candonga", isSensitive: false },
      { word: "candeeiro", isSensitive: false },
      { word: "candidato", isSensitive: false },
    ],
  },
}));

describe("word-relations.queries", () => {
  describe("getWordRhymes", () => {
    it("should return empty array for words longer than 18 characters", () => {
      const result = getWordRhymes({ word: "supercalifragilisticexpialidocious" });
      expect(result).toEqual({ rhymes: [], totalRhymes: 0 });
    });

    it("should find rhyming words based on matching suffixes and ignore sensitive words", () => {
      const result = getWordRhymes({ word: "cumbico" });

      expect(result.rhymes).toContain("bico");
      expect(result.rhymes).toContain("rico");
      expect(result.rhymes).not.toContain("cumbico");
      expect(result.rhymes).not.toContain("sensivel_ico");
      expect(result.totalRhymes).toBe(result.rhymes.length);
    });
  });

  describe("getWordRelated", () => {
    it("should return empty array for single character words", () => {
      const result = getWordRelated({ word: "a" });
      expect(result).toEqual({ related: [], totalRelated: 0 });
    });

    it("should find related words by common prefix", () => {
      const result = getWordRelated({ word: "candando" });

      expect(result.related).toContain("candonga");
      expect(result.related).not.toContain("candando");
      expect(result.totalRelated).toBe(result.related.length);
      expect(result.related.length).toBeLessThanOrEqual(8);
    });
  });
});
