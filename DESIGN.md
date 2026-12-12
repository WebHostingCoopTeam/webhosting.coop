---
name: WebHosting.coop (main site)
description: Persuade-mode marketing site for the Web Hosting Cooperative — per-site deltas over the shared whc-theme system.
colors:
  page-background: "#ffffff"
  hero-scrim: "rgb(0 60 90 / 0.55)"
  timeline-danger: "#b3261e"
typography:
  display:
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.2
  headline:
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  price:
    fontSize: "2.6rem"
    fontWeight: 900
    lineHeight: 1.2
components:
  button-contrast:
    backgroundColor: "#f58220"
    textColor: "#003c5a"
    padding: "0.55rem 1.4rem"
  button-order:
    backgroundColor: "#f58220"
    textColor: "#003c5a"
    rounded: "999px"
    padding: "0.8rem 2rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "#0c719e"
    padding: "0.8rem 2rem"
---

# Design System: WebHosting.coop (main site)

## Overview

**Creative North Star: "The Cooperative Storefront"**

This is the public marketing site for the Web Hosting Cooperative: a
**Persuade-mode** surface whose job is to convert visitors into members —
hosting plans, domain search, pricing, and the co-op story. It is not a
product UI and not a reading surface; every page leads with a banner or
hero, a price or a promise, and a call to action.

This file is **deltas only**. The grand source of truth for tokens,
palette, typeface, radii, shadows, and chrome (nav, footer, theme
chooser, dark preset) is the shared theme package:
[whc-theme DESIGN.md](https://github.com/WebHostingCoopTeam/whc-theme/blob/main/DESIGN.md).
Everything below records only what the main site does differently or how
it applies the shared system to marketing pages. If this file and
whc-theme disagree on a token value, whc-theme wins and this file is
stale. The frontmatter above therefore carries only site-local values
(the white page background, the hero scrim, the legacy type scale, and
the CTA button recipes); shared tokens are referenced by name
(`--whc-primary`, `--whc-accent`, `--whc-radius`, …) and consumed in
`src/app/globals.css` via the theme's Tailwind v4 entry.

The site is a faithful Next.js port of the legacy PHP site, so its
visual character is inherited, not invented: photographic blue banners,
centered section headings, feature grids with small illustrative icons,
price tables, and orange conversion buttons on deep cooperative blue.
Modernize by tightening spacing and hierarchy, not by changing the
vocabulary.

**Key Characteristics:**

- Persuade mode: hero/banner first, price or promise second, CTA always
  in reach.
- Legacy white page background (see Colors) over the theme's warm
  off-white.
- Deep-blue photographic banners with white text; orange reserved for
  conversion.
- Centered section titles, icon-led feature grids, bordered price
  tables.
- Legacy class hooks (`.mainbg`, `.btn-contrast`, `.price-table`, …)
  kept for parity; layout comes from Tailwind utilities.

## Colors

The palette is whc-theme's: cooperative blue as primary (anchor steps
500 `#0c719e`, 800 `#083f59`, 900 `#003c5a`), orange accent (500
`#f58220`) for conversion, and the theme background `#f8f7f4`. Those
values are owned and normatively defined by whc-theme; they are listed
here once for orientation only.

### Site deltas

