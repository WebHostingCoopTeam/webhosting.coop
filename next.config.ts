import type { NextConfig } from "next";

// Static export for Apache/cPanel hosting. trailingSlash stays false so
// routes export as extensionless-URL-friendly files (about-us.html) that
// public/.htaccess serves at /about-us, matching the old PHP URLs.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
