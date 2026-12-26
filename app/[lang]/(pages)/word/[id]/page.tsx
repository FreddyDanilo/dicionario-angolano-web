import {
  BannerHorizontalAds,
  BannerMultiplexAds,
  BannerSidebarStickyAds,
} from "@/shared/ui/ads/banner-horizontal-ads";
import { Newsletter } from "@/domains/newsletter/presentation/newsletter";
import { RandomWord } from "@/domains/dictionary/presentation/random-word";
import { getWord, getRandomWordsPool } from "@/domains/dictionary/data-access/word.queries";
import { Metadata } from "next";
import { getStandardMetadata, siteOrigin } from "@/shared/helpers/seo";
import { serializeJsonLd } from "@/shared/helpers/json-ld";
import { wordIllustrationUrl } from "@/shared/helpers/media";
import { imageLicenseFields } from "@/shared/helpers/image-license";
import { notFound } from "next/navigation";
import { WordDetailBreadcrumbs } from "../components/word-detail-breadcrumbs";
import { WordDetails } from "../components/word-details";
import contentManifest from "@/assets/content-manifest.json";

import { Locale } from "@/i18n.config";

/*
 * On-demand static generation with permanent caching (`revalidate = false`).
 *
 * Prerendering all ~1,738 word pages at build time produced ~443 MB of build
 * artifacts and scaled linearly with dictionary growth. With `dynamicParams = true`
 * and `revalidate = false`, each word page is generated once on first request
 * (in ~20ms from the in-memory JSON snapshot) and cached permanently on the CDN
 * until the next deploy. Unknown words return a clean 404 via `notFound()`.
 */
export const revalidate = false;
export const dynamicParams = true;

/** Real content date (git-derived) instead of the ISR regeneration time. */
const CONTENT_UPDATED_AT =
  contentManifest.sources.words ?? contentManifest.latestContentChange;

export async function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ id: string; lang: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id, lang } = await props.params;
  const { word } = getWord({ word: id });
  const isPt = lang === 'pt';

  if (!word) {
    return getStandardMetadata({
    lang,
      title: isPt ? "Palavra não encontrada" : "Word not found",
      description: isPt
        ? "A palavra pesquisada não foi encontrada no Dicionário de Português de Angola."
        : "The searched word was not found in the Angolan Portuguese Dictionary.",
      url: `https://dicionarioangolano.com/word/${id}`,
      noindex: true,
    });
  }

  const meaningsText = word.meanings.slice(0, 2).join(" | ");
  
  let richDescription = isPt 
    ? `O que significa ${word.word} em Angola? Definição: ${meaningsText}.`
    : `What does ${word.word} mean in Angola? Definition: ${word.englishMeanings?.slice(0, 2).join(" | ") || meaningsText}.`;
  
  if (word.synonyms && word.synonyms.length > 0) {
    richDescription += isPt 
      ? ` Sinónimos: ${word.synonyms.slice(0, 3).join(", ")}.`
      : ` Synonyms: ${word.synonyms.slice(0, 3).join(", ")}.`;
  }
  
  if (word.examples && word.examples.length > 0) {
    const example = word.examples[0].angolan;
    if ((richDescription.length + example.length) < 140) {
      richDescription += ` Ex: "${example}"`;
    }
  }

  if (richDescription.length > 157) {
    richDescription = richDescription.substring(0, 157).trim() + "...";
  }

  return {
    ...getStandardMetadata({
    lang,
      title: isPt ? `Significado de ${word.word} - Dicionário Angolano` : `Meaning of ${word.word} - Angolan Dictionary`,
      description: richDescription,
      url: `https://dicionarioangolano.com/word/${word.word}`,
      // The illustration IS the social image for a word page. Passing it once
      // here avoids emitting duplicate og:image tags. It is the locale's own
      // card: the English one is signed "Angolan Dictionary".
      image: wordIllustrationUrl(word.word, isPt ? "pt" : "en"),
    }),
    keywords: [
      `${word.word} significado`,
      `${word.word} dicionário angolano`,
      `${word.word} português angola`,
      "dicionário português angolano",
      "vocabulário angolano",
      "expressões angolanas",
      "linguagem de angola",
      "cultura angolana",
      ...word.meanings.slice(0, 3).map((m) => `${m.toLowerCase()} angola`),
      ...word.englishMeanings
        .slice(0, 3)
        .map((m) => `${m.toLowerCase()} portuguese`),
      `significado ${word.word}`,
      `definição ${word.word}`,
      `${word.word} em angolano`,
      "educação linguística",
      "recursos educacionais angola",
    ].join(", "),
    publisher: "Dicionário angolano",
  };
}

