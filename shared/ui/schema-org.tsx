import { serializeJsonLd } from "@/shared/helpers/json-ld";
import {
  imageLicenseFields,
  localeFromUrl,
} from "@/shared/helpers/image-license";
import { i18n } from "@/i18n.config";

interface SchemaOrgProps {
  type: "website" | "article" | "dictionary" | "collection";
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
}

export function SchemaOrg({
  type,
  title,
  description,
  url,
  image,
  author = "Freddy Danilo",
  datePublished,
  dateModified,
}: SchemaOrgProps) {
  /*
   * Licence/credit metadata for every `ImageObject` this component emits —
   * Search Console reports all four fields as missing on the site otherwise
   * (WNC-10030322).
   *
   * The page's own image uses the page's locale (read from the canonical URL,
   * because most of the 26 call sites have no `lang` in scope). The logo is a
   * site-level asset declared once, in the primary locale, so that the same
   * file never carries two different licence URLs across the site — the layout
   * declares the very same logo, and mixing locales there looked like a bug.
   */
  const license = imageLicenseFields(localeFromUrl(url));
  const logoLicense = imageLicenseFields(i18n.defaultLocale);
  const logo = (extra: Record<string, unknown> = {}) => ({
    "@type": "ImageObject",
    url: "https://dicionarioangolano.com/logo.webp",
    ...extra,
    ...logoLicense,
  });

  let schemaData;

  switch (type) {
    case "website":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: title,
        description,
        url,
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: logo(),
        },
        potentialAction: {
          "@type": "SearchAction",
          target:
            "https://dicionarioangolano.com/word?query={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      };
      break;

    case "article":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: title,
        description,
        url,
        /*
         * Only declared when there is an image: an `ImageObject` with no `url`
         * is an incomplete entity that Search Console flags on its own.
         */
        ...(image
          ? {
              image: {
                "@type": "ImageObject",
                url: image,
                width: 1200,
                height: 630,
                ...license,
              },
            }
          : {}),
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: logo({ width: 200, height: 60 }),
        },
        datePublished,
        dateModified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        articleSection: "Cultura e Linguística",
        wordCount: description ? description.split(" ").length : 0,
        inLanguage: "pt-AO",
        about: {
          "@type": "Thing",
          name: "Português de Angola",
          description: "Linguística e cultura angolana",
        },
        isAccessibleForFree: true,
        genre: "Educação",
        keywords:
          "português de angola, cultura angolana, linguística, educação",
      };
      break;

    case "dictionary":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: "Dicionário de Português de Angola",
        description:
          "Dicionário exclusivo do português angolano com definições detalhadas, exemplos de uso e contexto cultural",
        url: "https://dicionarioangolano.com",
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Português Angolano",
          description: "Variante do português falado em Angola",
        },
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: logo({ width: 200, height: 60 }),
        },
        inLanguage: "pt-AO",
        about: {
          "@type": "Language",
          name: "Português Angolano",
          alternateName: "Português de Angola",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Estudantes, Professores, Pesquisadores, Linguistas",
        },
      };
      break;

    case "collection":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        description,
        url,
        mainEntity: {
          "@type": "ItemList",
          name: title,
          description,
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Blog",
              item: "https://dicionarioangolano.com/blog",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: title,
              item: url,
            },
          ],
        },
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: logo(),
        },
      };
      break;
  }

  return (
    /*
     * A plain server-rendered <script>, NOT `next/script`.
     *
     * `next/script` defaults to `afterInteractive`, which injects the tag on
     * the CLIENT only. Every one of the 29 pages using this component was
     * therefore shipping structured data that Google could not see in the
     * initial HTML — and the initial HTML is what rich results are built from.
     *
     * This is an inline script (no `src`, no `async`), so React renders it in
     * place instead of hoisting it into <head>, which keeps it clear of the
     * AdSense script injection that breaks <head> hydration.
     */
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(schemaData),
      }}
    />
  );
}
