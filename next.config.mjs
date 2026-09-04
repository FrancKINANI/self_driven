/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,

  // Performance optimizations
  compress: true,
  poweredByHeader: false,

  // Static export requires unoptimized images. Covers are rendered with plain
  // <img> tags whose srcs already carry the basePath (lib/base-path.ts), so
  // no next/image loader/config is needed.
  images: {
    unoptimized: true,
  },

  typescript: {
    // ignoreBuildErrors: true,
  },
};

export default nextConfig;