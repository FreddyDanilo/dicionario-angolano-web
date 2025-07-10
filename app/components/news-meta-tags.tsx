interface NewsMetaTagsProps {
  title: string;
  description: string;
  publishedTime: string;
  modifiedTime?: string;
  author: string;
  section?: string;
  tags: string[];
  image: string;
}

export function NewsMetaTags({
  title,
  description,
  publishedTime,
  modifiedTime,
  author,
  section = "Cultura e Linguística",
  tags,
  image,
}: NewsMetaTagsProps) {
  const keywords = [
    ...tags,
    "português de angola",
    "cultura angolana",
    "educação",
    "linguística",
  ].join(", ");

  return (
    <>
      <meta name="news_keywords" content={keywords} />
      <meta name="article:published_time" content={publishedTime} />
      {modifiedTime && (
        <meta name="article:modified_time" content={modifiedTime} />
      )}
      <meta name="article:author" content={author} />
      <meta name="article:section" content={section} />
      <meta name="article:tag" content={tags.join(", ")} />

      <meta name="article:publisher" content="https://dicionarioangolano.com" />
      <meta
        name="syndication-source"
        content="https://dicionarioangolano.com"
      />

      <meta name="genre" content="Education" />
      <meta name="content-type" content="article" />
      <meta name="content-language" content="pt-AO" />

      <meta name="copyright" content="© 2025 Dicionário Angolano" />
      <meta name="rights" content="© 2025 Dicionário Angolano" />

      <meta name="geo.country" content="AO" />
      <meta name="geo.region" content="Angola" />
      <meta name="coverage" content="Angola" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="audience" content="all" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            description: description,
            image: image,
            author: {
              "@type": "Person",
              name: author,
            },
            publisher: {
              "@type": "Organization",
              name: "Dicionário Angolano",
              logo: {
                "@type": "ImageObject",
                url: "https://dicionarioangolano.com/logo.png",
              },
            },
            datePublished: publishedTime,
            dateModified: modifiedTime || publishedTime,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://dicionarioangolano.com/blog/${title.toLowerCase().replace(/\s+/g, "-")}`,
            },
            articleSection: section,
            inLanguage: "pt-AO",
            about: {
              "@type": "Thing",
              name: "Português de Angola",
              description: "Linguística e cultura angolana",
            },
            keywords: keywords,
            isAccessibleForFree: true,
            genre: "Education",
            locationCreated: {
              "@type": "Place",
              name: "Angola",
            },
          }),
        }}
      />
    </>
  );
}
