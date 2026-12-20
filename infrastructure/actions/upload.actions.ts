"use server";

import { unstable_rethrow } from "next/navigation";
import { verifyAuth, verifyRole } from "@/lib/auth-server";
import { getMediaBucket } from "@/lib/cloudflare/r2";

const MAX_AUDIO_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10 MB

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

const IMAGE_EXTENSION_BY_MIME: Record<string, string> = {
  "image/webp": "webp",
  "image/avif": "avif",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/gif": "gif",
};

const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";

function sanitizeSlug(input: string, fallback: string): string {
  return (
    input
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || fallback
  );
}

/**
 * Uploads pronunciation audio to Cloudflare R2 (`MEDIA_BUCKET`).
 *
 * Workers-native: uses Web APIs (`File.arrayBuffer()`, `crypto.randomUUID()`)
 * and R2 bindings instead of local filesystem writes.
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
      ALLOWED_AUDIO_MIME.has(file.type) ||
      file.type === "application/octet-stream";

    if (!ALLOWED_AUDIO_EXTENSIONS.has(extension) || !mimeOk) {
      throw new Error("Formato de áudio não suportado.");
    }

    const bucket = await getMediaBucket();
    if (!bucket) {
      throw new Error(
        "Armazenamento de mídia (Cloudflare R2) não configurado neste ambiente.",
      );
    }

    const sanitizedTitle = sanitizeSlug(originalName, "audio");
    let filename = `${sanitizedTitle}.${extension}`;

    if (await bucket.head(`audios/${filename}`)) {
      const timestamp = Date.now().toString().slice(-6);
      filename = `${sanitizedTitle}-${timestamp}.${extension}`;
    }

    const contentType =
      file.type && file.type !== "application/octet-stream"
        ? file.type
        : extension === "mp3"
          ? "audio/mpeg"
          : `audio/${extension}`;

    await bucket.put(`audios/${filename}`, await file.arrayBuffer(), {
      httpMetadata: {
        contentType,
        cacheControl: IMMUTABLE_CACHE,
      },
    });

    return { success: true, filename: `/api/media/audios/${filename}` };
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

/**
 * Uploads an image to Cloudflare R2 (`MEDIA_BUCKET`).
 *
 * Workers-native: eliminates `sharp` (native C++ binary) and `fs` writes so
 * uploads work reliably in Cloudflare Workers production.
 */
export async function uploadFile(
  formData: FormData,
  _hasSmall: boolean | null = true,
  imageTitle?: string,
) {
  try {
    await verifyAuth();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      throw new Error("Nenhum arquivo enviado.");
    }

    if (file.size === 0) {
      throw new Error("O ficheiro está vazio.");
    }

    if (file.size > MAX_IMAGE_SIZE) {
      throw new Error("O ficheiro excede o limite de 10MB.");
    }

    const extension = IMAGE_EXTENSION_BY_MIME[file.type];
    if (!extension) {
      throw new Error("Apenas imagens (WebP, AVIF, PNG, JPEG, GIF) são permitidas.");
    }

    const bucket = await getMediaBucket();
    if (!bucket) {
      throw new Error(
        "Armazenamento de mídia (Cloudflare R2) não configurado neste ambiente.",
      );
    }

    const baseName = crypto.randomUUID();
    let finalName = `${baseName}.${extension}`;

    if (imageTitle) {
      const slugifiedTitle = sanitizeSlug(imageTitle, "imagem");
      finalName = `${slugifiedTitle}__${baseName}.${extension}`;
    }

    await bucket.put(`uploads/${finalName}`, await file.arrayBuffer(), {
      httpMetadata: {
        contentType: file.type,
        cacheControl: IMMUTABLE_CACHE,
      },
    });

    return `/api/media/uploads/${finalName}`;
  } catch (error: unknown) {
    unstable_rethrow(error);
    console.error("Upload error details:", error);
    throw new Error(
      error instanceof Error
        ? error.message
        : "Problema no processamento da imagem.",
    );
  }
}

export async function getUploadedMedia() {
  try {
    await verifyAuth();
    const bucket = await getMediaBucket();
    if (!bucket) return [];

    const { objects } = await bucket.list({ prefix: "uploads/", limit: 200 });
    const mediaFiles: {
      id: string;
      url: string;
      name: string;
      snippet: string;
      createdAt: number;
    }[] = [];

    for (const object of objects) {
      const file = object.key.replace(/^uploads\//, "");
      if (!file || file.startsWith("small.")) continue;
      if (!/\.(webp|avif|png|jpe?g|gif)$/i.test(file)) continue;

      let name = "Imagem";
      if (file.includes("__")) {
        const parts = file.split("__");
        name = parts[0].replace(/-/g, " ");
        name = name.charAt(0).toUpperCase() + name.slice(1);
      }

      const url = `/api/media/uploads/${file}`;
      const snippet = `<div style="display: flex; justify-content: center; gap: 8px; flex-direction: column;align-items: center">
  <img alt="${name}" src="${url}" style="max-width: 100%; height: auto; object-fit: contain; width: 100%; max-height: 500px;" />
  <span style="font-size: 10px; text-align: center">${name}</span>
</div>`;

      mediaFiles.push({
        id: file,
        url,
        name,
        snippet,
        createdAt: object.uploaded.getTime(),
      });
    }

    return mediaFiles.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error("Failed to get uploaded media:", error);
    return [];
  }
}
