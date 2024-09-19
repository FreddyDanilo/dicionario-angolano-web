import path from "path";
import { createCanvas, registerFont, loadImage } from "canvas";
import { promises as fs } from "fs";

registerFont(path.resolve("..fonts/SpaceGrotesk-Bold.ttf"), {
  family: "Space Grotesk",
  weight: "700",
});

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 630;

const PADDING = 64;
const FONT_SIZE = 128;
const TITLE_FONT_SIZE = 70;

const TEXT_COLOR = "#202020";
const BACKGROUND_COLOR = "#fff";
const ICON_SIZE = 164;
const TITLE_TEXT = "Dicionário Angolano";
const ICON_PATH = path.resolve("app/favicon.ico");
const JSON_PATH = "./assets/database/words.json";
const OUTPUT_DIR = path.resolve("public/words");

function normalizeText(text) {
  const [firstChar, ...restChars] = text;
  return firstChar.toUpperCase() + restChars.join("");
}

async function generateThumbnail(text) {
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

  const iconImage = await loadImage(ICON_PATH);
  ctx.drawImage(
    iconImage,
    PADDING - 16,
    CANVAS_HEIGHT - ICON_SIZE - 32,
    ICON_SIZE,
    ICON_SIZE
  );

  ctx.textAlign = "right";
  ctx.font = `700 ${TITLE_FONT_SIZE}px "Space Grotesk"`;
  ctx.fillText(
    TITLE_TEXT,
    CANVAS_WIDTH - 64,
    CANVAS_HEIGHT - 80 - TITLE_FONT_SIZE
  );

  return canvas.toBuffer("image/png");
}

async function saveThumbnails() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const data = await fs.readFile(JSON_PATH, "utf8");
  const { words } = JSON.parse(data);

  for (const { word } of words) {
    console.log(`Processando a palavra: ${word}`);

    const imageBuffer = await generateThumbnail(word);
    const filePath = path.join(OUTPUT_DIR, `${word}.png`);
    await fs.writeFile(filePath, imageBuffer);
    console.log(`Imagem salva: ${filePath}`);
  }
}

saveThumbnails().catch(console.error);