export default async function WordPage(props: Props) {
  const { id, lang } = await props.params;
  const { word } = getWord({ word: id });
  const isPt = lang === 'pt';

  if (!word) notFound();

  const randomWordPool = getRandomWordsPool(30);

  const pageUrl = `${siteOrigin}/${lang}/word/${encodeURIComponent(word.word)}`;
  const illustrationLang = isPt ? "pt" : "en";
  const illustrationUrl = wordIllustrationUrl(word.word, illustrationLang);
  const illustrationAlt = isPt
    ? `Cartão ilustrado da palavra angolana "${word.word}"`
    : `Illustrated card for the Angolan Portuguese word "${word.word}"`;

  /*
   * The definition carried by the `ImageObject` should be in the page's own
   * language - an English page whose image description is Portuguese gives
   * Google Images nothing to match an English query against. Falls back to the
   * Portuguese meanings for the (few) entries without a translation.
   */
  const imageDescription = (
    isPt || !word.englishMeanings?.length
      ? word.meanings
      : word.englishMeanings
  )
    .slice(0, 2)
    .join("; ");

  /**
   * A single `@graph` instead of two competing top-level schemas.
   *
   * The page previously emitted BOTH a `DefinedTerm` and an `article`
   * SchemaOrg block, plus an `image` string. Conflicting entities on one URL
   * make rich-result eligibility ambiguous. The image is now an explicit
   * `ImageObject` (what Google Images reads: `contentUrl` + `caption` + `name`)
   * and real git-derived dates replace `new Date()`.
   */
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${pageUrl}#term`,
        name: word.word,
        description: (
          isPt || !word.englishMeanings?.length
            ? word.meanings
            : word.englishMeanings
        ).join("; "),
        termCode: word.word,
        url: pageUrl,
        image: { "@id": `${pageUrl}#primaryimage` },
        inLanguage: lang === "en" ? "en" : "pt",
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          "@id": `${siteOrigin}/#dictionary`,
          name: isPt
            ? "Dicionário de Português de Angola"
            : "Angolan Portuguese Dictionary",
          description: isPt
            ? "Dicionário exclusivo do português angolano"
            : "Exclusive dictionary of Angolan Portuguese",
          url: siteOrigin,
        },
        ...(word.partOfSpeech?.length
          ? { additionalType: word.partOfSpeech.join(", ") }
          : {}),
        ...(word.synonyms?.length ? { sameAs: word.synonyms } : {}),
      },
      {
        "@type": "ImageObject",
        "@id": `${pageUrl}#primaryimage`,
        contentUrl: illustrationUrl,
        url: illustrationUrl,
        name: `${word.word} - ${isPt ? "Dicionário de Português de Angola" : "Angolan Portuguese Dictionary"}`,
        caption: illustrationAlt,
        description: imageDescription,
        width: { "@type": "QuantitativeValue", value: 1200 },
        height: { "@type": "QuantitativeValue", value: 630 },
        encodingFormat: "image/webp",
        representativeOfPage: true,
        inLanguage: lang === "en" ? "en" : "pt",
        // Licence/credit/creator metadata Search Console reports as missing otherwise.
        ...imageLicenseFields(illustrationLang),
        ...(CONTENT_UPDATED_AT ? { datePublished: CONTENT_UPDATED_AT } : {}),
        ...(CONTENT_UPDATED_AT ? { dateModified: CONTENT_UPDATED_AT } : {}),
      },
      // NOTE: no BreadcrumbList here - the <Breadcrumbs> component rendered
      // above already emits one, and two would be a conflicting duplicate.
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredData),
        }}
      />

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-4 p-4 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4 md:min-h-[70vh]">
          <WordDetailBreadcrumbs word={word.word} />

          <BannerHorizontalAds />

          <main>
            <WordDetails word={word} lang={lang as Locale} />
          </main>
        </div>

        <aside className="grid gap-4 md:sticky md:top-24" aria-label="Sidebar">
          <RandomWord pool={randomWordPool} />
          <BannerSidebarStickyAds />
        </aside>
      </div>

      <div className="mx-auto mb-4 w-full max-w-[1080px] px-4">
        <BannerMultiplexAds />
      </div>

      <Newsletter />
    </>
  );
}
