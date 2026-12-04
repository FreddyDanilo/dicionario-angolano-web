import Image from "next/image";
import { Locale } from "@/i18n.config";
import { wordIllustrationPath } from "@/shared/helpers/media";

interface Props {
  word: string;
  lang: Locale;
  meanings: string[];
  englishMeanings?: string[];
}

/**
 * The word's illustration, rendered as a real page image.
 *
 * WHY THIS MATTERS FOR SEARCH
 * ---------------------------
 * All 869 illustrations existed only as `og:image` / JSON-LD `image` values and
 * were never placed in the document body. Google Images indexes images that
 * appear on the page, so none of them could rank. This component puts the image
 * in the DOM with a descriptive `alt`, a `title`, explicit dimensions and a
 * `figcaption`, which is what Google Images actually reads.
 *
 * The card is locale-specific: the artwork is signed "Dicionário Angolano" in
 * Portuguese and "Angolan Dictionary" in English, so this picks the file that
 * matches the page. `key={lang}` makes the swap explicit — React would
 * otherwise reuse the `<img>` node and keep showing the old artwork until the
 * new file finished downloading after a language switch.
 *
 * Accessibility and SEO agree here: the alt text is a real description of what
 * the image shows, not a keyword list.
 */
export function WordIllustration({ word, lang, meanings, englishMeanings }: Props) {
  const isPt = lang === "pt";

  const summary = meanings.slice(0, 2).join("; ");
  const englishSummary = (englishMeanings ?? []).slice(0, 2).join("; ");

  const alt = isPt
    ? `Cartão ilustrado da palavra angolana "${word}": ${summary}`
    : `Illustrated card for the Angolan Portuguese word "${word}": ${englishSummary || summary}`;

  const caption = isPt
    ? `"${word}" no Dicionário de Português de Angola`
    : `"${word}" in the Angolan Portuguese Dictionary`;

  const title = isPt
    ? `${word} — significado no português angolano`
    : `${word} — meaning in Angolan Portuguese`;

  return (
    // Matches the sibling blocks on this page (`rounded-3xl bg-gray-50 p-6`
    // in word-details.tsx). The border is needed here and not on the siblings:
    // the illustrations ship their own near-white background, so without an
    // outline the image melts into the `bg-gray-50` card behind it.
    <figure className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-50">
      <Image
        key={lang}
        src={wordIllustrationPath(word, lang)}
        alt={alt}
        title={title}
        width={1200}
        height={630}
        sizes="(max-width: 768px) 100vw, 720px"
        className="h-auto w-full"
        // Not the LCP element on this page (the H1 is), so it can be deferred.
        loading="lazy"
        decoding="async"
      />
      <figcaption className="px-4 py-3 text-center text-sm text-gray-500">
        {caption}
      </figcaption>
    </figure>
  );
}
