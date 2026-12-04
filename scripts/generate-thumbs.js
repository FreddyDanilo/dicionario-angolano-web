/**
 * Generates one social-share thumbnail per dictionary word, per locale.
 *
 * TWO LOCALES
 * -----------
 * Every word page exists twice (`/pt/word/x` and `/en/word/x`), so each word
 * needs one card per locale: the Portuguese card signs off with "Dicionário
 * Angolano", the English one with "Angolan Dictionary". The word itself is
 * Angolan Portuguese in both, so only the signature line differs. Serving the
 * Portuguese card on an English page would put Portuguese branding on an
 * English result in Google Images.
 *
 *   pt -> public/words/<word>.webp
 *   en -> public/words/en/<word>.webp
 *
 * COST / RELIABILITY NOTES
 * ------------------------
 * The thumbnails are committed to the repository, so regenerating all of them
 * on every deployment was pure waste: minutes of build time plus a hard
 * dependency on `node-canvas`, a native module that needs Cairo/Pango system
 * libraries and is a common cause of failed builds.
 *
 * This script now:
 *   1. only renders words whose thumbnail is missing (or when FORCE_THUMBS=1),
 *   2. loads `canvas` lazily through optionalDependencies, so a machine
 *      without the native libraries still completes the build,
 *   3. exits cleanly instead of failing the whole deployment.
 */
const path = require("path");
const fs = require("fs").promises;
const fsSync = require("fs");
const sharp = require("sharp");

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 630;

const PADDING = 64;
const FONT_SIZE = 128;
const TITLE_FONT_SIZE = 70;
/** The signature line may shrink to this before it is allowed to be clipped. */
const TITLE_MIN_FONT_SIZE = 44;

const TEXT_COLOR = "#202020";
const BACKGROUND_COLOR = "#fff";
const ICON_SIZE = 164;
const ICON_PATH = path.resolve("app/favicon.ico");
const FONT_PATH = path.resolve("fonts/SpaceGrotesk-Bold.ttf");
const JSON_PATH = "./assets/database/words.json";

/** `title` is the signature line drawn on the card, in the locale's own words. */
const LOCALES = [
  {
    code: "pt",
    title: "Dicionário Angolano",
    outputDir: path.resolve("public/words"),
  },
  {
    code: "en",
    title: "Angolan Dictionary",
    outputDir: path.resolve("public/words/en"),
  },
];

const FORCE = process.env.FORCE_THUMBS === "1";

/** Lazily loaded so the script works without the native module present. */
function loadCanvas() {
  try {
    return require("canvas");
  } catch (error) {
    return null;
  }
}

function normalizeText(text) {
  const [firstChar, ...restChars] = text;
  return firstChar.toUpperCase() + restChars.join("");
}

/**
 * Largest font size (up to `preferred`) at which `text` still fits `maxWidth`.
 *
 * The Portuguese signature used to fit at 70px by luck; a longer translated
 * line would have run under the logo on the left instead of failing loudly.
 */
function fitTitleFontSize(ctx, text, maxWidth, preferred) {
  const widthAt = (size) => {
    ctx.font = `700 ${size}px "Space Grotesk"`;
    return ctx.measureText(text).width;
  };

  const preferredWidth = widthAt(preferred);
  if (preferredWidth <= maxWidth) return preferred;

  return Math.max(
    TITLE_MIN_FONT_SIZE,
    Math.floor((preferred * maxWidth) / preferredWidth),
  );
}

function createRenderer(canvasModule) {
  const { createCanvas, registerFont, loadImage } = canvasModule;

  if (fsSync.existsSync(FONT_PATH)) {
    registerFont(FONT_PATH, { family: "Space Grotesk", weight: "700" });
  }

  return async function renderThumbnail(text, title) {
    const normalizedText = normalizeText(text);

    const canvas = createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = BACKGROUND_COLOR;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.fillStyle = TEXT_COLOR;
    ctx.font = `700 ${FONT_SIZE}px "Space Grotesk"`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(normalizedText, PADDING + 16, PADDING);

    if (fsSync.existsSync(ICON_PATH)) {
      const iconImage = await loadImage(ICON_PATH);
      ctx.drawImage(
        iconImage,
        PADDING - 16,
        CANVAS_HEIGHT - ICON_SIZE - 32,
        ICON_SIZE,
        ICON_SIZE,
      );
    }

    // Right-aligned against the right margin, never reaching the logo.
    const iconRight = PADDING - 16 + ICON_SIZE;
    const titleFontSize = fitTitleFontSize(
      ctx,
      title,
      CANVAS_WIDTH - 64 - iconRight - 24,
      TITLE_FONT_SIZE,
    );

    ctx.textAlign = "right";
    ctx.font = `700 ${titleFontSize}px "Space Grotesk"`;
    ctx.fillText(
      title,
      CANVAS_WIDTH - 64,
      CANVAS_HEIGHT - 80 - titleFontSize,
    );

    const pngBuffer = canvas.toBuffer("image/png");
    return sharp(pngBuffer).webp({ quality: 80 }).toBuffer();
  };
}

async function renderLocale(renderThumbnail, words, locale) {
  await fs.mkdir(locale.outputDir, { recursive: true });

  const missing = words.filter(({ word }) => {
    if (FORCE) return true;
    return !fsSync.existsSync(path.join(locale.outputDir, `${word}.webp`));
  });

  if (missing.length === 0) {
    console.log(
      `[thumbs] ${locale.code}: all ${words.length} thumbnails already present — nothing to do.`,
    );
    return 0;
  }

  for (const { word } of missing) {
    const imageBuffer = await renderThumbnail(word, locale.title);
    const filePath = path.join(locale.outputDir, `${word}.webp`);
    await fs.writeFile(filePath, imageBuffer);
  }

  console.log(
    `[thumbs] ${locale.code}: generated ${missing.length} thumbnail(s) into ${path.relative(process.cwd(), locale.outputDir)}.`,
  );
  return missing.length;
}

async function saveThumbnails() {
  const data = await fs.readFile(JSON_PATH, "utf8");
  const { words } = JSON.parse(data);

  /*
   * Check for missing files BEFORE loading `canvas`: on a machine without the
   * native module the common case (everything committed) must stay silent.
   */
  const needsWork = LOCALES.some(
    (locale) =>
      FORCE ||
      words.some(
        ({ word }) =>
          !fsSync.existsSync(path.join(locale.outputDir, `${word}.webp`)),
      ),
  );

  if (!needsWork) {
    console.log(
      `[thumbs] all ${words.length * LOCALES.length} thumbnails already present — nothing to do.`,
    );
    return;
  }

  const canvasModule = loadCanvas();

  if (!canvasModule) {
    console.warn(
      "[thumbs] thumbnails are missing but the optional `canvas` module is " +
        "not installed; keeping the existing images.",
    );
    return;
  }

  const renderThumbnail = createRenderer(canvasModule);

  for (const locale of LOCALES) {
    await renderLocale(renderThumbnail, words, locale);
  }
}

saveThumbnails().catch((error) => {
  // Never fail the deployment because of an optional asset optimisation.
  console.error("[thumbs] unexpected error:", error);
});
