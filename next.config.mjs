import { buildSecurityHeaders } from "./lib/security-headers.mjs";

const isDev = process.env.NODE_ENV === "development";
const isProd = process.env.NODE_ENV === "production";
const securityHeaders = buildSecurityHeaders({ isDev });

/** Long-lived immutable caching for fingerprinted build output + static media. */
const immutableCache = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const xmlCache = (seconds) => [
  { key: "Content-Type", value: "application/xml; charset=utf-8" },
  {
    key: "Cache-Control",
    value: `public, max-age=${seconds}, s-maxage=${seconds}, stale-while-revalidate=${Math.floor(seconds / 2)}`,
  },
];

const nextConfig = {
  reactStrictMode: true,

  typescript: {
    tsconfigPath: "tsconfig.build.json",
    ignoreBuildErrors: process.env.SKIP_TYPECHECK === "1",
  },

  outputFileTracingExcludes: {
    "*": [
      "./public/words/**",
      "./public/audios/**",
      "./public/uploads/**",
      "./public/audios.zip",
      "./scripts/**",
      "./**/*.test.*",
      "./node_modules/canvas/**",
      "./node_modules/jest/**",
      "./node_modules/typescript/**",
    ],
  },

  experimental: {
    // 1 MB is plenty for the forms on this site; the previous 10 MB limit was
    // an unnecessary DoS and bandwidth-cost surface for server actions.
    serverActions: { bodySizeLimit: "1mb" },
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "date-fns",
    ],
  },

  trailingSlash: false,
  skipTrailingSlashRedirect: false,

  // Strip console.* from production bundles (keep console.error for
  // observability in Vercel logs).
  compiler: {
    removeConsole: isProd ? { exclude: ["error", "warn"] } : false,
  },

  productionBrowserSourceMaps: false,
  compress: true,
  poweredByHeader: false,

  async headers() {
    return [
      {
        // Security headers on every response.
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/rss.xml",
        headers: [
          { key: "Content-Type", value: "application/rss+xml; charset=utf-8" },
          {
            key: "Cache-Control",
            value:
              "public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600",
          },
        ],
      },
      {
        source: "/news-sitemap.xml",
        headers: xmlCache(3600),
      },
      {
        source: "/sitemap.xml",
        headers: xmlCache(86400),
      },
      {
        // Audio pronunciation files: static, content-addressed by name.
        source: "/audios/:path*",
        headers: immutableCache,
      },
      {
        source: "/words/:path*",
        headers: immutableCache,
      },
      {
        source: "/team/:path*",
        headers: immutableCache,
      },
      {
        // Private mission route: never cached, never indexed, no referrer.
        source: "/:lang(pt|en)/rewards",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/api/reward/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/:lang(pt|en)/recompensa",
        destination: "/:lang/rewards",
        permanent: true,
      },
    ];
  },

  images: {
    // Deliberately unoptimized: Vercel Image Optimization is billed per
    // transformation (5k/month on Hobby) and this site ships thousands of
    // images. Assets are pre-optimized to WebP/AVIF at build time instead.
    unoptimized: true,
  },
};

export default nextConfig;
