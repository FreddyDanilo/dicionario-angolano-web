/**
 * Builds `public/audios.zip` from the pronunciation clips.
 *
 * WHY
 * ---
 * The download was served by a serverless route (`/api/audios/download`) that
 * streamed a ~12 MB archive. Even with edge caching, every cold region paid a
 * function invocation and held a function open for the whole transfer, against
 * a 60 s duration limit.
 *
 * Emitting the archive as a static file at build time moves it entirely onto
 * the CDN: zero invocations, zero duration, no timeout risk. The trade-off is
 * ~12 MB in the deployment output.
 *
 * The clips are MP3/OGG/M4A - already compressed - so the archive is STORED,
 * not deflated. Re-compressing them burns CPU for ~0% gain.
 *
 * Runs on `prebuild`, and is incremental: it skips the work when the archive is
 * already newer than every clip.
 */
const { ZipArchive } = require("archiver");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const AUDIOS_DIR = path.resolve("public/audios");
const OUTPUT_PATH = path.resolve("public/audios.zip");
// Persisted inside `.next/cache` so Vercel's Build Cache restores it across deploys.
const CACHE_DIR = path.resolve(".next/cache/audios-zip");
const CACHE_ZIP_PATH = path.join(CACHE_DIR, "audios.zip");
const CACHE_HASH_PATH = path.join(CACHE_DIR, "fingerprint.txt");

function computeDirectoryFingerprint(directory) {
  const entries = [];
  let newest = 0;

  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        const stat = fs.statSync(full);
        newest = Math.max(newest, stat.mtimeMs);
        entries.push(`${path.relative(directory, full)}:${stat.size}`);
      }
    }
  };

  walk(directory);
  entries.sort();
  const hash = crypto
    .createHash("sha256")
    .update(entries.join("\n"))
    .digest("hex");

  return { hash, newest };
}

async function main() {
  if (!fs.existsSync(AUDIOS_DIR)) {
    console.log("[audios-zip] no public/audios directory - skipping");
    return;
  }

  const { hash, newest: newestSource } = computeDirectoryFingerprint(AUDIOS_DIR);

  if (fs.existsSync(OUTPUT_PATH)) {
    const archiveMtime = fs.statSync(OUTPUT_PATH).mtimeMs;
    if (archiveMtime >= newestSource) {
      console.log(
        `[audios-zip] up to date (${(fs.statSync(OUTPUT_PATH).size / 1048576).toFixed(1)} MB) - skipping`,
      );
      return;
    }
  }

  // Fast path for Vercel builds: restore from `.next/cache` when audio list is unchanged.
  if (fs.existsSync(CACHE_ZIP_PATH) && fs.existsSync(CACHE_HASH_PATH)) {
    const cachedHash = fs.readFileSync(CACHE_HASH_PATH, "utf8").trim();
    if (cachedHash === hash) {
      fs.copyFileSync(CACHE_ZIP_PATH, OUTPUT_PATH);
      const size = fs.statSync(OUTPUT_PATH).size;
      console.log(
        `[audios-zip] restored from .next/cache (${(size / 1048576).toFixed(1)} MB)`,
      );
      return;
    }
  }

  await new Promise((resolve, reject) => {
    const output = fs.createWriteStream(OUTPUT_PATH);
    // `archiver` v8 exports classes, not a factory function.
    // `store: true` - the clips are already compressed.
    const archive = new ZipArchive({ store: true });

    output.on("close", resolve);
    output.on("error", reject);
    archive.on("warning", (error) => {
      if (error.code === "ENOENT") console.warn("[audios-zip] warning:", error.message);
      else reject(error);
    });
    archive.on("error", reject);

    archive.pipe(output);
    archive.directory(AUDIOS_DIR, false);
    void archive.finalize();
  });

  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.copyFileSync(OUTPUT_PATH, CACHE_ZIP_PATH);
    fs.writeFileSync(CACHE_HASH_PATH, `${hash}\n`);
  } catch {
    // Cache persistence is best-effort.
  }

  const size = fs.statSync(OUTPUT_PATH).size;
  console.log(`[audios-zip] built public/audios.zip (${(size / 1048576).toFixed(1)} MB)`);
}

main().catch((error) => {
  // Never fail a deployment because of an optional download.
  console.error("[audios-zip] unexpected error:", error);
});
