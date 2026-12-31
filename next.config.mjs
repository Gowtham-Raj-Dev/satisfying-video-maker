/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // INSIDE_BASE_PATH is set only by codelove-parent-domain/scripts/build-inside.mjs, for the copy at codelove.in/products/satisfying-video-maker/.
  basePath: process.env.INSIDE_BASE_PATH || undefined,
  reactStrictMode: false,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
