import { words } from "@/assets/database/words.json";
import { createCanvas } from "canvas";

export function WordServices() {
  const getWord = ({ word }: { word?: string | string[] }) => {
    return {
      word: words.find(
        (item) =>
          item.word.toLocaleLowerCase() ===
          decodeURIComponent(String(word))?.toLocaleString().toLocaleLowerCase()
      ),
    };
  };

  function generateImage(text: string) {
    const capitalizedText = text.replace(/\b\w/g, (char) => char.toUpperCase());

    const canvasWidth = 1280;
    const canvasHeight = 720;
    const padding = 32;
    const fontSize = 32;
    const textColor = "#202020";
    const backgroundColor = "#f2f2f2";

    const canvas = createCanvas(canvasWidth, canvasHeight);
    const ctx = canvas.getContext("2d");

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.fillStyle = textColor;
    ctx.font = `${fontSize}px`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillText(capitalizedText, padding, padding);

    const dataUrl = canvas.toDataURL("image/png");

    return { source: dataUrl };
  }

  return { getWord, generateImage };
}
