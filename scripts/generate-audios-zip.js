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
 * The clips are MP3/OGG/M4A — already compressed — so the archive is STORED,
 * not deflated. Re-compressing them burns CPU for ~0% gain.
 *
 * Runs on `prebuild`, and is incremental: it skips the work when the archive is
 * already newer than every clip.
 */
const { ZipArchive } = require("archiver");
const fs = require("fs");
const path = require("path");

const AUDIOS_DIR = path.resolve("public/audios");
const OUTPUT_PATH = path.resolve("public/audios.zip");

function newestMtimeMs(directory) {
  let newest = 0;

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      newest = Math.max(newest, newestMtimeMs(full));
    } else {
      newest = Math.max(newest, fs.statSync(full).mtimeMs);
    }
  }

  return newest;
}

async function main() {
  if (!fs.existsSync(AUDIOS_DIR)) {
    console.log("[audios-zip] no public/audios directory — skipping");
    return;
  }

  const newestSource = newestMtimeMs(AUDIOS_DIR);

  if (fs.existsSync(OUTPUT_PATH)) {
    const archiveMtime = fs.statSync(OUTPUT_PATH).mtimeMs;
    if (archiveMtime >= newestSource) {
      console.log(
        `[audios-zip] up to date (${(fs.statSync(OUTPUT_PATH).size / 1048576).toFixed(1)} MB) — skipping`,
      );
      return;
    }
  }

  await new Promise((resolve, reject) => {
    const output = fs.createWriteStream(OUTPUT_PATH);
    // `archiver` v8 exports classes, not a factory function.
    // `store: true` — the clips are already compressed.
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

  const size = fs.statSync(OUTPUT_PATH).size;
  console.log(`[audios-zip] built public/audios.zip (${(size / 1048576).toFixed(1)} MB)`);
}

main().catch((error) => {
  // Never fail a deployment because of an optional download.
  console.error("[audios-zip] unexpected error:", error);
});
