"use server";

import fs, { writeFile, mkdir } from "fs/promises";
import crypto from "node:crypto";
import path, { join } from "path";
import { existsSync } from "fs";
import sharp from "sharp";
import { verifyAuth, verifyRole } from "@/lib/auth-server";

const MAX_AUDIO_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_AUDIO_EXTENSIONS = new Set(["mp3", "wav", "ogg", "m4a", "opus"]);
const ALLOWED_AUDIO_MIME = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/mp4",
  "audio/x-m4a",
  "audio/webm",
  "audio/opus",
]);

/**
 * SECURITY: this action previously had NO authorization check, no size limit
 * and no type whitelist, and it derived the file extension straight from the
 * user-supplied filename - an unauthenticated arbitrary file write into
 * `public/audios/`. It now requires an authenticated EDITOR+ session, caps the
 * size, whitelists the extension and never lets user input reach the path.
 */
export async function uploadAudio(formData: FormData) {
  try {
    await verifyRole(["SUPER_ADMIN", "ADMIN", "EDITOR"]);

    const file = formData.get("file");
    if (!(file instanceof File)) {
      throw new Error("Nenhum ficheiro enviado.");
    }

    if (file.size === 0) {
      throw new Error("O ficheiro está vazio.");
    }

    if (file.size > MAX_AUDIO_SIZE) {
      throw new Error("O ficheiro excede o limite de 5MB.");
    }

    const originalName = file.name.replace(/\.[^/.]+$/, "");
    const rawExtension = file.name.split(".").pop()?.toLowerCase() ?? "";
    const extension = rawExtension.replace(/[^a-z0-9]/g, "");

    const mimeOk =
      ALLOWED_AUDIO_MIME.has(file.type) || file.type === "application/octet-stream";

    if (!ALLOWED_AUDIO_EXTENSIONS.has(extension) || !mimeOk) {
      throw new Error("Formato de áudio não suportado.");
    }

    const sanitizedTitle =
      originalName
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || "audio";

    const uploadDir = join(process.cwd(), "public", "audios");
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    let filename = `${sanitizedTitle}.${extension}`;

    // Defence in depth: the resolved path must stay inside uploadDir.
    const resolveInDir = (name: string) => {
      const resolved = path.resolve(uploadDir, name);
      if (!resolved.startsWith(path.resolve(uploadDir) + path.sep)) {
        throw new Error("Nome de ficheiro inválido.");
      }
      return resolved;
    };

    if (existsSync(resolveInDir(filename))) {
      const timestamp = Date.now().toString().slice(-6);
      filename = `${sanitizedTitle}-${timestamp}.${extension}`;
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(resolveInDir(filename), buffer);

    return { success: true, filename };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error uploading audio:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to upload audio",
    };
  }
}
import { unstable_rethrow } from "next/navigation";

export async function uploadFile(
  formData: FormData,
  hasSmall: boolean | null = true,
  imageTitle?: string
) {
  try {
    await verifyAuth();
    const file = formData.get("file") as File;

    if (!file) {
      throw new Error("Nenhum arquivo enviado.");
    }

    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      throw new Error("O ficheiro excede o limite de 10MB.");
    }

    if (!file.type.startsWith("image/")) {
      throw new Error("Apenas imagens são permitidas.");
    }

    const uploadDir = path.join(process.cwd(), "public/uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const baseName = crypto.randomUUID();
    let finalName = `${baseName}.webp`;
    
    if (imageTitle) {
      const slugifiedTitle = imageTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      finalName = `${slugifiedTitle}__${baseName}.webp`;
    }

    const finalFullPath = path.join(uploadDir, finalName);

    const image = sharp(fileBuffer);
    const metadata = await image.metadata();
    
    let width = metadata.width || 0;
    let height = metadata.height || 0;

    const maxWidth = 1920;
    const maxHeight = 1080;

    if (width > maxWidth || height > maxHeight) {
      await image.resize({
        width: maxWidth,
        height: maxHeight,
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    await image
      .webp({ quality: 80 })
      .toFile(finalFullPath);

    if (hasSmall) {
      /*
       * Listing thumbnail, not a hero image.
       *
       * These were 854px / quality 80, which averaged 70 KB - a 16-post blog
       * listing therefore pulled ~1.1 MB of images, the dominant cost in Vercel
       * Fast Data Transfer. At 640px / quality 72 the same set is ~72% smaller
       * with no visible difference in the listing grid.
       */
      const smallWidth = 640;
      const smallPath = path.join(uploadDir, `small.${finalName}`);

      await sharp(fileBuffer)
        .resize({
          width: smallWidth,
          withoutEnlargement: true
        })
        .webp({ quality: 72, effort: 6 })
        .toFile(smallPath);
    }

    return `/uploads/${finalName}`;
  } catch (error: any) {
    unstable_rethrow(error);
    console.error("Upload error details:", error);
    throw new Error(error.message || "Problema no processamento da imagem.");
  }
}

export async function getUploadedMedia() {
  try {
    await verifyAuth();
    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!existsSync(uploadDir)) return [];

    const files = await fs.readdir(uploadDir);
    const mediaFiles: any[] = [];

    for (const file of files) {
      if (file.startsWith("small.")) continue;
      if (!file.endsWith(".webp") && !file.endsWith(".png") && !file.endsWith(".jpg") && !file.endsWith(".jpeg")) continue;

      const stat = await fs.stat(path.join(uploadDir, file));
      
      let name = "Imagem";
      if (file.includes("__")) {
        const parts = file.split("__");
        name = parts[0].replace(/-/g, " ");
        name = name.charAt(0).toUpperCase() + name.slice(1);
      }

      const url = `/uploads/${file}`;
      
      const snippet = `<div style="display: flex; justify-content: center; gap: 8px; flex-direction: column;align-items: center">
  <img alt="${name}" src="${url}" style="max-width: 100%; height: auto; object-fit: contain; width: 100%; max-height: 500px;" />
  <span style="font-size: 10px; text-align: center">${name}</span>
</div>`;

      mediaFiles.push({
        id: file,
        url,
        name,
        snippet,
        createdAt: stat.birthtimeMs || stat.mtimeMs,
      });
    }

    return mediaFiles.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error("Failed to get uploaded media:", error);
    return [];
  }
}
