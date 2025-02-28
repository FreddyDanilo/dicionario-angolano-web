"use server";

import fs from "fs/promises";
import path from "path";
import { createCanvas, loadImage } from "canvas";
import { v4 as uuidv4 } from "uuid";

export async function uploadFile(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("Nenhum arquivo enviado.");
  }

  const uploadDir = path.join(process.cwd(), "public/uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  const fileBuffer = Buffer.from(await file.arrayBuffer());
  const fileExtension = path.extname(file.name).toLowerCase();

  const uniqueName = `${uuidv4()}${fileExtension}`;
  const filePath = path.join(uploadDir, uniqueName);

  try {
    if ([".jpg", ".jpeg", ".png", ".webp"].includes(fileExtension)) {
      const image = await loadImage(fileBuffer);

      let { width, height } = image;
      const maxWidth = 1920;
      const maxHeight = 1280;

      if (width > maxWidth || height > maxHeight) {
        const aspectRatio = width / height;
        if (width > maxWidth) {
          width = maxWidth;
          height = Math.round(width / aspectRatio);
        }
        if (height > maxHeight) {
          height = maxHeight;
          width = Math.round(height * aspectRatio);
        }
      }

      const canvas = createCanvas(width, height);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0, width, height);

      const buffer = canvas.toBuffer("image/png");
      await fs.writeFile(filePath, buffer);
    } else {
      await fs.writeFile(filePath, fileBuffer);
    }

    return `/uploads/${uniqueName}`;
  } catch (error) {
    console.log({ error });
    throw new Error("Erro ao salvar o arquivo.");
  }
}
