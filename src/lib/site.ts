import type { Metadata } from "next";

export const SITE_URL = "https://webhosting.coop";
export const DASHBOARD_LOGIN_URL =
  "https://dashboard.webhosting.coop/index.php/login";
export const DASHBOARD_ORDER_URL =
  "https://dashboard.webhosting.coop/index.php/store/web-hosting/webhostingcoop-membership-cpanel-account";
export const DOMAIN_CHECKER_URL =
  "https://dashboard.webhosting.coop/domainchecker.php";
export const CONTACT_EMAIL = "contact@webhosting.coop";
export const PHONE_DISPLAY = "855.512.2667";
export const PHONE_HREF = "tel:8555122667";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/facebook-share.png`;

export interface PageMetaInput {
  title: string;
  keywords: string;
  description: string;
  /** Canonical path, e.g. "/about-us" ("/" for home). */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

/**
 * Builds Next Metadata from the old PHP per-page variables
 * ($pagetitle/$keywords/$description/$fbtitle/$fbdescription/$urlpath/
 * $fbimagepath). Empty legacy values were filled in per page; see README.
 */
export function pageMetadata(input: PageMetaInput): Metadata {
  const url = input.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${input.path}`;
  const ogTitle = input.ogTitle || input.title;
  const ogDescription = input.ogDescription || input.description;
  const ogImage = input.ogImage || DEFAULT_OG_IMAGE;
  return {
    title: input.title,
    keywords: input.keywords,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: ogTitle,
      description: ogDescription,
      siteName: "WebHosting.coop Cooperative Association",
      images: [ogImage],
    },
    other: { "fb:app_id": "486632402007384" },
  };
}
