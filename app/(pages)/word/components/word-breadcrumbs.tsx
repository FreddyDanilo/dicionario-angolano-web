import { Word } from "@/interfaces/word";

interface WordBreadcrumbsProps {
  word: Word;
}

export function WordBreadcrumbs({ word }: WordBreadcrumbsProps) {
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: "https://dicionarioangolano.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Dicionário",
        item: "https://dicionarioangolano.com/words",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Categoria ${word.word.charAt(0).toUpperCase()}`,
        item: `https://dicionarioangolano.com/category/${word.word.charAt(0).toLowerCase()}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: word.word,
        item: `https://dicionarioangolano.com/word/${word.word}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbStructuredData),
      }}
    />
  );
}
