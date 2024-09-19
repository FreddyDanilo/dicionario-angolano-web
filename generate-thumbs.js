import path from "path";
import { createCanvas, registerFont } from "canvas";
import { promises as fs } from "fs";

registerFont(path.resolve("fonts/SpaceGrotesk-Bold.ttf"), {
  family: "Space Grotesk",
  weight: "700",
});

async function generateThumbs(text) {
  const capitalizedText = text.replace(/\b\w/g, (char) => char.toUpperCase());

  const canvasWidth = 1200;
  const canvasHeight = 630;
  const padding = 64;
  const fontSize = 128;
  const textColor = "#202020";
  const backgroundColor = "#f2f2f2";

  const canvas = createCanvas(canvasWidth, canvasHeight);
  const ctx = canvas.getContext("2d");

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.fillStyle = textColor;
  ctx.font = `700 ${fontSize}px "Space Grotesk"`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  ctx.fillText(capitalizedText, padding, padding);

  return canvas.toBuffer("image/png");
}

async function saveThumbs() {
  const outputDir = path.resolve("public/words");
  await fs.mkdir(outputDir, { recursive: true });

  const data = await fs.readFile("./assets/database/words.json", "utf8");
  const jsonData = JSON.parse(data);

  const words = jsonData.words;

  for (const word of words) {
    console.log(`Processando a palavra: ${word.word}`);

    const imageBuffer = await generateThumbs(word.word);
    const filePath = path.join(outputDir, `${word.word}.png`);
    await fs.writeFile(filePath, imageBuffer);
    console.log(`Imagem salva: ${filePath}`);
  }
}

saveThumbs().catch(console.error);
