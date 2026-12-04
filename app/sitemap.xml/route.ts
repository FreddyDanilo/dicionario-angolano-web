import { getCategories } from "@/domains/blog/data-access/category.queries";
import { getWords } from "@/domains/dictionary/data-access/word.queries";
import { getPublicPosts } from "@/domains/blog/data-access/post.repository";
import { getPublicCategories } from "@/domains/blog/data-access/category.repository";
import { cdata, cleanText, escapeXml } from "@/shared/helpers/xml";
import { wordIllustrationUrl } from "@/shared/helpers/media";
import contentManifest from "@/assets/content-manifest.json";

/**
 * XML sitemap.
 *
 * REWRITTEN FOR INDEXING SPEED
 * ----------------------------
 * 1. `<lastmod>` is now REAL. It used to be `new Date()` for every word and
 *    category, so each deploy claimed all ~2,000 URLs had just changed. Google
 *    ignores `lastmod` it cannot trust - which threw away the strongest signal
 *    available for getting changed pages recrawled quickly. Dates now come from
 *    `assets/content-manifest.json`, generated from git history.
 *
 * 2. Image entries were added (`<image:image>` with title and caption). The word
 *    illustrations are rendered page images now, so they are eligible for
 *    Google Images - and each URL submits the card of its own locale (the
 *    English pages the one signed "Angolan Dictionary").
 *
 * 3. Everything is XML-escaped / CDATA-wrapped via shared helpers, so a title
 *    containing `&` or `]]>` can no longer invalidate the whole document (an
 *    invalid sitemap means none of its URLs get crawled).
 */
export const dynamic = "force-static";

const BASE_URL = "https://dicionarioangolano.com";

/** Real content dates, produced by scripts/generate-content-manifest.js. */
const WORDS_LASTMOD =
  contentManifest.sources.words ?? contentManifest.latestContentChange;
const THUMBS_LASTMOD =
  contentManifest.sources.wordThumbnails ?? contentManifest.latestContentChange;

type ChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

interface SitemapImage {
  loc: string;
  title: string;
  caption: string;
}

/**
 * Images are declared per locale.
 *
 * A word's illustration is rendered twice (`scripts/generate-thumbs.js`): the
 * Portuguese card is signed "Dicionário Angolano", the English one "Angolan
 * Dictionary". Submitting the Portuguese file for the English URL tells Google
 * Images that an English page's image is signed in Portuguese - the sitemap is
 * where the association is made explicit.
 */
type SitemapLocale = "pt" | "en";

interface SitemapEntry {
  path: string;
  lastModified: string | null;
  changeFrequency: ChangeFreq;
  priority: number;
  images?: Partial<Record<SitemapLocale, SitemapImage[]>>;
}

interface StaticPageConfig {
  path: string;
  priority: number;
  changeFrequency: ChangeFreq;
  lastModified?: string | null;
}

const staticPagesConfig: StaticPageConfig[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "words", priority: 0.9, changeFrequency: "daily" },
  { path: "blog", priority: 0.9, changeFrequency: "daily" },
  { path: "search", priority: 0.8, changeFrequency: "weekly" },
  { path: "statistics", priority: 0.6, changeFrequency: "weekly" },
  { path: "about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "contribute", priority: 0.7, changeFrequency: "monthly" },
  { path: "open-source", priority: 0.7, changeFrequency: "monthly" },
  { path: "educational-resources", priority: 0.8, changeFrequency: "monthly" },
  { path: "study-guides", priority: 0.7, changeFrequency: "monthly" },
  { path: "exercises", priority: 0.7, changeFrequency: "monthly" },
  { path: "teacher-resources", priority: 0.7, changeFrequency: "monthly" },
  { path: "language-history", priority: 0.7, changeFrequency: "monthly" },
  { path: "transparency", priority: 0.6, changeFrequency: "monthly" },
  { path: "privacy-policy", priority: 0.5, changeFrequency: "yearly" },
  { path: "cookie-policy", priority: 0.5, changeFrequency: "yearly" },
  { path: "terms-of-use", priority: 0.5, changeFrequency: "yearly" },
  { path: "disclaimer", priority: 0.5, changeFrequency: "yearly" },
  // NOTE: `api` is intentionally absent - that page is `noindex`, and
  // submitting a noindex URL in a sitemap produces "Submitted URL marked
  // 'noindex'" errors in Search Console.
  { path: "content-policy", priority: 0.6, changeFrequency: "yearly" },
  {
    path: "potential-policy-violations",
    priority: 0.6,
    changeFrequency: "yearly",
  },
  { path: "editorial-guidelines", priority: 0.6, changeFrequency: "yearly" },
];

function locFor(locale: string, path: string): string {
  return path === "" ? `${BASE_URL}/${locale}` : `${BASE_URL}/${locale}/${path}`;
}

function renderImages(images: SitemapImage[] | undefined): string {
  if (!images || images.length === 0) return "";

  return images
    .map(
      (image) => `
    <image:image>
      <image:loc>${escapeXml(image.loc)}</image:loc>
      <image:title>${cdata(image.title)}</image:title>
      <image:caption>${cdata(image.caption)}</image:caption>
    </image:image>`,
    )
    .join("");
}

