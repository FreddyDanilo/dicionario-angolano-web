import { prisma } from "@/prisma/db";

export async function GET() {
  const BASE_URL = "https://dicionarioangolano.com";

  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      include: { categories: true },
    });

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${posts
  .map(
    (post) => `  <url>
    <loc>${BASE_URL}/blog/${post.slug}</loc>
    <news:news>
      <news:publication>
        <news:name>Dicionário Angolano</news:name>
        <news:language>pt</news:language>
      </news:publication>
      <news:publication_date>${post.createdAt.toISOString()}</news:publication_date>
      <news:title><![CDATA[${post.title}]]></news:title>
      <news:keywords><![CDATA[${post.categories.map((cat) => cat.name).join(", ")}, português de angola, dicionário angolano, cultura angolana]]></news:keywords>
    </news:news>
    <lastmod>${post.updatedAt?.toISOString() || post.createdAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Error generating news sitemap:", error);
    return new Response("Error generating news sitemap", { status: 500 });
  }
}
