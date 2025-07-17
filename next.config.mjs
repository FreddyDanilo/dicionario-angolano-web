/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
  trailingSlash: false,
  skipTrailingSlashRedirect: false,

  async headers() {
    return [
      {
        source: "/rss.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/rss+xml",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600",
          },
        ],
      },
      {
        source: "/news-sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600",
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/words/:path*",
        destination: "/word/:path*",
        permanent: true,
      },
      {
        source: "/categories/:path*",
        destination: "/category/:path*",
        permanent: true,
      },
      {
        source: "/posts/:path*",
        destination: "/blog/:path*",
        permanent: true,
      },
    ];
  },

  compress: true,
  poweredByHeader: false,

  images: {
    domains: ["dicionarioangolano.com"],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
