import { imageLicenseFields, localeFromUrl } from "./image-license";
import { siteOrigin } from "./seo";

/**
 * Search Console flagged all four fields as missing on every `ImageObject`
 * (WNC-10030322), so these assertions pin the shape that fixes it.
 */
describe("imageLicenseFields", () => {
  it("points the Portuguese card at the Portuguese pages", () => {
    const fields = imageLicenseFields("pt");

    expect(fields.license).toBe(`${siteOrigin}/pt/terms-of-use`);
    expect(fields.acquireLicensePage).toBe(`${siteOrigin}/pt/contact`);
    expect(fields.copyrightNotice).toContain("Dicionário Angolano");
    expect(fields.creditText).toBe("Dicionário Angolano");
    expect(fields.creator).toEqual({
      "@type": "Organization",
      name: "Dicionário Angolano",
      url: siteOrigin,
    });
  });

  it("switches the licence and the credit for English", () => {
    const fields = imageLicenseFields("en");

    expect(fields.license).toBe(`${siteOrigin}/en/terms-of-use`);
    expect(fields.acquireLicensePage).toBe(`${siteOrigin}/en/contact`);
    expect(fields.creditText).toBe("Angolan Dictionary");
    expect(fields.copyrightNotice).toContain("Angolan Dictionary");
    expect(fields.creator).toEqual({
      "@type": "Organization",
      name: "Angolan Dictionary",
      url: siteOrigin,
    });
  });

  it("falls back to the primary locale for anything else", () => {
    expect(imageLicenseFields("fr")).toEqual(imageLicenseFields("pt"));
  });

  it("always declares a credit, a copyright notice and a creator", () => {
    for (const locale of ["pt", "en"]) {
      const fields = imageLicenseFields(locale);
      expect(fields.creditText.length).toBeGreaterThan(0);
      expect(fields.copyrightNotice).toMatch(/^©/);
      expect(fields.creator["@type"]).toBe("Organization");
      expect(fields.creator.name.length).toBeGreaterThan(0);
      expect(fields.creator.url).toBe(siteOrigin);
    }
  });
});

describe("localeFromUrl", () => {
  it("reads the locale from a canonical URL", () => {
    expect(localeFromUrl("https://dicionarioangolano.com/en/blog/algum")).toBe(
      "en",
    );
    expect(localeFromUrl("https://dicionarioangolano.com/en")).toBe("en");
    expect(localeFromUrl("https://dicionarioangolano.com/pt/blog/algum")).toBe(
      "pt",
    );
  });

  it("falls back to the primary locale for locale-less URLs", () => {
    // 28 `SchemaOrg` call sites, most without `lang` in scope.
    expect(localeFromUrl("https://dicionarioangolano.com/blog")).toBe("pt");
  });

  it("does not mistake a path segment for the locale", () => {
    expect(localeFromUrl("https://dicionarioangolano.com/blog/english")).toBe(
      "pt",
    );
  });
});
