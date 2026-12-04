import { capitalizeFirst } from "./capitalize-first";

describe("capitalizeFirst", () => {
  it("should capitalize the first letter of a string", () => {
    expect(capitalizeFirst("hello")).toBe("Hello");
    expect(capitalizeFirst("world")).toBe("World");
  });

  it("should handle empty strings", () => {
    expect(capitalizeFirst("")).toBe("");
  });

  it("should handle already capitalized strings", () => {
    expect(capitalizeFirst("Hello")).toBe("Hello");
  });

  it("should handle strings with multiple words", () => {
    expect(capitalizeFirst("hello world")).toBe("Hello world");
  });
});