export async function GET() {
  try {
    const [wordsData, categoriesData, prismaPosts, prismaCategories] =
      await Promise.all([
        getWords(),
        getCategories(),
        getPublicPosts(),
        getPublicCategories(),
      ]);

    // Blog freshness now comes from the posts themselves (Firestore has no
    // file mtime to read at build time).
    const blogLastMod =
      prismaPosts
        .map((post) => new Date(post.updatedAt))
        .filter((date) => !Number.isNaN(date.getTime()))
        .sort((a, b) => b.getTime() - a.getTime())[0]
        ?.toISOString() ?? null;

    const entries: SitemapEntry[] = [];

    for (const page of staticPagesConfig) {
      entries.push({
        path: page.path,
        lastModified: page.lastModified ?? blogLastMod,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      });
    }

    // Dictionary entries - the highest-value pages for organic search.
    for (const word of wordsData.words) {
      const encoded = encodeURIComponent(word.word);

      const ptCaption = cleanText(
        word.meanings?.slice(0, 2).join("; ") || word.word,
      ).slice(0, 200);
      const enCaption = cleanText(
        word.englishMeanings?.slice(0, 2).join("; ") ||
          word.meanings?.slice(0, 2).join("; ") ||
          word.word,
      ).slice(0, 200);

      entries.push({
        path: `word/${encoded}`,
        lastModified: WORDS_LASTMOD,
        changeFrequency: "monthly",
        priority: 0.9,
        images: {
          pt: [
            {
              loc: wordIllustrationUrl(word.word, "pt", BASE_URL),
              title: `${word.word} - Dicionário Angolano`,
              caption: ptCaption || word.word,
            },
          ],
          en: [
            {
              loc: wordIllustrationUrl(word.word, "en", BASE_URL),
              title: `${word.word} - Angolan Dictionary`,
              caption: enCaption || word.word,
            },
          ],
        },
      });
    }

    // Letter index pages (a-z).
    for (const category of categoriesData.categories) {
      entries.push({
        path: `category/${encodeURIComponent(category)}`,
        lastModified: WORDS_LASTMOD,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    // Blog articles.
    for (const post of prismaPosts) {
      const cover = post.coverUrl
        ? post.coverUrl.startsWith("http")
          ? post.coverUrl
          : `${BASE_URL}${post.coverUrl}`
        : null;

      entries.push({
        path: `blog/${encodeURIComponent(post.slug)}`,
        lastModified: post.updatedAt?.toISOString() ?? null,
        changeFrequency: "weekly",
        priority: 0.8,
        // Article covers are locale-neutral: the same file serves both URLs.
        images: cover
          ? {
              pt: [
                {
                  loc: cover,
                  title: cleanText(post.title),
                  caption: cleanText(
                    post.categories
                      ?.map((category) => category.name)
                      .join(", ") || post.title,
                  ),
                },
              ],
              en: [
                {
                  loc: cover,
                  title: cleanText(post.title),
                  caption: cleanText(
                    post.categories
                      ?.map((category) => category.name)
                      .join(", ") || post.title,
                  ),
                },
              ],
            }
          : undefined,
      });
    }

    // Blog category pages and their paginated listings.
    for (const category of prismaCategories) {
      entries.push({
        path: `blog/categories/${encodeURIComponent(category.slug)}`,
        lastModified: blogLastMod,
        changeFrequency: "weekly",
        priority: 0.8,
      });

      try {
        const postsCount = prismaPosts.filter((post) =>
          post.categories.some((item) => item.slug === category.slug),
        ).length;
        const totalPages = Math.ceil(postsCount / 16);

        for (let page = 2; page <= totalPages; page++) {
          entries.push({
            path: `blog/categories/${encodeURIComponent(category.slug)}/page/${page}`,
            lastModified: blogLastMod,
            changeFrequency: "weekly",
            priority: 0.7,
          });
        }
      } catch {
        // Pagination count is best-effort; never fail the whole sitemap.
      }
    }

    entries.sort((a, b) => b.priority - a.priority);

    const urls: string[] = [];

    for (const entry of entries) {
      const ptUrl = locFor("pt", entry.path);
      const enUrl = locFor("en", entry.path);
      const lastmod = entry.lastModified
        ? `\n    <lastmod>${entry.lastModified}</lastmod>`
        : "";

      for (const [locale, pageUrl] of [
        ["pt", ptUrl],
        ["en", enUrl],
      ] as const) {
        const images = renderImages(entry.images?.[locale]);
        urls.push(`  <url>
    <loc>${escapeXml(pageUrl)}</loc>${lastmod}
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
    <xhtml:link rel="alternate" hreflang="pt" href="${escapeXml(ptUrl)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enUrl)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(ptUrl)}"/>${images}
  </url>`);
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>`;

    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
      },
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return new Response("Error generating sitemap", { status: 500 });
  }
}
