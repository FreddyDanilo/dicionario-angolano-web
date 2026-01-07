import archiver from "archiver";
import { NextResponse } from "next/server";
import path from "path";
import { Readable } from "stream";

export async function GET() {
  try {
    const audiosDir = path.join(process.cwd(), "public", "audios");

    const archive = archiver("zip", {
      zlib: { level: 9 },
    });

    const stream = new Readable({
      read() {},
    });

    archive.on("data", (chunk: any) => {
      stream.push(chunk);
    });

    archive.on("end", () => {
      stream.push(null);
    });

    archive.on("error", (err: any) => {
      throw err;
    });

    archive.directory(audiosDir, false);
    archive.finalize();

    return new NextResponse(stream as any, {
      headers: {
        "Content-Disposition": 'attachment; filename="audios.zip"',
        "Content-Type": "application/zip",
      },
    });
  } catch (error) {
    console.error("Error creating zip:", error);
    return new NextResponse("Error creating zip", { status: 500 });
  }
}
