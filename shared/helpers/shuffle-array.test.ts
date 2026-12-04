import { shuffleArray } from "./shuffle-array";

describe("shuffleArray", () => {
  beforeEach(() => {
    let counter = 0;
    jest.spyOn(Math, "random").mockImplementation(() => {
      counter += 0.2;
      return counter % 1;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should return an array of the same length and with same elements", () => {
    const arr = ["a", "b", "c", "d"];
    const shuffled = shuffleArray([...arr]);

    expect(shuffled.length).toBe(arr.length);
    expect(shuffled.sort()).toEqual(arr.sort());
  });

  it("should handle empty arrays", () => {
    expect(shuffleArray([])).toEqual([]);
  });
});
