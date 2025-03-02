"use server";

import fs from "fs/promises";
import path from "path";
import { createCanvas, loadImage } from "canvas";
import { v4 as uuidv4 } from "uuid";

export async function uploadFile(
  formData: FormData,
  hasSmall: boolean | null = true,
) {
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("Nenhum arquivo enviado.");
  }

  const uploadDir = path.join(process.cwd(), "public/uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  const fileBuffer = Buffer.from(await file.arrayBuffer());
  const fileExtension = path.extname(file.name).toLowerCase();

  const baseName = uuidv4();
  const fullHdName = `${baseName}${fileExtension}`;
  const smallName = `small.${baseName}${fileExtension}`;

  const fullHdPath = path.join(uploadDir, fullHdName);
  const smallPath = path.join(uploadDir, smallName);

  try {
    if ([".jpg", ".jpeg", ".png", ".webp"].includes(fileExtension)) {
      const image = await loadImage(fileBuffer);

      let { width, height } = image;
      const aspectRatio = width / height;

      const maxWidth = 1920;
      const maxHeight = 1080;

      if (width > maxWidth || height > maxHeight) {
        if (width > maxWidth) {
          width = maxWidth;
          height = Math.round(width / aspectRatio);
        }
        if (height > maxHeight) {
          height = maxHeight;
          width = Math.round(height * aspectRatio);
        }
      }

      const fullHdCanvas = createCanvas(width, height);
      const fullHdCtx = fullHdCanvas.getContext("2d");
      fullHdCtx.drawImage(image, 0, 0, width, height);
      const fullHdBuffer = fullHdCanvas.toBuffer("image/png");
      await fs.writeFile(fullHdPath, fullHdBuffer);

      if (hasSmall) {
        const smallWidth = 854;
        const smallHeight = Math.round(smallWidth / aspectRatio);
        const smallCanvas = createCanvas(smallWidth, smallHeight);
        const smallCtx = smallCanvas.getContext("2d");
        smallCtx.drawImage(image, 0, 0, smallWidth, smallHeight);
        const smallBuffer = smallCanvas.toBuffer("image/png");
        await fs.writeFile(smallPath, smallBuffer);
      }
    }

    return `/uploads/${fullHdName}`;
  } catch (error) {
    console.log({ error });
    throw new Error("Erro ao salvar o arquivo.");
  }
}
