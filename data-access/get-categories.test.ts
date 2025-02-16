import { getCategories, CATEGORIES } from "./get-categories";

describe("getCategories", () => {
  it("should return all categories", () => {
    const result = getCategories();
    expect(result).toEqual({ categories: CATEGORIES });
  });

  it("should return an object with the key 'categories'", () => {
    const result = getCategories();
    expect(result).toHaveProperty("categories");
  });

  it("should return an array of categories", () => {
    const result = getCategories();
    expect(Array.isArray(result.categories)).toBe(true);
    expect(result.categories.length).toBeGreaterThan(0);
  });

  it("should contain category 'a' in the categories list", () => {
    const result = getCategories();
    expect(result.categories).toContain("a");
  });
});
