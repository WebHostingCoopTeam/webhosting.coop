import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import type { ReactNode } from "react";
import Link from "next/link";
import { themeInitScript } from "@webhostingcoop/whc-theme/presets";
import { ThemeProvider } from "@webhostingcoop/whc-theme/react";
import { Footer, Header, TopBar } from "@webhostingcoop/whc-theme/chrome";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "700", "800", "900"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webhosting.coop"),
  authors: [{ name: "The People" }],
  icons: { icon: "/images/favicon.ico" },
};

/*
 * Cross-site chrome (TopBar/Header/Footer + theme chooser) comes from
 * @webhostingcoop/whc-theme (^0.1.1, published on npm).
 * The unified nav covers Hosting (/hosting -> /website-hosting alias
 * stub), Membership, About (/about -> /about-us), and Contact
 * (/contact -> /contact-us), plus Townhall/Blog, the dashboard login,
 * and the phone number. The localNav slots below keep every other
 * legacy destination reachable exactly once in the header, and the
 * full legacy footer link set in the footer.
 *
 * Logo decision: logoSrc points at the existing public images
 * (/images/template/new-logo.svg, new-footer-logo.svg) rather than a
 * bundler import of the package assets. The files are byte-identical
 * to @webhostingcoop/whc-theme/assets/*, and the public paths keep
 * the legacy URLs stable with no hashed asset names.
 */
const HEADER_LOCAL_NAV: [string, string][] = [
  ["/domain-names/", "Domain Names"],
  ["/cloud-hosting/", "Cloud Hosting"],
  ["/dedicated-hosting/", "Dedicated Hosting"],
  ["/enterprise-hosting/", "Enterprise Hosting"],
];

/* Legacy COMPANY grouping: About/Contact (unified nav) plus these
   render in the header's Company dropdown. */
const HEADER_COMPANY_NAV: [string, string][] = [
  ["/about-coop/", "About .COOP"],
  ["/datacenters-technology/", "Technology"],
];

const FOOTER_LOCAL_NAV: [string, string, string][] = [
  ["/cloud-hosting/", "Cloud Hosting", "Cloud Hosting"],
  ["/dedicated-hosting/", "Dedicated Hosting", "Dedicated Hosting"],
  ["/enterprise-hosting/", "Enterprise Hosting", "Enterprise Hosting"],
  ["/domain-names/", "Domain Names", "Domain Names"],
  ["/about-coop/", "About .COOP", "About .COOP"],
  ["/datacenters-technology/", "Datacenters and Technology", "Technology"],
  // Legacy /non-profits and /cooperatives were dead links; point them
  // at the closest live pages (as the pre-chrome footer did).
  ["/membership/", "Non-Profits", "Non-Profits"],
  ["/about-coop/", "Cooperative Associations", "Cooperatives"],
  ["/support/", "Technical Support", "Support"],
  // Legacy /knowledgebase was a dead link.
  ["/support/", "Knowledgebase", "Knowledgebase"],
  ["/report-abuse/", "Report Abuse", "Report Abuse"],
];

export default function RootLayout({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="en" className={raleway.variable} suppressHydrationWarning>
      <head>
        {/* No-FOUC: stamp the resolved preset (stored choice, else
            prefers-color-scheme) on <html> before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans text-body antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <TopBar site="main" showThemeChooser />
          <Header
            site="main"
            showThemeChooser={false}
            logoSrc="/images/template/new-logo.svg"
            localNav={
              <>
                {HEADER_LOCAL_NAV.map(([href, label]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </>
            }
            companyNav={
              <>
                {HEADER_COMPANY_NAV.map(([href, label]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </>
            }
          />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer
            site="main"
            logoSrc="/images/template/new-footer-logo.svg"
            localNav={
              <>
                {FOOTER_LOCAL_NAV.map(([href, title, label]) =>
                  href.startsWith("http") ? (
                    <a
                      key={`${href}-${label}`}
                      href={href}
                      title={title}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link key={`${href}-${label}`} href={href} title={title}>
                      {label}
                    </Link>
                  ),
                )}
              </>
            }
            copyright={
              <>
                <span>
                  Copyright © {year}{" "}
                  <Link href="/" title="WebHosting.coop Internet Cooperative">
                    WebHosting.coop Internet Cooperative
                  </Link>
                </span>
                <span className="whc-footer-legal-links">
                  <Link href="/privacy-policy/">Privacy Policy</Link>
                  {" · "}
                  <Link href="/terms-of-service/">TOS</Link>
                  {" · "}
                  <em>
                    <a
                      href="https://www.freepik.com"
                      target="_blank"
                      rel="noreferrer"
                      title="Good People! <3"
                    >
                      Freepik.com
                    </a>
                  </em>
                  {" · "}
                  <a
                    href="https://en.wikipedia.org/wiki/Pay_it_forward"
                    target="_blank"
                    rel="noreferrer"
                    title="Pay it Forward"
                  >
                    π
                  </a>
                </span>
              </>
            }
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
