import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

/**
 * Serves the dictionary snapshot as a download.
 *
 * PERF/COST: previously `force-dynamic`, so every download invoked a
 * serverless function and read 656 KB from disk. This is now prerendered at
 * build time and served straight from the CDN, and the response is cached
 * immutably — a rebuild is what changes the payload, not the URL contents.
 */
export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "assets",
      "database",
      "words.json",
    );
    const fileBuffer = await fs.readFile(filePath);

    return new NextResponse(new Uint8Array(fileBuffer), {
      headers: {
        "Content-Disposition": 'attachment; filename="words.json"',
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error downloading words:", error);
    return new NextResponse("Error downloading file", { status: 500 });
  }
}
