import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Static export: emit sitemap.xml at build time (it 404ed before).
// Canonical trailing-slash URLs only; alias/.php stubs are excluded.
export const dynamic = "force-static";

const ROUTES = [
  "/",
  "/website-hosting/",
  "/cloud-hosting/",
  "/dedicated-hosting/",
  "/enterprise-hosting/",
  "/domain-names/",
  "/membership/",
  "/about-us/",
  "/about-coop/",
  "/datacenters-technology/",
  "/contact-us/",
  "/support/",
  "/privacy-policy/",
  "/terms-of-service/",
  "/report-abuse/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${SITE_URL}${route}` }));
}
