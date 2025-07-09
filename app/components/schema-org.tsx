import Script from "next/script";

interface SchemaOrgProps {
  type: "website" | "article" | "dictionary" | "quiz" | "collection";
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
          logo: {
            "@type": "ImageObject",
            url: "https://dicionarioangolano.com/logo.png",
          },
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
        "@type": "Article",
        headline: title,
        description,
        url,
        image,
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: {
            "@type": "ImageObject",
            url: "https://dicionarioangolano.com/logo.png",
          },
        },
        datePublished,
        dateModified,
      };
      break;

    case "dictionary":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: "Dicionário de Português de Angola",
        description: "Dicionário exclusivo do português angolano",
        url: "https://dicionarioangolano.com",
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Português Angolano",
        },
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
      };
      break;

    case "quiz":
      schemaData = {
        "@context": "https://schema.org",
        "@type": "Quiz",
        name: title,
        description,
        url,
        image,
        author: {
          "@type": "Person",
          name: author,
          url: "https://freddydanilo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Dicionário Angolano",
          logo: {
            "@type": "ImageObject",
            url: "https://dicionarioangolano.com/logo.png",
          },
        },
        datePublished,
        dateModified,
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
          logo: {
            "@type": "ImageObject",
            url: "https://dicionarioangolano.com/logo.png",
          },
        },
      };
      break;
  }

  return (
    <Script
      id="schema-org"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaData),
      }}
    />
  );
}
