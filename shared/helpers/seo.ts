import { Metadata } from "next";

/**
 * Central metadata builder for every page.
 *
 * WHY IT WAS REWRITTEN
 * --------------------
 * Next.js REPLACES the parent layout's `robots` object with whatever a page
 * returns — it is not merged. The old helper returned
 * `googleBot: { index, follow }`, which silently dropped
 * `max-image-preview: large` (set in the root layout) on all ~32 pages that use
 * it. Without that directive Google may only show a small thumbnail of an
 * image, which effectively removes the site from Google Images.
 *
 * The helper now always emits the full set of image/snippet directives, plus
 * consistent hreflang, canonical URLs and Open Graph locale alternates.
 */

const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_URL_NAKED ||
  process.env.NEXT_PUBLIC_URL ||
  "https://dicionarioangolano.com"
).replace(/\/+$/, "");

const SITE_NAME = "Dicionário de Português de Angola";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/banner.webp`;
const PUBLISHER_NAME = "Dicionário Angolano";
const AUTHOR_NAME = "Freddy Danilo";
const AUTHOR_URL = "https://freddydanilo.com";

export type SeoLocale = "pt" | "en";

export interface SeoImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

export interface SEOProps {
  title: string;
  description: string;
  /** Full URL or path. The locale prefix is stripped and rebuilt per locale. */
  url: string;
  image?: string;
  /** Extra images (e.g. the word illustration) declared to Google Images. */
  images?: SeoImage[];
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  /** Accepts a comma-separated string (as stored in the DB) or an array. */
  keywords?: string | string[];
  authors?: string[];
  section?: string;
  noindex?: boolean;
  lang?: string;
}

/** Strips the origin, any locale segment and the query string from a URL. */
function toLocaleNeutralPath(url: string): string {
  let path = url.replace(/^https?:\/\/[^/]+/, "");
  path = path.replace(/^\/(pt|en)(?=\/|$)/, "");
  path = path.replace(/\?.*$/, "").replace(/#.*$/, "");
  if (!path.startsWith("/")) path = `/${path}`;
  if (path === "/") return "";
  return path.replace(/\/+$/, "");
}

function localeUrls(url: string) {
  const path = toLocaleNeutralPath(url);
  const pt = `${SITE_ORIGIN}/pt${path}`;
  const en = `${SITE_ORIGIN}/en${path}`;
  return { pt, en, xDefault: pt, path };
}

function absolute(imageUrl: string): string {
  if (/^https?:\/\//.test(imageUrl)) return imageUrl;
  return `${SITE_ORIGIN}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
}

export function getStandardMetadata({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
  images = [],
  type = "website",
  publishedTime,
  modifiedTime,
  tags = [],
  keywords = [],
  authors = [AUTHOR_NAME],
  section = "Cultura e Linguística",
  noindex = false,
  lang,
}: SEOProps): Metadata {
  const isArticle = type === "article";
  const { pt: ptUrl, en: enUrl, xDefault } = localeUrls(url);

  const locale: SeoLocale = lang === "en" ? "en" : "pt";
  const canonical = locale === "en" ? enUrl : ptUrl;
  const otherLocale = locale === "en" ? "pt" : "en";

  const primaryImage = absolute(image);
  const extraImages = images.map((item) => ({
    url: absolute(item.url),
    width: item.width ?? 1200,
    height: item.height ?? 630,
    alt: item.alt || title,
  }));

  // The DB stores keywords as a comma-separated string; Next accepts both.
  const normalizedKeywords = Array.isArray(keywords)
    ? keywords
    : typeof keywords === "string" && keywords.trim()
      ? keywords
          .split(",")
          .map((keyword) => keyword.trim())
          .filter(Boolean)
      : [];

  return {
    title,
    description,
    applicationName: SITE_NAME,
    authors: authors.map((name) => ({ name, url: AUTHOR_URL })),
    creator: AUTHOR_NAME,
    publisher: PUBLISHER_NAME,
    keywords: normalizedKeywords.length > 0 ? normalizedKeywords : undefined,
    category: section,
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: false, address: false, email: false },

    alternates: {
      canonical,
      languages: {
        pt: ptUrl,
        en: enUrl,
        "x-default": xDefault,
      },
    },

    // NOTE: this object REPLACES the layout's `robots`, so it must repeat the
    // image/snippet directives — omitting them disables large image previews.
    robots: {
      index: !noindex,
      follow: true,
      googleBot: {
        index: !noindex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      url: canonical,
      type,
      title,
      description,
      siteName: SITE_NAME,
      locale: locale === "pt" ? "pt_PT" : "en_US",
      alternateLocale: otherLocale === "pt" ? "pt_PT" : "en_US",
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 630,
          alt: title,
        },
        ...extraImages,
      ],
      ...(isArticle && {
        publishedTime,
        modifiedTime,
        authors,
        tags,
        section,
      }),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: primaryImage, alt: title }],
      creator: "@freddydanilo",
      site: "@freddydanilo",
    },

    other: {
      "geo.country": "AO",
      "geo.region": "Angola",
    },
  };
}

/** Absolute site origin, for code that needs to build canonical URLs. */
export const siteOrigin = SITE_ORIGIN;