- **Legacy White** (`page-background`, #ffffff): in the brand-light
  preset (`whc-light`, the default) the main site keeps the legacy PHP
  site's white page background instead of the theme's warm off-white
  `--whc-bg` (#f8f7f4, which comes from the blog). Cards, inputs, TLD
  boxes, timeline panels, and the sticky sub-nav are likewise white in
  that preset. This is a deliberate decision recorded in `globals.css`
  as the site-local `--site-page-bg` / `--site-card-bg` /
  `--site-input-bg` / `--site-subnav-bg` tokens, not an oversight; in
  every other preset those tokens resolve from `--whc-bg` /
  `--whc-surface` (see Dark Preset Behavior).
- **Hero Scrim** (`hero-scrim`, rgb(0 60 90 / 0.55)): a 55% deep-blue
  (900-family) overlay laid over banner photography so white headline
  text stays legible. Applied as a flat linear-gradient layer over the
  photo, never as a blur or vignette.
- **Timeline Danger** (`timeline-danger`, #b3261e): the one site-local
  semantic color, used only for the "danger" badge on the about-us
  history timeline. Success/warning/info badges use theme accent and
  primary tokens.

### Named Rules

**The Orange Means Order Rule.** The accent orange is for conversion
actions (order, search, contrast CTAs) and small success markers. It is
never a section background, heading color, or decorative fill; if
everything is orange, nothing converts.

**The White Delta Rule.** Do not "fix" the brand-light white
background to the theme off-white, or vice versa, in passing. It is a
recorded per-site decision, scoped to the `whc-light` preset via the
`--site-*` surface tokens; changing it is a design decision to make
explicitly.

## Typography

Typeface is inherited from whc-theme (`--whc-font-sans`); the main site
defines no font of its own. What it does define is the legacy marketing
scale, set in `globals.css` base layer:

### Hierarchy

- **Display** (800, 2.6rem, 1.2): page `h1`, hero and banner headlines.
  White on banners, theme ink on white.
- **Headline** (700, 2rem, 1.2): section `h2`, centered by default
  (`.section h2`). Left-aligned only inside banner text blocks and
  feature copy.
- **Title** (700, 1.6rem, 1.2): `h3` feature and card headings.
  `h4`/`h5` continue the scale at 1.25rem/1.1rem, weight 700.
- **Body** (400, 1rem, 1.6): marketing copy; generous line-height is
  part of the legacy feel. Banner subheads step up to 1.4rem italic,
  banner checklist items to 1.2rem.
- **Price** (900, 2.6rem): the plan price numeral in price tables,
  theme primary-deep, paired with a muted 1rem "/mo" suffix and a
  muted membership line. The price is the loudest numeral on the page
  by design.

### Named Rules

**The Centered Section Rule.** Section headings center; body copy does
not. Centered paragraphs are for short ledes under a section title,
never for multi-line feature or legal copy (privacy/terms pages read
left-aligned).

## Layout

- **Container:** `max-w-6xl` (72rem) centered, `px-4` gutters. The CTA
  banner narrows to `max-w-4xl` to keep the ask focused.
- **Sections:** full-width bands alternating white, theme surface
  (`.greybg`), blue gradient (`.bluebg`, primary-dark → primary), and
  photographic banners. Vertical rhythm is legacy-generous: heroes and
  photo banners pad 90px, content sections 20–50px, CTA banner
  `py-14`.
- **Feature grids:** icon-over-heading-over-copy columns (home product
  grid, hosting feature rows, help icons). Feature icons cap at 72px
  tall; the home logo strip caps at 42px. Grids collapse to a single
  column on small screens via the legacy `sm:`/`md:`/`lg:` width
  utilities.
- **Sticky sub-navigation:** long product pages carry an in-page
  sub-nav (`#page-nav2`) that sticks to the top with a near-opaque
  `--site-subnav-bg` background and a hairline bottom border.
- **Responsive behavior** comes from Tailwind breakpoints; there is no
  separate mobile design language. Banner text left-aligns
  (`.banner-txt`) even where the banner container centers.

## Elevation & Depth

Mostly flat. Depth comes from band contrast (white / surface / blue /
photo) and hairline borders (`--whc-border`), not from shadows. The
theme shadow (`--whc-shadow`) is reserved for genuinely lifted
objects: price tables, team cards, and the carousel arrows. Banner
headlines use a hard text-shadow (2px 2px, 60% black) for legibility
over photography — a legacy device, kept only there.

**The Flat-By-Default Rule.** If an element is not a price table, a
team card, or a floating control, it gets a border or a band change,
not a shadow.

## Shapes

Corner language is the theme's: `--whc-radius` on buttons, inputs, and
TLD boxes; `--whc-radius-lg` on cards, timeline panels, and datacenter
photos. Two site signatures sit on top of that:

- **Pill CTA:** the hero order button adds `.rounded` (999px) — the
  one fully-rounded rectangle on the site, marking the primary
  conversion action.
- **Circles:** team avatars, timeline badges (40px), and carousel
  dots/arrows are circular. Square corners appear only where a control
  joins another (domain search input + button, transfer button).

## Components

### Hero / Photo Banner

The signature Persuade component. Full-width photographic background
under the hero scrim, 90px vertical padding, white display headline,
italic 1.4rem subhead or a checklist, and one pill order CTA. Variants:
home hero (`.mainbg`, with video play button), product banners
(`#website-banner`, `#dedicated-banner`, `#cloud-banner`,
`#enterprise-banner`), and the gradient-only sub-banner for interior
pages (135deg primary-deep → primary, `py-14`, left-aligned title).
One hero per page, always first.

### Carousel

Used on about-us for member/story slides. Auto-advances on the legacy
16s interval, pauses on hover, with circular translucent-surface
prev/next arrows (theme shadow, ink chevrons) and dot
indicators (primary when active, primary-200/300 otherwise). Slides
are hidden, not slid — no transform animation. Keep the slow interval;
this is a reading carousel, not a billboard.

### Feature Grids

Icon (≤72px), title, two-to-three lines of copy, optional ghost-button
link. Home product grid, "three features" rows, sub-feature rows, and
help-icon rows are all this one pattern at different column counts.
Icons are the legacy illustrative SVGs/PNGs in `public/images/`; do
not substitute a generic icon font for them.

### Pricing / CTA

- **Price tables:** bordered, theme-shadowed, striped feature rows
  (surface on odd rows), price numeral per Typography, membership
  note muted. The order button inside is the orange contrast CTA.
- **CTA banner:** 135deg primary → primary-deep gradient band,
  centered white headline, accent-light links. Closes product pages;
  one per page, at the end.
- **Domain search:** joined input + orange search button (square
  inner corners), TLD price boxes below (`--site-card-bg`, bordered, surface
  TLD header strip, primary price). The domain-names page inverts the
  section to the blue gradient with white title.

### Buttons

Legacy `btn-*` names, theme colors. Base: weight 700, `--whc-radius`,
padding 0.55rem 1.4rem, hover brightens (`brightness(1.07)`) rather
than shifting hue. Variants: **contrast** (accent orange, primary-deep
text — the conversion button; `button-order` is its pill, 1.3rem
form), **ghost** (transparent, primary border/text, fills primary on
hover — secondary navigation to product pages), **inverted ghost**
(white border/text for use on blue/photo bands), **transfer/search**
(square-joined domain actions). Size steps: `btn-e` small, `btn-a`
medium, `btn-lg`/`btn-order` large.

### Cards, Timeline, Tables

Team cards: `--site-card-bg`, bordered, radius-lg, theme shadow, centered,
circular avatar, primary-deep name, muted profession/motto. History
timeline: 3px primary-200 spine, 40px circular badges (primary /
accent / accent-600 / danger / primary-light by kind), `--site-card-bg` bordered
panels. Data tables: full-width, hairline row borders, striped
variant on surface.

### Imagery

274 legacy images under `public/images/`, served unoptimized from the
static export. Photography is for banners and datacenter/team
sections; illustration (SVG) is for feature icons and co-op principle
marks. Banner photos always sit under the hero scrim with white text —
never bare photo with text on top. New imagery should match the legacy
set's bright, literal, slightly stock-photo character rather than
introducing a new illustration style mid-site.

### Dark Preset Behavior

The theme chooser is integrated: the root layout stamps the resolved
preset before first paint (`themeInitScript`, no FOUC), wraps the page
in `ThemeProvider`, and renders the package chrome (`TopBar` /
`Header` / `Footer`, `site="main"`) with the `ThemeChooser` in the
header. All six presets are live — `whc-light` (brand default),
`whc-dark`, `parchment`, `solarized`, `oled`, `copper-ember`. First
visits follow `prefers-color-scheme`; a picked preset persists in a
`Domain=.webhosting.coop` cookie (localStorage off WHC hosts), so the
choice follows the visitor across the main site, Townhall, and the
blog. Preset behavior, tokens, and persistence are owned by whc-theme;
this site only decides how its own surfaces answer:

- Anything colored through `--whc-*` tokens (text, links, bands,
  buttons, borders, muted copy, chrome) follows the preset
  automatically. Foreground text uses `--whc-ink`, never
  `--whc-primary-deep`: in dark presets primary-deep is a near-black
  surface token, so ink is the only legible heading/link color across
  presets (the two are identical in brand light).
- The formerly literal whites — page background, cards, inputs, TLD
  boxes, timeline panels, price tables, FAQ/modal surfaces, and the
  sticky sub-nav — go through the site-local `--site-*` tokens:
  legacy white under `whc-light`, `--whc-bg` / `--whc-surface` under
  every other preset. The white delta is therefore a brand-light
  property, not a hole in the other presets.
- The header logo artwork has dark lettering, so dark presets swap in
  the white-lettered footer artwork; the home vendor-logo strip keeps
  a white backing in dark presets (third-party marks are
  dark-on-transparent). Logo `src` stays on the public
  `/images/template/` paths, byte-identical to the package assets.
- Photo banners and blue gradient bands are already dark surfaces with
  white text and are visually stable across presets; the hero scrim
  stays as-is. White text/borders on photo, blue, and accent surfaces
  are deliberate in every preset.
- The unified chrome nav links Hosting/About/Contact at `/hosting`,
  `/about`, `/contact`; this site's canonical routes stay the legacy
  `/website-hosting`, `/about-us`, `/contact-us`, with alias redirect
  stubs (`public/hosting.html` etc. + `.htaccess` 301s) bridging the
  two. Legacy destinations the unified nav does not carry (domain
  names, cloud/dedicated/enterprise hosting, About .COOP, technology,
  support, legal) ride the header/footer `localNav` slots and the
  footer legal row.

Do not half-darken individual components outside this token pass; a
page that is half preset and half legacy white reads as broken, not as
progress. New surfaces pick a `--site-*` or `--whc-*` token, never a
literal white.

## Do's and Don'ts

### Do:

- **Do** lead every marketing page with a hero or banner and keep one
  orange conversion action visible in the first screen.
- **Do** reference whc-theme tokens (`--whc-*`) for every shared color,
  radius, and shadow; add a site-local value only as a recorded delta
  in this file.
- **Do** keep section headings centered and body copy left-aligned.
- **Do** put banner photography under the 55% deep-blue scrim with
  white text.
- **Do** reuse the legacy feature-grid, price-table, and CTA-banner
  patterns before inventing new marketing components.

### Don't:

- **Don't** restate or fork whc-theme token values here or in CSS; if
  a value needs to change, change it in whc-theme.
- **Don't** use accent orange for backgrounds, headings, or decoration
  (The Orange Means Order Rule).
- **Don't** swap the brand-light white page background for the theme
  off-white, or add literal-white surfaces that ignore the presets,
  outside an explicit design decision (The White Delta Rule).
- **Don't** add shadows to flat bands, feature grids, or buttons
  (The Flat-By-Default Rule).
- **Don't** replace legacy feature illustrations with a generic icon
  set, or speed up the carousel into a billboard.
