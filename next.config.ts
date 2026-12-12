import type { NextConfig } from "next";

// Static export for GitHub Pages (production) / Apache. trailingSlash
// is true so routes export as about-us/index.html: Pages serves
// /about-us/ directly and 301s /about-us there, instead of 404ing
// the trailing-slash form (the old extensionless export did).
// Canonicals, internal links, and the legacy .php/alias stubs all
// point at the slashed form; public/.htaccess mirrors it on Apache.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
