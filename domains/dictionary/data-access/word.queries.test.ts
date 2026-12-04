import { getRandomWordsPool } from "./word.queries";

/**
 * The "Random Word" widget renders on `/pt/...` and `/en/...` alike and picks
 * its word in the browser, so the pool has to carry BOTH meaning lists - the
 * client is the only thing that knows which locale is on screen.
 */
describe("getRandomWordsPool", () => {
  it("carries the Portuguese and English meanings of every word", () => {
    const pool = getRandomWordsPool(10);

    expect(pool).toHaveLength(10);

    for (const item of pool) {
      expect(typeof item.word).toBe("string");
      expect(Array.isArray(item.meanings)).toBe(true);
      expect(Array.isArray(item.englishMeanings)).toBe(true);
    }

    // Not just empty arrays: the payload has to survive the projection.
    expect(pool.some((item) => item.englishMeanings.length > 0)).toBe(true);
    expect(pool.some((item) => item.meanings.length > 0)).toBe(true);
  });
});
