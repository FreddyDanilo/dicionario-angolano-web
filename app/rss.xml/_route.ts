import { prisma } from "@/prisma/db";

export async function GET() {
  const BASE_URL = "https://dicionarioangolano.com";

  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      include: { categories: true },
    });

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dicionário Angolano - Blog</title>
    <description>Conteúdo educativo sobre o português de Angola, cultura angolana e linguística</description>
    <link>${BASE_URL}/blog</link>
    <language>pt-AO</language>
    <managingEditor>freddydanilo2001@gmail.com (Freddy Danilo)</managingEditor>
    <webMaster>freddydanilo2001@gmail.com (Freddy Danilo)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <generator>Next.js</generator>
    <category>Education</category>
    <category>Language</category>
    <category>Culture</category>
    <copyright>Copyright ${new Date().getFullYear()} Dicionário Angolano</copyright>
    <ttl>60</ttl>
    ${posts
      .map(
        (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.resume}]]></description>
      <link>${BASE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${post.slug}</guid>
      <pubDate>${post.createdAt.toUTCString()}</pubDate>
      <dc:creator><![CDATA[${post.author}]]></dc:creator>
      <category><![CDATA[${post.categories.map((cat) => cat.name).join(", ")}]]></category>
      <content:encoded><![CDATA[
        <p><img src="${BASE_URL}${post.coverUrl}" alt="${post.title}" style="width: 100%; height: auto;"/></p>
        <p>${post.resume}</p>
        <p><a href="${BASE_URL}/blog/${post.slug}">Leia mais...</a></p>
      ]]></content:encoded>
    </item>`,
      )
      .join("")}
  </channel>
</rss>`;

    return new Response(rss, {
      headers: {
        "Content-Type": "application/rss+xml",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Error generating RSS feed:", error);
    return new Response("Error generating RSS feed", { status: 500 });
  }
}
