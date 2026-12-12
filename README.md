# WebHosting.coop

[![GitHub Pages](https://github.com/WebHostingCoopTeam/webhosting.coop/actions/workflows/pages.yml/badge.svg)](https://github.com/WebHostingCoopTeam/webhosting.coop/actions/workflows/pages.yml)
[![License: GPL-3.0-only](https://img.shields.io/badge/license-GPL--3.0--only-blue.svg)](LICENSE)

The WebHosting.coop main site, live at
[webhosting.coop](https://webhosting.coop), as a static Next.js export
deployed to GitHub Pages from the `php` branch (the default branch,
kept under its legacy name). It replaced the legacy PHP site page for
page: same 15 routes, same visible copy, same images at the same
paths.

## Stack

Aligned across WebHosting.coop properties (this site, TownHall upgrade,
blog): **Next.js 15.5.29, React 19.3.1, Tailwind CSS 4.1.18**
(`@tailwindcss/postcss`), TypeScript 5.9.3, pnpm 12.29.0.

- App Router + TypeScript, `output: "export"`, `trailingSlash: true`
  (routes export as `about-us/index.html` and are served at
  `/about-us/`; `/about-us` 301s there on Pages, and legacy
  `/about-us.php` forwards via the stub directories in `public/`).
  `robots.txt`/`sitemap.xml` are Next metadata routes
  (`src/app/robots.ts`, `sitemap.ts`); the 404 is branded
  (`src/app/not-found.tsx`).
- Tailwind v4 utilities are the styling system of record; bespoke section
  styling lives in `@layer components` in `src/app/globals.css`.
- Design tokens (`--whc-*` CSS variables + Tailwind `@theme`), the
  cross-site chrome (`TopBar`/`Header`/`Footer`, `site="main"`), and the
  theme chooser come from the shared `@webhostingcoop/whc-theme`
  package: CSS imported once in `src/app/globals.css`, chrome/provider
  wired in `src/app/layout.tsx` with the no-FOUC `themeInitScript`.
  It is consumed from npm as `^0.1.4`. Six presets (brand light default,
  WHC dark, parchment, solarized, OLED, copper ember); first visits
  follow `prefers-color-scheme`, picks persist in a
  `Domain=.webhosting.coop` cookie. The brand-light page background
  stays legacy white (site-local `--site-*` tokens in `globals.css`);
  other presets resolve surfaces from the theme tokens. See DESIGN.md.
- The unified chrome nav links `/hosting`, `/about`, `/contact`; alias
  stubs (`public/hosting.html`, `about.html`, `contact.html`, plus
  `.htaccess` 301s) forward those to the canonical legacy routes
  `/website-hosting`, `/about-us`, `/contact-us`. Legacy destinations
  outside the unified nav ride the chrome `localNav` slots.
- Raleway via `next/font/google`; icons are inline SVG (`Icon` component).
  No legacy JS/CSS frameworks, icon fonts, or analytics/social SDKs.
- `public/.htaccess` ships Apache/cPanel parity rules (Pages ignores
  it): 301s from legacy `*.php` URLs to the clean trailing-slash
  URLs, a branded `ErrorDocument 404`, and security headers.

## Develop / build / verify

```sh
pnpm install
pnpm dev          # local dev server
pnpm build        # static export into out/
pnpm verify       # routes + internal link/anchor + banned-string checks
python3 scripts/parity.py out php   # visible-text parity vs the PHP branch
```

Deploy by publishing the contents of `out/` to the web root.

## Preserved behaviour

- Domain search/transfer POSTs to
  `https://dashboard.webhosting.coop/domainchecker.php` with the exact
  legacy field names (`token`, `domain`, `transfer`); each form now has a
  unique id. The home-page form was commented out in the PHP and is live
  again under the hero.
- Dashboard login and order links unchanged.
- YouTube video `YUddTrEyuXk` in a modal on the home page (autoplay on
  open, stops on close); `qPhbcosF68w` embedded on the four hosting pages
  (it was commented out in the PHP).
- Quote carousel on About Us auto-advances every 16s (legacy interval).
- Tabs, FAQ accordions, and the datacenter photo gallery (lightbox) are
  React components replacing the old plugins.

## Broken bits fixed

- Contact form posted to `#`: now composes a `mailto:contact@webhosting.coop`
  message from the same fields, with a note saying so.
- Dead live-chat handler: now a plain email link.
- Footer dead links: `/non-profits` → `/membership`,
  `/cooperatives` → `/about-coop`, `/knowledgebase` → `/support`.
- Removed the legacy Universal Analytics tag and Facebook SDK; removed
  Google+ links.
- Placeholder images on About Us (external placeholder/face services)
  removed; carousel indicators are now plain dots.
- Copyright year is the current year (was hard-coded 2020).
- Support and Report Abuse were empty shells with a bogus
  dedicated-hosting sub-nav: now real minimal pages (phone, email,
  dashboard login; abuse reports by email with subject). The same bogus
  sub-nav on Datacenters/Technology now links to that page's own sections.
- Video modal's dead "Modal title" / "Save changes" replaced with a real
  title and Close button.
- Dead in-page anchors repaired (missing section ids added; a few links
  repointed at the closest live section); a missing
  `/images/server.png` now points at the existing
  `/images/dedicated-hosting/server.png`.
- Dropped `inc/backup`, `inc/header-bak.php`, `inc/navigation copy.php`,
  `.ftpquota`, `link.txt`, and the empty `cdn/` / `static/` directories.

## Metadata fills

Per-page metadata comes from the PHP variables. Where they were empty,
values were filled sensibly: Open Graph title/description/URL/image for
Contact Us, Support, Privacy Policy, Report Abuse, and Terms of Service
(from the page title/description and the default share image); keywords
for Datacenters/Technology, Privacy Policy, Report Abuse, and Terms of
Service; descriptions for Privacy Policy, Report Abuse, and Terms of
Service.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Developer documentation for
all WebHosting.coop properties is at
[dev.webhosting.coop](https://dev.webhosting.coop).

## License

GPL-3.0-only. See [LICENSE](LICENSE).
