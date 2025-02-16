import { getCategory } from "./get-category";

jest.mock("./get-categories", () => ({
  CATEGORIES: ["cat1", "cat2", "cat3"],
}));

describe("getCategory", () => {
  it("should return the correct category when the id is valid", () => {
    const result = getCategory({ id: "cat1" });
    expect(result).toEqual({ category: "cat1" });
  });

  it("should return undefined when the id does not exist", () => {
    const result = getCategory({ id: "cat4" });
    expect(result).toEqual({ category: undefined });
  });

  it("should handle invalid input", () => {
    const result = getCategory({ id: null });
    expect(result).toEqual({ category: undefined });
  });
});
