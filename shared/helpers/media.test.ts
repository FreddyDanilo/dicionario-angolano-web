import {
  MEDIA_ORIGIN,
  wordIllustrationPath,
  wordIllustrationUrl,
} from "./media";

/**
 * The illustration is rendered once per locale, so every consumer (the `<img>`
 * on the page, `og:image`, the JSON-LD `ImageObject`, the sitemap) has to end
 * up on the file that matches the page language.
 */
describe("wordIllustrationPath", () => {
  it("defaults to the Portuguese card", () => {
    expect(wordIllustrationPath("kuia")).toBe("/words/kuia.webp");
    expect(wordIllustrationPath("kuia", "pt")).toBe("/words/kuia.webp");
  });

  it("points at the English card for the en locale", () => {
    expect(wordIllustrationPath("kuia", "en")).toBe("/words/en/kuia.webp");
  });

  it("encodes filenames with spaces or accents", () => {
    // 142 committed illustrations have names like these; an unencoded URL is a
    // 404, which is worse for Google Images than no image at all.
    expect(wordIllustrationPath("Achas achas")).toBe(
      "/words/Achas%20achas.webp",
    );
    expect(wordIllustrationPath("Aiué", "en")).toBe(
      "/words/en/Aiu%C3%A9.webp",
    );
  });
});

describe("wordIllustrationUrl", () => {
  it("builds an absolute URL per locale", () => {
    expect(wordIllustrationUrl("kuia", "pt", "https://example.test")).toBe(
      "https://example.test/words/kuia.webp",
    );
    expect(wordIllustrationUrl("kuia", "en", "https://example.test")).toBe(
      "https://example.test/words/en/kuia.webp",
    );
  });

  it("normalises trailing slashes on the origin", () => {
    expect(wordIllustrationUrl("kuia", "en", "https://example.test///")).toBe(
      "https://example.test/words/en/kuia.webp",
    );
  });

  it("falls back to the site origin", () => {
    expect(wordIllustrationUrl("kuia")).toBe(
      `${MEDIA_ORIGIN}/words/kuia.webp`,
    );
  });
});
