/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,

  // Performance optimizations
  compress: true,
  poweredByHeader: false,

  // Custom loader (lib/image-loader.ts) prepends the GitHub Pages basePath to
  // every image src. This is required for static export: plain unoptimized
  // images would keep root-relative /covers/... paths that 404 at /self_driven.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },

  typescript: {
    // ignoreBuildErrors: true,
  },
};

export default nextConfig;