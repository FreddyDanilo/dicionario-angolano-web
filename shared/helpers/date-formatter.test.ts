import { dateFormatter } from "./date-formatter";

describe("dateFormatter", () => {
  it("should format Date object correctly", () => {
    const date = new Date("2024-05-15T12:00:00Z");
    expect(dateFormatter(date)).toBe("15 de Mai de 2024");
  });

  it("should format string date correctly", () => {
    const dateStr = "2024-11-01T00:00:00Z";
    expect(dateFormatter(dateStr)).toBe("1 de Nov de 2024");
  });

  it("should handle different months", () => {
    const date1 = new Date("2024-01-10T12:00:00Z");
    expect(dateFormatter(date1)).toBe("10 de Jan de 2024");

    const date2 = new Date("2024-12-31T12:00:00Z");
    expect(dateFormatter(date2)).toBe("31 de Dez de 2024");
  });
});
