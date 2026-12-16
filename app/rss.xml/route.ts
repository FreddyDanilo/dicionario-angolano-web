import { getPublicPosts } from "@/domains/blog/data-access/post.repository";
import { Feed } from "feed";

/**
 * PERF/COST: without a static opt-in Next renders this handler on every
 * request, invoking a function and querying the data layer each time.
 * `revalidate` makes it an ISR route that is prerendered at build time and refreshed
 * hourly, so the CDN serves virtually all traffic.
 */
export const revalidate = 3600;

export async function GET() {
  const posts = await getPublicPosts();

  const feed = new Feed({
    title: "Dicionário Angolano",
    description: "Cultura e Linguística Angolana",
    id: "https://dicionarioangolano.com/",
    link: "https://dicionarioangolano.com/",
    language: "pt",
    image: "https://dicionarioangolano.com/logo.webp",
    favicon: "https://dicionarioangolano.com/favicon.ico",
    copyright: `All rights reserved ${new Date().getFullYear()}, Freddy Danilo`,
    updated: new Date(),
    generator: "Feed for Node.js",
    feedLinks: {
      rss: "https://dicionarioangolano.com/rss.xml",
    },
    author: {
      name: "Freddy Danilo",
      email: "freddy@dicionarioangolano.com",
      link: "https://freddydanilo.com",
    },
  });

  posts.forEach((post) => {
    ["pt", "en"].forEach((lang) => {
      feed.addItem({
        title: post.title,
        id: `https://dicionarioangolano.com/${lang}/blog/${post.slug}`,
        link: `https://dicionarioangolano.com/${lang}/blog/${post.slug}`,
        description: post.resume,
        content: post.content,
        author: [
          {
            name: post.authorName,
          },
        ],
        category: post.categories.map((cat: any) => ({ name: cat.name })),
        date: post.createdAt,
      });
    });
  });

  return new Response(feed.rss2(), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
