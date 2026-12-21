#!/usr/bin/env python3
"""
apply-consent.py — add the privacy consent banner to every published page.

For each HTML page (scripts/ and docs/ are not published pages):
  - <head> gets /assets/css/consent.css and /assets/js/consent.js
  - the footer gets a "Privacy settings" button next to the Privacy link
    (hidden until consent.js shows it, so it never shows without the script)

Generated pages get the same lines from their templates in build-handbook.py and
build-research.py, and apply-shell.py keeps the button in the canonical footer.

Idempotent: a second run changes nothing.
"""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

HEAD = ('  <link rel="stylesheet" href="/assets/css/consent.css" />\n'
        '  <script src="/assets/js/consent.js" defer></script>\n')
BUTTON = ('<button type="button" class="footer__nav-link" data-consent-settings hidden>'
          'Privacy settings</button>')

# Privacy link inside a footer column: the button goes on its own line below it.
COLUMN_LINK = re.compile(r'^(?P<indent>[ \t]*)<a href="/privacy\.html" class="footer__nav-link">Privacy</a>\n',
                         re.M)
# Legal link inside the one-line copyright footer (impressum.html, privacy.html).
COPY_LINK = re.compile(r'(<a href="/(?:privacy|impressum)\.html" class="footer__nav-link">'
                       r'(?:Privacy|Impressum)</a>)(</span>)')


def pages():
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT)
        if rel.parts[0] in {".git", "node_modules", "scripts", "docs"}:
            continue
        yield p


def apply(text):
    if "/assets/js/consent.js" not in text and "</head>" in text:
        text = text.replace("</head>", HEAD + "</head>", 1)
    if "data-consent-settings" not in text:
        new = COLUMN_LINK.sub(lambda m: m.group(0) + m.group("indent") + BUTTON + "\n", text, count=1)
        if new == text:
            new = COPY_LINK.sub(lambda m: m.group(1) + " · " + BUTTON + m.group(2), text, count=1)
        text = new
    return text


def main():
    changed = 0
    for p in pages():
        old = p.read_text(encoding="utf-8")
        new = apply(old)
        if new != old:
            p.write_text(new, encoding="utf-8")
            changed += 1
    print(f"apply-consent: {changed} page(s) updated")


if __name__ == "__main__":
    main()
