import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — deploys to Render as a plain static site.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  // Permanent redirect alternative spellings.
  // (Static export ignores redirects() — we'll handle these at the host level on launch.)
};

export default nextConfig;
