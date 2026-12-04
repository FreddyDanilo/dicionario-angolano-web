import { getStandardMetadata } from "./seo";

/**
 * Regression tests for the SEO helper.
 *
 * These lock in the specific defects that were found and fixed:
 *  1. The origin-only home URL produced identical pt/en/x-default hreflang and
 *     a canonical with no locale — making the two home pages duplicates.
 *  2. `robots` on a page REPLACES the layout's, so omitting the image
 *     directives silently disabled `max-image-preview: large` (no Google Images).
 *  3. A locale-less input produced a canonical pointing at a URL that 307s.
 *  4. Keywords arriving as a comma-separated string (as stored in the DB) were
 *     passed straight to Next, which expects an array.
 */
const ORIGIN = "https://dicionarioangolano.com";

describe("getStandardMetadata", () => {
  it("keeps the canonical and hreflang on the real origin, per locale", () => {
    const metadata = getStandardMetadata({
      title: "Test Page",
      description: "Test Description",
      url: `${ORIGIN}/pt/about-us`,
      lang: "pt",
    });

    expect(metadata.title).toBe("Test Page");
    expect(metadata.alternates?.canonical).toBe(`${ORIGIN}/pt/about-us`);

    const languages = metadata.alternates?.languages as Record<string, string>;
    expect(languages.pt).toBe(`${ORIGIN}/pt/about-us`);
    expect(languages.en).toBe(`${ORIGIN}/en/about-us`);
    expect(languages["x-default"]).toBe(`${ORIGIN}/pt/about-us`);
  });

  it("never collapses the two locales onto the same URL for the home page", () => {
    const pt = getStandardMetadata({
      title: "Home",
      description: "d",
      url: ORIGIN,
      lang: "pt",
    });
    const en = getStandardMetadata({
      title: "Home",
      description: "d",
      url: ORIGIN,
      lang: "en",
    });

    expect(pt.alternates?.canonical).toBe(`${ORIGIN}/pt`);
    expect(en.alternates?.canonical).toBe(`${ORIGIN}/en`);
    expect(pt.alternates?.canonical).not.toBe(en.alternates?.canonical);

    const ptLanguages = pt.alternates?.languages as Record<string, string>;
    expect(ptLanguages.pt).not.toBe(ptLanguages.en);
  });

  it("accepts a locale-less URL and rebuilds it with the locale", () => {
    const metadata = getStandardMetadata({
      title: "Words",
      description: "d",
      url: `${ORIGIN}/words`,
      lang: "en",
    });

    expect(metadata.alternates?.canonical).toBe(`${ORIGIN}/en/words`);
  });

  it("always emits the Google Images directives, because robots is not merged", () => {
    const metadata = getStandardMetadata({
      title: "Word",
      description: "d",
      url: `${ORIGIN}/pt/word/Abater`,
      lang: "pt",
    });

    const googleBot = (metadata.robots as { googleBot?: Record<string, unknown> })
      ?.googleBot;

    expect(googleBot?.["max-image-preview"]).toBe("large");
    expect(googleBot?.["max-snippet"]).toBe(-1);
    expect(googleBot?.index).toBe(true);
  });

  it("honours noindex", () => {
    const metadata = getStandardMetadata({
      title: "Hidden",
      description: "d",
      url: `${ORIGIN}/pt/unsubscribe`,
      noindex: true,
    });

    expect((metadata.robots as { index?: boolean })?.index).toBe(false);
    expect(
      (metadata.robots as { googleBot?: { index?: boolean } })?.googleBot?.index,
    ).toBe(false);
  });

  it("normalizes comma-separated keywords into an array", () => {
    const metadata = getStandardMetadata({
      title: "Word",
      description: "d",
      url: `${ORIGIN}/pt/word/Abater`,
      keywords: "angolano, dicionário ,  português ",
    });

    expect(metadata.keywords).toEqual(["angolano", "dicionário", "português"]);
  });

  it("keeps a keywords array as-is", () => {
    const metadata = getStandardMetadata({
      title: "Word",
      description: "d",
      url: `${ORIGIN}/pt/word/Abater`,
      keywords: ["angolano", "dicionário"],
    });

    expect(metadata.keywords).toEqual(["angolano", "dicionário"]);
  });

  it("emits article metadata and a 1200x630 social image", () => {
    const metadata = getStandardMetadata({
      title: "Article Page",
      description: "Article Description",
      url: `${ORIGIN}/pt/blog/example`,
      type: "article",
      publishedTime: "2024-01-01",
      tags: ["news", "tech"],
      authors: ["Author Name"],
    });

    const openGraph = metadata.openGraph as Record<string, any>;
    expect(openGraph.type).toBe("article");
    expect(openGraph.publishedTime).toBe("2024-01-01");
    expect(openGraph.tags).toEqual(["news", "tech"]);
    expect(openGraph.images[0]).toMatchObject({ width: 1200, height: 630 });
    expect(metadata.authors).toEqual([
      { name: "Author Name", url: "https://freddydanilo.com" },
    ]);
  });

  it("declares a Twitter card with an image alt", () => {
    const metadata = getStandardMetadata({
      title: "Word",
      description: "d",
      url: `${ORIGIN}/pt/word/Abater`,
    });

    const twitter = metadata.twitter as Record<string, any>;
    expect(twitter.card).toBe("summary_large_image");
    expect(twitter.images[0].alt).toBe("Word");
  });
});
