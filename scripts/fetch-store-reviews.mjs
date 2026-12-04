/**
 * Re-collects the store reviews shown on the home page.
 *
 * WHY A SCRIPT
 * ------------
 * The reviews on Google Play's app page are not behind a public API: they are
 * embedded in the page HTML as JSON fragments. Doing that by hand once is
 * fine; doing it again in six months is where invented quotes creep in. This
 * script fetches, parses and rewrites `reviews.ts` so the section can be
 * refreshed verbatim.
 *
 * WHAT IT DOES
 *   1. downloads the Play listing (`hl=pt`, the language the reviewers write
 *      in),
 *   2. pulls every review fragment out of the page (author, rating, text,
 *      publication day),
 *   3. keeps the 20 newest and rewrites the data file,
 *   4. reports the listing's "updated on" day, and with `--write-app-date`
 *      writes it into `public/app-version.json`.
 *
 * USAGE
 *   node scripts/fetch-store-reviews.mjs                  # dry run
 *   node scripts/fetch-store-reviews.mjs --write          # rewrite reviews.ts
 *   node scripts/fetch-store-reviews.mjs --write --write-app-date
 */
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const APP_ID = "com.freddudo.dicionariodeportuguesangola";
const PLAY_URL = `https://play.google.com/store/apps/details?id=${APP_ID}&hl=pt&gl=AO`;

const REVIEWS_PATH = path.resolve("app/[lang]/(pages)/(home)/reviews.ts");
const APP_VERSION_PATH = path.resolve("public/app-version.json");

const LIMIT = 20;

const write = process.argv.includes("--write");
const writeAppDate = process.argv.includes("--write-app-date");

/** Finds the balanced `[...]` that starts at `start`, ignoring brackets in strings. */
function balancedArrayAt(text, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < text.length; i++) {
    const char = text[i];

    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }

    if (char === '"') inString = true;
    else if (char === "[") depth++;
    else if (char === "]") {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }

  return null;
}

function extractReviews(html) {
  /*
   * A review fragment looks like:
   *   ["<uuid>",["<author>",[…avatar…]],5,null,"<text>",[<seconds>,<nanos>],…
   * The uuid prefix is what makes it findable without parsing the whole blob.
   */
  const START =
    /\["[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",\["/g;
  const byId = new Map();

  for (const match of html.matchAll(START)) {
    const raw = balancedArrayAt(html, match.index);
    if (!raw) continue;

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      continue;
    }

    const [id, authorBlock, rating, , text, timestamp] = data;

    if (typeof text !== "string" || typeof rating !== "number") continue;
    if (!Array.isArray(timestamp) || !Array.isArray(authorBlock)) continue;
    if (typeof authorBlock[0] !== "string") continue;

    byId.set(id, {
      author: authorBlock[0],
      rating,
      comment: text,
      date: new Date(timestamp[0] * 1000).toISOString().slice(0, 10),
      seconds: timestamp[0],
    });
  }

  return [...byId.values()]
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, LIMIT)
    .map(({ seconds, ...review }) => review);
}

/**
 * Reads the listing's "updated on" day, e.g. `6 de out. de 2026`.
 *
 * The month is spelled out for humans, so `new Date()` cannot parse it — hence
 * the explicit table. Unknown shapes return `null` (the caller then leaves the
 * committed date alone) instead of writing an invented one.
 */
const PT_MONTHS = {
  jan: 1,
  fev: 2,
  mar: 3,
  abr: 4,
  mai: 5,
  jun: 6,
  jul: 7,
  ago: 8,
  set: 9,
  out: 10,
  nov: 11,
  dez: 12,
};

function extractUpdatedOn(html) {
  const label = html.match(/>Atualizado em<\/div><div class="[^"]*">([^<]+)</);
  if (!label) return null;

  const parts = label[1].match(
    /(\d{1,2})\s+de\s+([a-zç]{3})\.?\s+de\s+(\d{4})/i,
  );
  if (!parts) return null;

  const month = PT_MONTHS[parts[2].toLowerCase()];
  if (!month) return null;

  return `${parts[3]}-${String(month).padStart(2, "0")}-${parts[1].padStart(2, "0")}`;
}

function renderReviewsFile(reviews) {
  const header = readFileSync(REVIEWS_PATH, "utf8").split(
    "export const REVIEWS",
  )[0];
  const today = new Date().toISOString().slice(0, 10);

  const body = reviews
    .map((review) =>
      [
        "  {",
        `    author: ${JSON.stringify(review.author)},`,
        `    rating: ${review.rating},`,
        `    comment:`,
        `      ${JSON.stringify(review.comment)},`,
        `    date: ${JSON.stringify(review.date)},`,
        `    source: "google-play",`,
        "  },",
      ].join("\n"),
    )
    .join("\n");

  const refreshedHeader = header.replace(
    /Collected on \d{4}-\d{2}-\d{2}/,
    `Collected on ${today}`,
  );

  return `${refreshedHeader}export const REVIEWS: StoreReview[] = [\n${body}\n];\n`;
}

/**
 * Runs the repo's own formatter over the generated file, so a refresh produces
 * a commit-ready diff instead of a formatting churn on the next commit. Purely
 * cosmetic: failing to format never fails the run.
 */
function formatWithPrettier(file) {
  try {
    execFileSync(
      path.resolve("node_modules/.bin/prettier"),
      ["--write", file],
      { stdio: "ignore" },
    );
  } catch {
    // Prettier not installed (or not executable): the file is still valid.
  }
}

const response = await fetch(PLAY_URL, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
    "Accept-Language": "pt-PT,pt;q=0.9",
  },
});

if (!response.ok) {
  console.error(`[reviews] Play listing returned HTTP ${response.status}`);
  process.exitCode = 1;
} else {
  const html = await response.text();
  const reviews = extractReviews(html);
  const updatedOn = extractUpdatedOn(html);

  console.log(
    `[reviews] ${reviews.length} review(s), ${reviews.at(-1)?.date} → ${reviews[0]?.date}`,
  );
  console.log(`[reviews] listing updated on: ${updatedOn ?? "not found"}`);

  if (reviews.length === 0) {
    console.error("[reviews] nothing parsed — Play markup probably changed.");
    process.exitCode = 1;
  } else if (write) {
    writeFileSync(REVIEWS_PATH, renderReviewsFile(reviews));
    formatWithPrettier(REVIEWS_PATH);
    console.log(
      `[reviews] wrote ${path.relative(process.cwd(), REVIEWS_PATH)}`,
    );
  } else {
    console.log("[reviews] dry run — pass --write to update the file.");
  }

  if (writeAppDate && updatedOn) {
    const appVersion = JSON.parse(readFileSync(APP_VERSION_PATH, "utf8"));
    appVersion.date = updatedOn;
    writeFileSync(APP_VERSION_PATH, `${JSON.stringify(appVersion, null, 2)}\n`);
    console.log(`[reviews] app date set to ${updatedOn}`);
  }
}
