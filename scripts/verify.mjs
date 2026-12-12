#!/usr/bin/env node
/**
 * Post-build checks over the static export (out/):
 *  - all 15 routes exported
 *  - internal links/assets resolve, anchors exist, no internal .php hrefs
 *  - no legacy library/tracker/placeholder strings in source or export
 * Usage: pnpm build && node scripts/verify.mjs [outDir]
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2] ?? join(root, "out");
const ROUTES = [
  "index", "about-coop", "about-us", "cloud-hosting", "contact-us",
  "datacenters-technology", "dedicated-hosting", "domain-names",
  "enterprise-hosting", "membership", "privacy-policy", "report-abuse",
  "support", "terms-of-service", "website-hosting",
];

let failures = 0;
const fail = (msg) => { failures++; console.log("FAIL", msg); };

for (const route of ROUTES) {
  if (!existsSync(join(out, `${route}.html`))) fail(`missing route ${route}.html`);
}
console.log(`routes: ${ROUTES.length} expected`);

const htmlByRoute = new Map();
for (const route of ROUTES) {
  const file = join(out, `${route}.html`);
  if (existsSync(file)) htmlByRoute.set(route, readFileSync(file, "utf8"));
}
const idsOf = (html) => new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));

let internal = 0, dead = 0, phpHrefs = 0, anchors = 0, deadAnchors = 0;
for (const [route, html] of htmlByRoute) {
  for (const m of html.matchAll(/ (?:href|src)="([^"]*)"/g)) {
    const url = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith("#")) {
      anchors++;
      if (url.length > 1 && !idsOf(html).has(url.slice(1))) {
        deadAnchors++; fail(`${route}: dead anchor ${url}`);
      }
      continue;
    }
    if (!url.startsWith("/")) { fail(`${route}: relative url ${url}`); continue; }
    internal++;
    const [path, frag] = url.split("#");
    if (path.endsWith(".php")) { phpHrefs++; fail(`${route}: .php href ${url}`); }
    const clean = decodeURIComponent(path.split("?")[0]);
    const candidates = clean === "/"
      ? [join(out, "index.html")]
      : [join(out, clean), join(out, `${clean}.html`), join(out, clean, "index.html")];
    const found = candidates.find((c) => existsSync(c) && statSync(c).isFile());
    if (!found) { dead++; fail(`${route}: dead link ${url}`); continue; }
    if (frag && found.endsWith(".html")) {
      anchors++;
      if (!idsOf(readFileSync(found, "utf8")).has(frag)) {
        deadAnchors++; fail(`${route}: dead anchor ${url}`);
      }
    }
  }
}
console.log(`internal links/assets: ${internal}, dead: ${dead}, internal .php hrefs: ${phpHrefs}`);
console.log(`anchors checked: ${anchors}, dead: ${deadAnchors}`);

// Note: /bootstrap/ alone is not banned -- "Bootstrap" is timeline copy
// on About Us; only the library assets are.
const BANNED = [/jquery/i, /bootstrap(\.min)?\.(css|js)/i, /chaport/i, /UA-74901010/, /plus\.google/, /placehold\.it/, /uifaces/, /baguette/i, /tech\.webhosting\.coop/];
function walk(dir, exts, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, exts, acc);
    else if (exts.some((e) => entry.name.endsWith(e))) acc.push(p);
  }
  return acc;
}
let bannedHits = 0;
const files = [
  ...walk(join(root, "src"), [".tsx", ".ts", ".css"]),
  ...walk(out, [".html"]),
];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const re of BANNED) {
    const hits = text.match(new RegExp(re, "gi"));
    if (hits) { bannedHits += hits.length; fail(`${file}: ${re} x${hits.length}`); }
  }
}
console.log(`banned-string hits (source+export): ${bannedHits}`);
console.log(failures === 0 ? "VERIFY OK" : `VERIFY FAILED (${failures})`);
process.exit(failures === 0 ? 0 : 1);
