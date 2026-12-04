import { serializeJsonLd } from "./json-ld";

describe("serializeJsonLd", () => {
  it("should serialize objects to valid JSON with unicode-escaped angle brackets and ampersands", () => {
    const data = {
      name: "Angolino",
      description: "Dicionário <script>alert('xss')</script> & cultura",
    };

    const serialized = serializeJsonLd(data);

    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain(">");
    expect(serialized).not.toContain("&");
    expect(serialized).toContain("\\u003c");
    expect(serialized).toContain("\\u003e");
    expect(serialized).toContain("\\u0026");

    // Must be valid JSON when parsed back
    const parsed = JSON.parse(serialized);
    expect(parsed).toEqual(data);
  });

  it("should escape line separators U+2028 and U+2029", () => {
    const data = { text: "line 1\u2028line 2\u2029line 3" };
    const serialized = serializeJsonLd(data);

    expect(serialized).toContain("\\u2028");
    expect(serialized).toContain("\\u2029");
    expect(JSON.parse(serialized)).toEqual(data);
  });
});
