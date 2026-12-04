import { escapeXml, cdata, cleanText, isoDate, encodeLoc } from "./xml";

describe("xml helpers", () => {
  describe("escapeXml", () => {
    it("should escape special xml characters", () => {
      expect(escapeXml('foo & bar <baz> "qux" \'quux\'')).toBe(
        "foo &amp; bar &lt;baz&gt; &quot;qux&quot; &apos;quux&apos;",
      );
    });

    it("should handle empty or nullish values", () => {
      expect(escapeXml(null)).toBe("");
      expect(escapeXml(undefined)).toBe("");
      expect(escapeXml("")).toBe("");
    });

    it("should handle numbers and booleans", () => {
      expect(escapeXml(123)).toBe("123");
      expect(escapeXml(false)).toBe("false");
    });
  });

  describe("cdata", () => {
    it("should wrap text in CDATA tags", () => {
      expect(cdata("Simple text")).toBe("<![CDATA[Simple text]]>");
    });

    it("should safely split embedded CDATA closers ]]>", () => {
      expect(cdata("content with ]]> marker")).toBe(
        "<![CDATA[content with ]]]]><![CDATA[> marker]]>",
      );
    });

    it("should handle nullish values", () => {
      expect(cdata(null)).toBe("<![CDATA[]]>");
      expect(cdata(undefined)).toBe("<![CDATA[]]>");
    });
  });

  describe("cleanText", () => {
    it("should collapse multiple whitespace characters and trim", () => {
      expect(cleanText("  hello   world \n \t test  ")).toBe("hello world test");
    });

    it("should handle nullish values", () => {
      expect(cleanText(null)).toBe("");
      expect(cleanText(undefined)).toBe("");
    });
  });

  describe("isoDate", () => {
    it("should format a valid Date instance to ISO string", () => {
      const date = new Date("2024-05-10T12:00:00.000Z");
      expect(isoDate(date)).toBe("2024-05-10T12:00:00.000Z");
    });

    it("should parse and format a valid date string", () => {
      expect(isoDate("2024-05-10T12:00:00.000Z")).toBe("2024-05-10T12:00:00.000Z");
    });

    it("should return null for invalid dates or nullish values", () => {
      expect(isoDate("invalid-date-string")).toBeNull();
      expect(isoDate(null)).toBeNull();
      expect(isoDate(undefined)).toBeNull();
    });
  });

  describe("encodeLoc", () => {
    it("should escape ampersands in URLs", () => {
      expect(encodeLoc("https://example.com/search?q=test&lang=pt")).toBe(
        "https://example.com/search?q=test&amp;lang=pt",
      );
    });
  });
});
