export interface R2ObjectMeta {
  key: string;
  size: number;
  etag: string;
  httpEtag: string;
  uploaded: Date;
  httpMetadata?: {
    contentType?: string;
    cacheControl?: string;
  };
}

export interface R2ObjectBodyLike extends R2ObjectMeta {
  body: ReadableStream<Uint8Array>;
  arrayBuffer(): Promise<ArrayBuffer>;
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | ReadableStream | string,
    options?: {
      httpMetadata?: {
        contentType?: string;
        cacheControl?: string;
      };
    },
  ): Promise<R2ObjectMeta | null>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
  head(key: string): Promise<R2ObjectMeta | null>;
  list(options?: {
    prefix?: string;
    limit?: number;
    cursor?: string;
  }): Promise<{ objects: R2ObjectMeta[]; truncated: boolean; cursor?: string }>;
}

/**
 * Returns the Cloudflare R2 `MEDIA_BUCKET` binding when running inside
 * Cloudflare Workers / `@cloudflare/vite-plugin`, or `null` in Node/Jest.
 */
export async function getMediaBucket(): Promise<R2BucketLike | null> {
  try {
    const cf = await import("cloudflare:workers");
    const env = (cf as { env?: Record<string, unknown> }).env;
    const bucket = env?.MEDIA_BUCKET as R2BucketLike | undefined;
    return bucket && typeof bucket.put === "function" ? bucket : null;
  } catch {
    return null;
  }
}
