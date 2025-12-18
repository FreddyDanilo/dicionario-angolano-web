"use server";

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export async function uploadAudio(formData: FormData) {
  try {
    const file = formData.get("file") as File;
    if (!file) {
      throw new Error("No file uploaded");
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = join(process.cwd(), "public", "audios");
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    const originalName = file.name.replace(/\.[^/.]+$/, "");
    const extension = file.name.split(".").pop();
    const sanitizedTitle = originalName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    let filename = `${sanitizedTitle}.${extension}`;

    const filePath = join(uploadDir, filename);

    if (existsSync(filePath)) {
      const timestamp = Date.now().toString().slice(-6);
      filename = `${sanitizedTitle}-${timestamp}.${extension}`;
    }

    await writeFile(join(uploadDir, filename), buffer);

    return { success: true, filename };
  } catch (error) {
    console.error("Error uploading audio:", error);
    return { success: false, message: "Failed to upload audio" };
  }
}
