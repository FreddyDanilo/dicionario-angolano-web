import { pluralize } from "./pluralize";

describe("pluralize", () => {
  it("should append 's' if size is greater than 1", () => {
    expect(pluralize({ value: "carro", size: 2 })).toBe("carros");
    expect(pluralize({ value: "palavra", size: 100 })).toBe("palavras");
  });

  it("should not append 's' if size is 1 or 0", () => {
    expect(pluralize({ value: "carro", size: 1 })).toBe("carro");
    expect(pluralize({ value: "carro", size: 0 })).toBe("carro");
  });
});
