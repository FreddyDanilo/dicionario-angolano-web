/**
 * Submits URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * WHAT THIS DOES AND DOES NOT DO
 * ------------------------------
 * IndexNow gives near-INSTANT indexing on Bing and the engines that share its
 * index - including the results behind Microsoft Copilot and ChatGPT search.
 *
 * It does NOT submit to Google. Google is not an IndexNow participant and has
 * no public instant-submit API for ordinary pages (its Indexing API is
 * documented as being for JobPosting and BroadcastEvent only). Google's fast
 * paths are the ones already implemented in this repo:
 *   - <lastmod> in sitemap.xml derived from real git dates
 *   - news-sitemap.xml restricted to the last 48 h
 *   - "Request indexing" in Search Console for individual URLs
 *
 * USAGE
 *   npm run seo:indexnow              # submit the whole sitemap
 *   npm run seo:indexnow -- <url>...  # submit specific URLs
 *   npm run seo:indexnow -- --dry-run # show what would be sent
 *
 * Run it AFTER a deployment, once the new URLs are live.
 */
const fs = require("fs");
const path = require("path");

const HOST = "dicionarioangolano.com";
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://www.bing.com/indexnow";

// IndexNow accepts at most 10,000 URLs per request.
const MAX_URLS_PER_REQUEST = 10_000;

function readKey() {
  // The key lives in a file named "<key>.txt" at the site root.
  const candidates = fs
    .readdirSync(path.resolve("public"))
    .filter((file) => /^[a-f0-9]{32}\.txt$/.test(file));

  if (candidates.length === 0) {
    throw new Error(
      "No IndexNow key file found in public/ (expected <32 hex chars>.txt).",
    );
  }
  if (candidates.length > 1) {
    throw new Error(
      `Found ${candidates.length} IndexNow key files; keep exactly one:\n  ${candidates.join("\n  ")}`,
    );
  }

  const key = candidates[0].replace(/\.txt$/, "");
  const declared = fs
    .readFileSync(path.resolve("public", candidates[0]), "utf8")
    .trim();

  if (declared !== key) {
    throw new Error(
      `public/${candidates[0]} must contain exactly the key "${key}" (found "${declared}").`,
    );
  }

  return key;
}

async function fetchSitemapUrls() {
  const response = await fetch(SITEMAP_URL, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`Could not fetch ${SITEMAP_URL} (HTTP ${response.status})`);
  }

  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].replace(/&amp;/g, "&").trim(),
  );

  return [...new Set(urls)];
}

async function submit(urls, key, dryRun) {
  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls,
  };

  if (dryRun) {
    console.log("[indexnow] dry run - payload that would be sent:");
    console.log(JSON.stringify({ ...payload, urlList: payload.urlList.slice(0, 5) }, null, 2));
    console.log(`[indexnow] ...and ${Math.max(0, urls.length - 5)} more URL(s)`);
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  // IndexNow returns 200 or 202 on success.
  if (response.status === 200 || response.status === 202) {
    console.log(`[indexnow] submitted ${urls.length} URL(s) - HTTP ${response.status}`);
    return;
  }

  const body = await response.text().catch(() => "");
  throw new Error(
    `IndexNow rejected the submission: HTTP ${response.status} ${body.slice(0, 300)}`,
  );
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const explicitUrls = args.filter((arg) => !arg.startsWith("--"));

  const key = readKey();
  console.log(`[indexnow] key ${key}`);

  const urls =
    explicitUrls.length > 0 ? explicitUrls : await fetchSitemapUrls();

  console.log(`[indexnow] ${urls.length} URL(s) to submit`);

  for (let index = 0; index < urls.length; index += MAX_URLS_PER_REQUEST) {
    const batch = urls.slice(index, index + MAX_URLS_PER_REQUEST);
    await submit(batch, key, dryRun);
  }
}

main().catch((error) => {
  console.error(`[indexnow] ${error.message}`);
  process.exitCode = 1;
});
