import { formatStoreDate } from "./store-date";

describe("formatStoreDate", () => {
  it("formats in Portuguese for the pt locale", () => {
    expect(formatStoreDate("2026-09-08", "pt")).toBe("8 de setembro de 2026");
  });

  it("formats in English for the en locale", () => {
    expect(formatStoreDate("2026-09-08", "en")).toBe("September 8, 2026");
  });

  it("keeps the stored day regardless of the reader's timezone", () => {
    // A plain day is UTC midnight; formatting it in local time would show the
    // 7th anywhere west of Greenwich.
    const original = process.env.TZ;
    process.env.TZ = "America/Sao_Paulo";
    try {
      expect(formatStoreDate("2026-09-08", "pt")).toBe("8 de setembro de 2026");
    } finally {
      process.env.TZ = original;
    }
  });

  it("returns the input when it cannot be parsed", () => {
    expect(formatStoreDate("not-a-date", "pt")).toBe("not-a-date");
  });
});
