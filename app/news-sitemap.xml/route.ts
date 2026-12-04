import { getPublicPosts } from "@/domains/blog/data-access/post.repository";
import { cdata, cleanText, escapeXml, isoDate } from "@/shared/helpers/xml";

/**
 * Google News sitemap.
 *
 * WHY THIS WAS REWRITTEN
 * ----------------------
 * The previous version listed EVERY article ever published. The Google News
 * sitemap specification is explicit: it must contain only articles published
 * in the **last two days** (and at most 1,000 URLs). A sitemap that violates
 * that rule is discarded, which means none of the articles in it get the fast
 * News crawl — the exact opposite of the intent.
 *
 * Also removed: `<news:keywords>`, which Google deprecated and ignores.
 *
 * The 48-hour window is evaluated when the route is regenerated (hourly), so
 * articles drop out of the file automatically as they age.
 */
export const revalidate = 3600;

const BASE_URL = "https://dicionarioangolano.com";
const PUBLICATION_NAME = "Dicionário Angolano";
const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000; // Google News: last 2 days
const MAX_URLS = 1000; // Google News hard limit

interface NewsEntry {
  loc: string;
  publicationDate: string;
  title: string;
  lastmod: string | null;
}

async function buildNewsEntries(): Promise<NewsEntry[]> {
  const since = Date.now() - NEWS_WINDOW_MS;

  /*
   * ⚠️ The 48-hour window is applied IN JAVASCRIPT, not in the SQL `where`.
   *
   * This database stores `Post.createdAt` as SQLite TEXT while Prisma binds a
   * JS Date as an INTEGER. In SQLite every TEXT value sorts greater than every
   * INTEGER one, so `where: { createdAt: { gte: since } }` matches EVERY row —
   * verified: it returned all 56 posts, including articles from March 2025.
   * A news sitemap containing year-old articles is discarded by Google News,
   * which defeats its entire purpose.
   *
   * The dataset is tiny (tens of posts) and ordering by `createdAt` is still
   * correct because all values share the same TEXT type, so filtering after
   * the fetch is both correct and cheap.
   */
  const posts = await getPublicPosts();

  const entries: NewsEntry[] = [];

  for (const post of posts) {
    const created = post.createdAt ? new Date(post.createdAt).getTime() : NaN;
    if (!Number.isFinite(created) || created < since) continue;

    const publicationDate = isoDate(post.createdAt);
    const title = cleanText(post.title);

    if (!publicationDate || !title || !post.slug) continue;

    /*
     * Only the Portuguese URL is listed.
     *
     * The articles are written in Portuguese; the /en/ route renders the same
     * Portuguese body. Declaring `<news:language>en</news:language>` for it was
     * a language misdeclaration, which can invalidate the whole news sitemap.
     * One honest entry per article is better than two contradictory ones.
     */
    entries.push({
      loc: `${BASE_URL}/pt/blog/${encodeURIComponent(post.slug)}`,
      publicationDate,
      title,
      lastmod: isoDate(post.updatedAt) ?? publicationDate,
    });
  }

  return entries.slice(0, MAX_URLS);
}

export async function GET() {
  try {
    const entries = await buildNewsEntries();

    const urls = entries
      .map(
        (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(PUBLICATION_NAME)}</news:name>
        <news:language>pt</news:language>
      </news:publication>
      <news:publication_date>${entry.publicationDate}</news:publication_date>
      <news:title>${cdata(entry.title)}</news:title>
    </news:news>${
      entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ""
    }
  </url>`,
      )
      .join("\n");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control":
          "public, max-age=3600, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Error generating news sitemap:", error);
    return new Response("Error generating news sitemap", { status: 500 });
  }
}
