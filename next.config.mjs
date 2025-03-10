/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
