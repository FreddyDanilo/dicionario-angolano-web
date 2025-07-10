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
        "@type": "NewsArticle",
        headline: title,
        description,
        url,
        image: {
          "@type": "ImageObject",
          url: image,
          width: 1200,
          height: 630,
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
            width: 200,
            height: 60,
          },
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
          logo: {
            "@type": "ImageObject",
            url: "https://dicionarioangolano.com/logo.png",
            width: 200,
            height: 60,
          },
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
