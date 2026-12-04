import { renderToStaticMarkup } from "react-dom/server";
import { SchemaOrg } from "./schema-org";

/**
 * Search Console flagged missing fields on ImageObject instances the site
 * emits (licensing metadata + creator). This asserts on the real payload the
 * page ships: the JSON-LD script tag rendered by the component.
 */
function jsonLdFrom(markup: string) {
  const match = markup.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  if (!match) throw new Error("no JSON-LD script found");

  // The serializer escapes `<` and friends so the script cannot be broken out of.
  const raw = match[1]
    .replace(/\\u003c/g, "<")
    .replace(/\\u003e/g, ">")
    .replace(/\\u0026/g, "&");

  return JSON.parse(raw);
}

/** Collects every ImageObject in a `@graph`/plain document, at any depth. */
function collectImageObjects(node: unknown, found: any[] = []): any[] {
  if (Array.isArray(node)) {
    node.forEach((child) => collectImageObjects(child, found));
    return found;
  }

  if (node && typeof node === "object") {
    const object = node as Record<string, unknown>;
    if (object["@type"] === "ImageObject") found.push(object);
    Object.values(object).forEach((child) => collectImageObjects(child, found));
  }

  return found;
}

const REQUIRED = [
  "license",
  "acquireLicensePage",
  "copyrightNotice",
  "creditText",
  "creator",
] as const;

describe("SchemaOrg image licence metadata", () => {
  it("declares all five fields on the article image, in the page's locale", () => {
    const jsonLd = jsonLdFrom(
      renderToStaticMarkup(
        <SchemaOrg
          type="article"
          title="Título"
          description="Descrição"
          url="https://dicionarioangolano.com/en/blog/algum-post"
          image="https://dicionarioangolano.com/uploads/x.webp"
        />,
      ),
    );

    const images = collectImageObjects(jsonLd);
    expect(images.length).toBeGreaterThan(0);

    for (const image of images) {
      for (const field of REQUIRED) {
        expect(image[field]).toBeTruthy();
      }
    }

    const articleImage = images.find(
      (image) => image.url === "https://dicionarioangolano.com/uploads/x.webp",
    );
    expect(articleImage.license).toBe(
      "https://dicionarioangolano.com/en/terms-of-use",
    );
    expect(articleImage.acquireLicensePage).toBe(
      "https://dicionarioangolano.com/en/contact",
    );
    expect(articleImage.creditText).toBe("Angolan Dictionary");
    expect(articleImage.creator).toEqual({
      "@type": "Organization",
      name: "Angolan Dictionary",
      url: "https://dicionarioangolano.com",
    });

    /*
     * The logo is one site-level asset, not a translated page: it keeps a
     * single licence URL everywhere, so it never contradicts the copy the
     * layout declares for the same file.
     */
    const logo = images.find(
      (image) => image.url === "https://dicionarioangolano.com/logo.webp",
    );
    expect(logo.license).toBe("https://dicionarioangolano.com/pt/terms-of-use");
    expect(logo.creator).toEqual({
      "@type": "Organization",
      name: "Dicionário Angolano",
      url: "https://dicionarioangolano.com",
    });
  });

  it("uses the Portuguese pages for a Portuguese URL", () => {
    const jsonLd = jsonLdFrom(
      renderToStaticMarkup(
        <SchemaOrg
          type="website"
          title="Dicionário"
          description="Descrição"
          url="https://dicionarioangolano.com/pt/sobre-nos"
        />,
      ),
    );

    const [logo] = collectImageObjects(jsonLd);
    expect(logo.license).toBe("https://dicionarioangolano.com/pt/terms-of-use");
    expect(logo.creditText).toBe("Dicionário Angolano");
    expect(logo.creator).toEqual({
      "@type": "Organization",
      name: "Dicionário Angolano",
      url: "https://dicionarioangolano.com",
    });
  });

  it("omits the article image entirely when there is no image to license", () => {
    const jsonLd = jsonLdFrom(
      renderToStaticMarkup(
        <SchemaOrg
          type="article"
          title="Título"
          description="Descrição"
          url="https://dicionarioangolano.com/pt/blog/x"
        />,
      ),
    );

    const imageWithoutUrl = collectImageObjects(jsonLd).filter(
      (image) => !image.url,
    );
    expect(imageWithoutUrl).toHaveLength(0);
  });
});
