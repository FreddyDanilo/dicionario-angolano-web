/**
 * Generates `assets/content-manifest.json` — real "last changed" dates for the
 * site's content sources.
 *
 * WHY THIS EXISTS
 * ---------------
 * The sitemap previously stamped `<lastmod>` with `new Date()`, so on every
 * deploy all ~2,000 URLs claimed to have changed that instant. Google
 * explicitly ignores `lastmod` once it proves unreliable, which removes the
 * single strongest signal we can give it for recrawling changed pages fast.
 *
 * This script derives the date from git history (the real moment a content
 * file last changed) and falls back to the filesystem mtime when git is not
 * available (e.g. a tarball deploy).
 *
 * Runs automatically via the `prebuild` npm script.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const OUTPUT_PATH = path.resolve("assets/content-manifest.json");
const IMAGE_DIMENSIONS_PATH = path.resolve("assets/image-dimensions.json");

/**
 * Directories whose images need intrinsic dimensions recorded.
 *
 * Article bodies contain `<img>` tags inserted by the editor. They carry no
 * width/height, so the browser cannot reserve space and every image causes a
 * layout shift (CLS — a ranking signal). Rather than trusting the editor, we
 * measure the files once at build time and let the sanitizer stamp the real
 * dimensions onto every rendered `<img>`.
 */
const IMAGE_DIRECTORIES = ["public/uploads"];

/** Content sources whose last-change date matters for `<lastmod>`. */
const TRACKED_SOURCES = {
  words: "assets/database/words.json",
  wordThumbnails: "public/words",
};

function gitDateFor(relativePath) {
  try {
    const iso = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", relativePath],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();

    if (!iso) return null;

    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  } catch {
    return null;
  }
}

function mtimeFor(relativePath) {
  try {
    return fs.statSync(path.resolve(relativePath)).mtime.toISOString();
  } catch {
    return null;
  }
}

function resolveDate(relativePath) {
  return gitDateFor(relativePath) ?? mtimeFor(relativePath);
}

async function collectImageDimensions() {
  const dimensions = {};

  let sharp;
  try {
    sharp = require("sharp");
  } catch {
    console.warn("[content-manifest] sharp unavailable — skipping image dimensions");
    return dimensions;
  }

  const walk = async (directory) => {
    let entries;
    try {
      entries = fs.readdirSync(directory, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        await walk(fullPath);
        continue;
      }

      if (!/\.(webp|png|jpe?g|avif)$/i.test(entry.name)) continue;

      try {
        const metadata = await sharp(fullPath).metadata();
        if (!metadata.width || !metadata.height) continue;

        // Key by the public URL path so consumers just prepend the origin.
        const publicPath = `/${path
          .relative(path.resolve("public"), fullPath)
          .split(path.sep)
          .join("/")}`;

        dimensions[publicPath] = {
          width: metadata.width,
          height: metadata.height,
        };
      } catch {
        // Unreadable file: skip it rather than fail the build.
      }
    }
  };

  for (const directory of IMAGE_DIRECTORIES) {
    await walk(path.resolve(directory));
  }

  return dimensions;
}

async function main() {
  const sources = {};

  for (const [key, relativePath] of Object.entries(TRACKED_SOURCES)) {
    sources[key] = resolveDate(relativePath);
  }

  // The most recent change across all content sources — used for pages whose
  // content is derived from several files at once.
  const dates = Object.values(sources).filter(Boolean).sort();
  const latest = dates.length > 0 ? dates[dates.length - 1] : null;

  /*
   * No `generatedAt` timestamp on purpose.
   *
   * It changed on every build, so this committed file showed as modified after
   * every `npm run build` forever — pure git noise — while nothing ever read
   * the value. Without it the file only changes when a content date actually
   * changes, which is exactly what a diff should show.
   */
  const manifest = {
    latestContentChange: latest,
    sources,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(manifest, null, 2)}\n`);

  const imageDimensions = await collectImageDimensions();
  fs.writeFileSync(
    IMAGE_DIMENSIONS_PATH,
    `${JSON.stringify(imageDimensions)}\n`,
  );

  console.log(
    `[content-manifest] words=${sources.words || "?"} latest=${latest || "?"}`,
  );
  console.log(
    `[content-manifest] measured ${Object.keys(imageDimensions).length} image(s)`,
  );
}

main().catch((error) => {
  console.error("[content-manifest] unexpected error:", error);
  process.exitCode = 1;
});
