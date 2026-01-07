import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "assets",
      "database",
      "words.json",
    );
    const fileBuffer = await fs.readFile(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Disposition": 'attachment; filename="words.json"',
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error downloading words:", error);
    return new NextResponse("Error downloading file", { status: 500 });
  }
}
