"use server";

import fs from "fs/promises";
import path from "path";

export async function uploadFile(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("Nenhum arquivo enviado.");
  }

  const uploadDir = path.join(process.cwd(), "public/uploads");
  const filePath = path.join(uploadDir, file.name);

  try {
    await fs.mkdir(uploadDir, { recursive: true });

    const buffer = await file.arrayBuffer();
    await fs.writeFile(filePath, Buffer.from(buffer));

    return `/uploads/${file.name}`;
  } catch (error) {
    console.log({ error });
    throw new Error("Erro ao salvar o arquivo.");
  }
}
