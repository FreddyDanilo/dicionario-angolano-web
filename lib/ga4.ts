import { importPKCS8, SignJWT } from "jose";

/**
 * Minimal GA4 Data API client.
 *
 * WHY THIS EXISTS
 * ---------------
 * The previous implementation pulled in `@google-analytics/data` (and, for the
 * rate limiter, `firebase-admin`). That transitive tree brought gRPC,
 * protobufjs, fastify/busboy and ws into the serverless bundle - hundreds of
 * milliseconds of cold-start cost and a large CVE surface. This client does the
 * same job with `jose` (already a dependency) plus `fetch`.
 *
 * CREDENTIALS
 * -----------
 * Read from the `GA_CLIENT_EMAIL` + `GA_PRIVATE_KEY` environment variables.
 * When they are missing the monthly visitor counter is simply skipped; no
 * other part of the site depends on Google Analytics.
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const GA4_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const GA4_ENDPOINT = "https://analyticsdata.googleapis.com/v1beta";
const GA4_TOKEN_CACHE_KEY = "https://internal-cache.local/oauth/ga4-access-token";
const GA4_REPORT_TTL_SECONDS = 21600; // 6 hours

function getEdgeCache(): Cache | null {
  try {
    const c = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return c?.default ?? null;
  } catch {
    return null;
  }
}

interface ServiceAccountConfig {
  clientEmail: string;
  privateKey: string;
  propertyId: string;
}

/** Env vars cannot hold real newlines, so the key is stored escaped. Strips outer quotes if present. */
function normalizePrivateKey(rawKey: string): string {
  let key = rawKey.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  return key.includes("\\n") ? key.replace(/\\n/g, "\n") : key;
}

function readConfig(): ServiceAccountConfig | null {
  const propertyId =
    process.env.GA_PROPERTY_ID || process.env.NEXT_GA_PROPERTY_ID;

  if (!propertyId) return null;

  const clientEmail = process.env.GA_CLIENT_EMAIL;
  const rawKey = process.env.GA_PRIVATE_KEY;

  if (clientEmail && rawKey) {
    return {
      clientEmail,
      privateKey: normalizePrivateKey(rawKey),
      propertyId,
    };
  }

  return null;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(config: ServiceAccountConfig): Promise<string> {
  const now = Math.floor(Date.now() / 1000);

  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return cachedToken.value;
  }

  const edgeCache = getEdgeCache();
  if (edgeCache) {
    try {
      const hit = await edgeCache.match(GA4_TOKEN_CACHE_KEY);
      if (hit) {
        const parsed = (await hit.json()) as { value: string; expiresAt: number };
        if (parsed?.value && parsed.expiresAt > now + 60) {
          cachedToken = parsed;
          return parsed.value;
        }
      }
    } catch {
      // Ignore cache read error.
    }
  }

  const key = await importPKCS8(config.privateKey, "RS256");

  const assertion = await new SignJWT({ scope: GA4_SCOPE })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(config.clientEmail)
    .setAudience(TOKEN_URL)
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`GA4 token exchange failed: ${response.status}`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };

  cachedToken = {
    value: data.access_token,
    expiresAt: now + (data.expires_in ?? 3600),
  };

  if (edgeCache) {
    const ttl = Math.max(60, cachedToken.expiresAt - Math.floor(Date.now() / 1000) - 120);
    try {
      await edgeCache.put(
        GA4_TOKEN_CACHE_KEY,
        new Response(JSON.stringify(cachedToken), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": `public, max-age=${ttl}`,
          },
        }),
      );
    } catch {
      // Best-effort edge cache write.
    }
  }

  return cachedToken.value;
}

export interface Ga4ReportRequest {
  startDate: string;
  endDate: string;
  metrics: string[];
}

export async function runGa4Report({
  startDate,
  endDate,
  metrics,
}: Ga4ReportRequest): Promise<string[] | null> {
  const config = readConfig();
  if (!config) return null;

  const edgeCache = getEdgeCache();
  const reportCacheKey = `https://internal-cache.local/ga4/report/${encodeURIComponent(config.propertyId)}/${encodeURIComponent(startDate)}/${encodeURIComponent(endDate)}/${encodeURIComponent(metrics.join(","))}`;

  if (edgeCache) {
    try {
      const hit = await edgeCache.match(reportCacheKey);
      if (hit) {
        return (await hit.json()) as string[];
      }
    } catch {
      // Ignore cache read error.
    }
  }

  try {
    const token = await getAccessToken(config);

    const response = await fetch(
      `${GA4_ENDPOINT}/properties/${config.propertyId}:runReport`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dateRanges: [{ startDate, endDate }],
          metrics: metrics.map((name) => ({ name })),
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`GA4 runReport failed: ${response.status}`);
    }

    const data = (await response.json()) as {
      rows?: { metricValues?: { value?: string }[] }[];
    };

    const row = data.rows?.[0];
    if (!row?.metricValues) return null;

    const values = row.metricValues.map((metric) => metric.value ?? "0");
    if (edgeCache) {
      try {
        await edgeCache.put(
          reportCacheKey,
          new Response(JSON.stringify(values), {
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": `public, max-age=${GA4_REPORT_TTL_SECONDS}`,
            },
          }),
        );
      } catch {
        // Best-effort edge cache write.
      }
    }

    return values;
  } catch (error) {
    console.error("Error fetching GA4 report:", error);
    return null;
  }
}

/** Total active users over the trailing 30 days, or null when unconfigured. */
export async function fetchActiveUsers30d(): Promise<number | null> {
  const values = await runGa4Report({
    startDate: "30daysAgo",
    endDate: "today",
    metrics: ["activeUsers"],
  });

  if (!values?.[0]) return null;

  const parsed = Number.parseInt(values[0], 10);
  return Number.isFinite(parsed) ? parsed : null;
}
