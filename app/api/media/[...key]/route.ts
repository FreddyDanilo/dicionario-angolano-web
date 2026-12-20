import { NextResponse } from "next/server";
import { getMediaBucket } from "@/lib/cloudflare/r2";

export const dynamic = "force-dynamic";

const ALLOWED_PREFIXES = new Set(["uploads", "audios"]);
const SAFE_SEGMENT = /^[A-Za-z0-9._-]+$/;

function guessContentType(key: string): string {
  const ext = key.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "webp":
      return "image/webp";
    case "avif":
      return "image/avif";
    case "png":
      return "image/png";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "gif":
      return "image/gif";
    case "mp3":
      return "audio/mpeg";
    case "wav":
      return "audio/wav";
    case "ogg":
      return "audio/ogg";
    case "m4a":
      return "audio/mp4";
    case "opus":
      return "audio/opus";
    default:
      return "application/octet-stream";
  }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ key: string[] }> },
) {
  const { key: segments } = await context.params;
  if (
    !Array.isArray(segments) ||
    segments.length !== 2 ||
    !ALLOWED_PREFIXES.has(segments[0]) ||
    !SAFE_SEGMENT.test(segments[1])
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const bucket = await getMediaBucket();
  if (!bucket) {
    return new NextResponse("Media storage unavailable", { status: 503 });
  }

  const objectKey = `${segments[0]}/${segments[1]}`;
  const object = await bucket.get(objectKey);
  if (!object) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch && ifNoneMatch === object.httpEtag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: object.httpEtag,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return new NextResponse(object.body, {
    status: 200,
    headers: {
      "Content-Type":
        object.httpMetadata?.contentType || guessContentType(objectKey),
      "Cache-Control":
        object.httpMetadata?.cacheControl ||
        "public, max-age=31536000, immutable",
      ETag: object.httpEtag,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
