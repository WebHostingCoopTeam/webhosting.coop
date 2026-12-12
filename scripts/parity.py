#!/usr/bin/env python3
"""Visible-text parity: legacy PHP (from a git ref) vs static export.

Resolves the PHP includes (header top bar, navigation, sub-banner,
sub-navigation, modal, footer), strips comments/scripts/styles, and diffs
the word sequence against each exported HTML page. Remaining diffs should
be only the intentional broken-bit fixes documented in the README/PR.

Usage: python3 scripts/parity.py [outDir] [gitRef]   (defaults: out, php)
"""
import difflib, html, os, re, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "out")
REF = sys.argv[2] if len(sys.argv) > 2 else "php"
PAGES = ["index", "about-coop", "about-us", "cloud-hosting", "contact-us",
         "datacenters-technology", "dedicated-hosting", "domain-names",
         "enterprise-hosting", "membership", "privacy-policy", "report-abuse",
         "support", "terms-of-service", "website-hosting"]


def git_show(path):
    return subprocess.run(["git", "-C", ROOT, "show", f"{REF}:{path}"],
                          capture_output=True, text=True).stdout


def visible_text(s):
    s = re.sub(r"<!--.*?-->", " ", s, flags=re.S)
    s = re.sub(r"<script.*?</script>", " ", s, flags=re.S)
    s = re.sub(r"<style.*?</style>", " ", s, flags=re.S)
    s = re.sub(r"<head.*?</head>", " ", s, flags=re.S)
    s = re.sub(r"<svg.*?</svg>", " ", s, flags=re.S)
    # Submit-button values are visible text.
    s = re.sub(r'<input[^>]*type="submit"[^>]*value="([^"]*)"[^>]*>', r" \1 ", s)
    s = re.sub(r'<input[^>]*value="([^"]*)"[^>]*type="submit"[^>]*>', r" \1 ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    return s.split()


def php_page_text(page):
    raw = git_show(f"{page}.php")
    vars_ = dict(re.findall(r'\$(\w+)\s*=\s*"(.*?)"\s*;', raw, re.S))
    def expand(m):
        inc = m.group(1)
        if inc == "inc/header.php":
            return git_show(inc).split("</head>")[-1]  # top bar only
        if inc == "inc/sub-banner.php":
            return vars_.get("subpagetitle", "")
        if inc == "inc/modal.php":
            return "Modal title Close Save changes"
        return git_show(inc)

    text = re.sub(r"<\?php\s*include\(['\"]([^'\"]+)['\"]\)\s*;\s*\?>",
                  expand, raw)
    text = re.sub(r"<\?php.*?\?>", " ", text, flags=re.S)
    return visible_text(text)


total_old = total_new = 0
for page in PAGES:
    old = php_page_text(page)
    with open(os.path.join(OUT, f"{page}.html")) as f:
        new = visible_text(f.read())
    total_old += len(old); total_new += len(new)
    sm = difflib.SequenceMatcher(None, old, new, autojunk=False)
    print(f"\n=== {page}: php {len(old)} words, export {len(new)} words, "
          f"similarity {sm.ratio():.3f}")
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            continue
        print(f"  {tag}: -{' '.join(old[i1:i2])[:160]!r} +{' '.join(new[j1:j2])[:160]!r}")
print(f"\nTOTAL: php {total_old} words, export {total_new} words")
