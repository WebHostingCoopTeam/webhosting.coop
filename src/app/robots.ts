import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Static export: emit robots.txt at build time (it 404ed before).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
