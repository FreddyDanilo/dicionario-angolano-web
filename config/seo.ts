import { Word } from "@/interfaces/word";

// SEO Configuration for AdSense Optimization
export const SEO_CONFIG = {
  defaultTitle:
    "Dicionário de Português de Angola - Vocabulário Angolano Autêntico",
  titleTemplate: "%s | Dicionário angolano",
  description:
    "Descubra o significado de palavras do português angolano com nosso dicionário exclusivo. Aprenda expressões culturais angolanas com definições autênticas e contextualizadas.",
  siteUrl: "https://dicionarioangolano.com",

  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "https://dicionarioangolano.com",
    siteName: "Dicionário angolano",
    images: [
      {
        url: "https://dicionarioangolano.com/banner.png",
        width: 1200,
        height: 630,
        alt: "Dicionário de Português de Angola - Vocabulário Angolano",
      },
    ],
  },

  twitter: {
    handle: "@freddydanilo",
    site: "@dicionarioangolano",
    cardType: "summary_large_image",
  },

  additionalMetaTags: [
    {
      name: "language",
      content: "pt-AO",
    },
    {
      name: "geo.region",
      content: "AO",
    },
    {
      name: "geo.country",
      content: "Angola",
    },
    {
      name: "target_country",
      content: "AO",
    },
    {
      name: "distribution",
      content: "global",
    },
    {
      name: "rating",
      content: "general",
    },
    {
      name: "content-language",
      content: "pt-AO",
    },
  ],

  structuredData: {
    organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Dicionário angolano",
      description:
        "Dicionário exclusivo do português angolano com palavras, significados e expressões culturais de Angola",
      url: "https://dicionarioangolano.com",
      logo: "https://dicionarioangolano.com/logo.png",
      foundingDate: "2024",
      founder: {
        "@type": "Person",
        name: "Freddy Danilo",
        url: "https://freddydanilo.com",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "freddydanilo2001@gmail.com",
        contactType: "customer service",
      },
      sameAs: ["https://freddydanilo.com", "https://twitter.com/freddydanilo"],
    },

    website: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Dicionário angolano",
      description:
        "Dicionário exclusivo do português angolano com palavras, significados e expressões culturais de Angola",
      url: "https://dicionarioangolano.com",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://dicionarioangolano.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
      publisher: {
        "@type": "Organization",
        name: "Dicionário angolano",
        logo: "https://dicionarioangolano.com/logo.png",
      },
    },
  },

  globalKeywords: [
    "dicionário angolano",
    "português de angola",
    "vocabulário angolano",
    "expressões angolanas",
    "linguagem angolana",
    "cultura angolana",
    "educação linguística",
    "português africano",
    "língua portuguesa",
    "recursos educacionais",
    "linguística lusófona",
    "variação linguística",
    "português lusófono",
    "angola educação",
    "dicionário português",
    "significados palavras",
    "definições angola",
    "expressões culturais",
    "tradição oral angolana",
    "patrimônio linguístico",
  ],
};

// Helper function to generate word-specific structured data
export function generateWordStructuredData(word: Word) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: word.word,
    description: word.means.join(", "),
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Dicionário de Português de Angola",
      description: "Dicionário exclusivo do português angolano",
      url: "https://dicionarioangolano.com",
    },
    termCode: word.word,
    url: `https://dicionarioangolano.com/word/${word.word}`,
    image: `https://dicionarioangolano.com/words/${word.word}.png`,
    publisher: {
      "@type": "Organization",
      name: "Dicionário angolano",
      url: "https://dicionarioangolano.com",
    },
    datePublished: new Date().toISOString(),
    dateModified: new Date().toISOString(),
    author: {
      "@type": "Person",
      name: "Freddy Danilo",
      url: "https://freddydanilo.com",
    },
    inLanguage: "pt-AO",
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      educationalFramework: "Língua Portuguesa",
      targetName: "Variação Linguística",
    },
    learningResourceType: "Definition",
    educationalUse: "study",
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
  };
}
