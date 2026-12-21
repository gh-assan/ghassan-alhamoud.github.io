#!/usr/bin/env python3
"""
Build the engineering handbooks from Markdown into static HTML.

Usage:
    python3 scripts/build-handbook.py
    python3 scripts/build-handbook.py --collection iot-handbook

Reads <collection>/handbook.json and <collection>/md/*.md.
Outputs <collection>/index.html and chapter-NN-slug.html.
"""

import argparse
import json
import re
import os
from pathlib import Path
from datetime import datetime
from typing import Optional, Tuple

import markdown
from markdown.extensions.toc import TocExtension

ROOT = Path(__file__).parent.parent
HANDBOOK_DIR = ROOT / "handbook"
MD_DIR = HANDBOOK_DIR / "md"
OUT_DIR = HANDBOOK_DIR
JSON_PATH = HANDBOOK_DIR / "handbook.json"

BASE_URL = "https://ghassan-alhamoud.com"

# All collections share the renderer, CSS and motion runtime.
COLLECTION_NAMES = ("handbook", "iot-handbook", "iiot-handbook")
COLLECTION = {
    "path": "/handbook/", "title": "The AI-Native Engineering Handbook",
    "shortTitle": "AI-Native Engineering Handbook", "code": "HDBK",
    "indexTagline": "Production-tested agent patterns",
    "description": "A production-tested reference for AI-native engineering patterns: ReAct, Plan-and-Execute, Reflection, multi-agent systems, and more.",
    "intro": "A structured, production-tested guide to the patterns that make autonomous agents reliable. Each chapter includes diagrams, pseudocode, decision frameworks, and the failure modes you will hit in production.",
}

DEFAULT_COLLECTION = dict(COLLECTION)

def configure_collection(name: str):
    global HANDBOOK_DIR, MD_DIR, OUT_DIR, JSON_PATH, COLLECTION
    HANDBOOK_DIR = ROOT / name
    MD_DIR = HANDBOOK_DIR / "md"
    OUT_DIR = HANDBOOK_DIR
    JSON_PATH = HANDBOOK_DIR / "handbook.json"
    data = load_json()
    COLLECTION = {**DEFAULT_COLLECTION, **data, "path": f"/{name}/"}


def collection_links() -> str:
    links = []
    for path, label in (("/handbook/", "AI Engineering"), ("/iot-handbook/", "IoT Engineering"),
                        ("/iiot-handbook/", "IIoT Handbook")):
        current = ' aria-current="page"' if path == COLLECTION["path"] else ""
        links.append(f'<a href="{path}"{current}>{label}</a>')
    return '<nav class="handbook-collections" aria-label="Handbook collections">' + ''.join(links) + '</nav>'


CTA_HTML = """<div class="article-cta">
  <p class="article-cta__text">Continue with more handbook chapters and related engineering patterns.</p>
  <a href="/handbook/" class="btn btn--primary">Read the Handbook</a>
</div>"""

# Condensed from each chapter's `description` in handbook.json: what the
# reader can do after finishing the chapter. Keyed by slug so the index
# presents chapters as a decision path with explicit outcomes.
CHAPTER_OUTCOMES = {
    "agentic-landscape": "you can map autonomy levels and pick a pattern.",
    "react-pattern": "you can apply the Thought / Action / Observation loop.",
    "plan-and-execute": "you can separate planning from execution and add a re-planner.",
    "reflection": "you can run a Generator-Critic loop with a structured rubric.",
    "multi-agent-collaboration": "you can judge when multi-agent collaboration is worth the cost.",
    "tool-use-skill-registry": "you can design governed tools and a skill registry.",
    "memory-context-management": "you can design memory with budgets, governed writes, and lifecycle evaluation.",
    "human-in-the-loop": "you can set risk-based autonomy with enforceable approval gates.",
    "observability-evaluation": "you can wire traces, evals, and regression gates for agents.",
    "safety-guardrails": "you can constrain agent authority with enforceable policy and effect-level tests.",
    "real-time-audio-agents": "you can keep spoken interaction aligned with durable work and verified playback.",
}


def load_json():
    with open(JSON_PATH, "r", encoding="utf-8") as f:
        return json.load(f)["handbook"]


def md_to_html(text: str) -> tuple[str, str]:
    """Convert markdown to HTML and return (html, toc_html)."""
    md = markdown.Markdown(
        extensions=[
            "tables",
            "fenced_code",
            "md_in_html",
            # The page template renders the Markdown H1 as the hero. Excluding
            # H1 here prevents the sidebar from linking to the removed element.
            TocExtension(title="", toc_depth="2-6"),
        ]
    )
    html = md.convert(text)
    return html, md.toc


def extract_first_paragraph(html: str) -> str:
    """Return the first <p> content for meta description fallback."""
    m = re.search(r"<p>(.*?)</p>", html, re.DOTALL)
    if not m:
        return ""
    text = re.sub(r"<[^>]+>", "", m.group(1))
    return text.strip()


def strip_html_tags(html: str) -> str:
    return re.sub(r"<[^>]+>", "", html)


def wrap_diagrams(html: str) -> str:
    """
    Wrap handbook diagram images + figure captions in a dark panel.
    Looks for <p><img src="/images/handbook/..." ... /></p>
    followed by <p><em>Figure ...</em></p>.
    """
    # Match diagram image + caption whether they are in the same <p> or separate.
    pattern = re.compile(
        r'<p>\s*<img alt="([^"]*)" src="(/images/handbook/[^"]+)"\s*/?>\s*'
        r'(?:</p>\s*<p>\s*)?'
        r'<em>(Figure \d+:.*?)</em>\s*</p>',
        re.DOTALL,
    )

    def repl(m):
        alt, src, caption = m.groups()
        return (
            f'<figure class="diagram-panel">'
            f'<img src="{src}" alt="{alt}" loading="lazy" />'
            f'<figcaption>{caption}</figcaption>'
            f'</figure>'
        )

    return pattern.sub(repl, html)


def build_schema(chapter: dict, full_html: str) -> str:
    """Generate JSON-LD TechArticle + LearningResource schema."""
    url = f"{BASE_URL}{COLLECTION['path']}chapter-{chapter['id']:02d}-{chapter['slug']}.html"
    image = f"{BASE_URL}{chapter['ogImage']}"
    desc = chapter.get("description") or extract_first_paragraph(full_html)
    if len(desc) > 160:
        desc = desc[:157] + "..."

    schema = {
        "@context": "https://schema.org",
        "@type": ["TechArticle", "LearningResource"],
        "headline": f"{chapter['title']} — {chapter['subtitle']}",
        "description": desc,
        "author": {
            "@type": "Person",
            "name": "Ghassan Alhamoud",
            "url": BASE_URL + "/",
        },
        "isPartOf": {
            "@type": "Course",
            "name": COLLECTION["title"],
            "url": BASE_URL + COLLECTION["path"],
        },
        "datePublished": chapter.get("publishedAt") or datetime.now().strftime("%Y-%m-%d"),
        "dateModified": chapter.get("lastModified") or chapter.get("publishedAt") or datetime.now().strftime("%Y-%m-%d"),
        "image": image,
        "learningResourceType": "Chapter",
        "position": chapter["id"],
        "mainEntityOfPage": url,
    }
    return json.dumps(schema, indent=2)


def build_breadcrumbs(chapter: dict) -> str:
    url = f"{COLLECTION['path']}chapter-{chapter['id']:02d}-{chapter['slug']}.html"
    schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL + "/"},
            {"@type": "ListItem", "position": 2, "name": COLLECTION["shortTitle"], "item": BASE_URL + COLLECTION["path"]},
            {"@type": "ListItem", "position": 3, "name": chapter["title"], "item": BASE_URL + url},
        ],
    }
    return json.dumps(schema, indent=2)


def build_faq_schema(body_html: str) -> Optional[str]:
    """Generate FAQPage schema from the FAQ section if present."""
    faq_start = body_html.find('<h2 id="frequently-asked-questions">')
    if faq_start == -1:
        return None

    next_h2 = body_html.find("<h2", faq_start + 1)
    faq_section = body_html[faq_start:next_h2] if next_h2 != -1 else body_html[faq_start:]

    # Remove the heading itself
    faq_section = re.sub(r"<h2[^>]*>.*?</h2>", "", faq_section, count=1, flags=re.DOTALL)
    # Remove CTA div if it was captured
    faq_section = re.sub(r'<div class="article-cta">.*?</div>', "", faq_section, flags=re.DOTALL)

    questions = []
    for p in re.findall(r"<p>(.*?)</p>", faq_section, re.DOTALL):
        p = p.strip()
        if not p.startswith("<strong>Q:"):
            continue
        # Split at the closing strong tag
        m = re.match(r"<strong>Q:\s*(.*?)</strong>\s*(.*)", p, re.DOTALL)
        if not m:
            continue
        q_text = strip_html_tags(m.group(1)).strip()
        a_text = strip_html_tags(m.group(2)).strip()
        if q_text and a_text:
            questions.append({
                "@type": "Question",
                "name": q_text,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": a_text,
                },
            })

    if not questions:
        return None

    schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": questions,
    }
    return json.dumps(schema, indent=2)


def find_prev_next(chapters: list, current: dict) -> Tuple[Optional[dict], Optional[dict]]:
    published = [c for c in chapters if c["status"] == "published"]
    published.sort(key=lambda c: c["id"])
    idx = next((i for i, c in enumerate(published) if c["id"] == current["id"]), -1)
    prev_ch = published[idx - 1] if idx > 0 else None
    next_ch = published[idx + 1] if 0 <= idx < len(published) - 1 else None
    return prev_ch, next_ch


def chapter_nav_html(prev_ch: Optional[dict], next_ch: Optional[dict]) -> str:
    parts = ['<nav class="chapter-nav" aria-label="Chapter navigation">']

    if prev_ch:
        url = f"{COLLECTION['path']}chapter-{prev_ch['id']:02d}-{prev_ch['slug']}.html"
        parts.append(
            f'<a href="{url}" class="chapter-nav__link chapter-nav__link--prev">'
            f'<div class="chapter-nav__label">← Previous Chapter</div>'
            f'<div class="chapter-nav__title">{prev_ch["title"]}</div></a>'
        )
    else:
        parts.append(
            '<div class="chapter-nav__link chapter-nav__link--prev chapter-nav__link--disabled">'
            '<div class="chapter-nav__label">← Previous Chapter</div>'
            '<div class="chapter-nav__title">—</div></div>'
        )

    if next_ch:
        url = f"{COLLECTION['path']}chapter-{next_ch['id']:02d}-{next_ch['slug']}.html"
        parts.append(
            f'<a href="{url}" class="chapter-nav__link chapter-nav__link--next">'
            f'<div class="chapter-nav__label">Next Chapter →</div>'
            f'<div class="chapter-nav__title">{next_ch["title"]}</div></a>'
        )
    else:
        parts.append(
            '<div class="chapter-nav__link chapter-nav__link--next chapter-nav__link--disabled">'
            '<div class="chapter-nav__label">Next Chapter →</div>'
            '<div class="chapter-nav__title">Coming Soon</div></div>'
        )

    parts.append("</nav>")
    return "\n".join(parts)


def render_toc(toc_html: str) -> str:
    """Render the table of contents for the sidebar."""
    if not toc_html.strip():
        return ""
    # The toc extension wraps in <div class="toc"><ul>...</ul></div>
    # We want to use our own class names.
    toc = toc_html.replace('<div class="toc">', '').replace('</div>', '')
    toc = toc.replace("<ul>", '<ul class="handbook-toc__list">', 1)
    toc = toc.replace('href="#', 'class="handbook-toc__link" href="#')
    return (
        '<div class="handbook-toc">'
        '<h3 class="handbook-toc__title">On this page</h3>'
        f'{toc}'
        '</div>'
    )


def render_mobile_toc(body_html: str) -> str:
    """Render the 'On this page' disclosure shown below 900px (see handbook.css).

    Flat list of the chapter's h2 anchors; the sticky sidebar TOC is hidden on
    small screens, so this keeps wayfinding available without JavaScript.
    """
    items = []
    for anchor, raw_title in re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body_html):
        title = re.sub(r"<[^>]+>", "", raw_title).strip()
        items.append(
            f'<li><a class="on-this-page__link" href="#{anchor}">{title}</a></li>'
        )
    if not items:
        return ""
    return (
        '<details class="on-this-page">'
        '<summary>On this page</summary>'
        f'<ul class="on-this-page__list">{"".join(items)}</ul>'
        '</details>'
    )


def render_prerequisites(chapter: dict, all_chapters: dict) -> str:
    """Render prerequisites box."""
    prereqs = chapter.get("prerequisites", [])
    if not prereqs:
        return (
            '<div class="prerequisites-box">'
            '<h3 class="prerequisites-box__title">Prerequisites</h3>'
            f'<p class="prerequisites-box__text">{chapter.get("prerequisiteText", "None. This is a foundational chapter.")}</p>'
            '</div>'
        )

    by_slug = {c["slug"]: c for c in all_chapters}
    items = []
    for slug in prereqs:
        ref = by_slug.get(slug)
        if not ref:
            continue
        url = f"{COLLECTION['path']}chapter-{ref['id']:02d}-{ref['slug']}.html"
        items.append(f'<li><a href="{url}">{ref["title"]}</a></li>')

    return (
        '<div class="prerequisites-box">'
        '<h3 class="prerequisites-box__title">Prerequisites</h3>'
        f'<ul>{"".join(items)}</ul>'
        '</div>'
    )


MOTION_VERSION = "20261003"


def motion_assets(body_html: str) -> tuple[str, str]:
    """Head and body tags for chapters with illustrative scenes.

    Loaded only on pages that contain a scene (docs/animation/00-quality-bar.md,
    G5): motion.css in the head, then core.js before each scene file.
    """
    names = [
        match.group(1)
        for figure in re.findall(r'<figure\b[^>]*>', body_html)
        if re.search(r'\bclass="[^"]*\bscene\b[^"]*"', figure)
        for match in [re.search(r'\bdata-scene="([a-z-]+)"', figure)]
        if match
    ]
    if not names:
        if re.search(r'class="[^"]*\biot-diagram\b', body_html):
            return "", '\n  <script src="/assets/js/iot-handbook.js?v=20261019" defer></script>'
        return "", ""
    # A scene file may register several scenes; load each file once.
    registry = {
        name: f.name
        for f in sorted((ROOT / "assets/js/motion").glob("scene-*.js"))
        for name in re.findall(r"Motion\.register\('([a-z-]+)'", f.read_text(encoding="utf-8"))
    }
    missing = [n for n in names if n not in registry]
    if missing:
        raise ValueError(f"no motion scene registers: {', '.join(missing)}")
    files = list(dict.fromkeys(registry[n] for n in names))
    motion_version = "20261019" if any(name.startswith("iot-") for name in names) else MOTION_VERSION
    head = f'\n  <link rel="stylesheet" href="/assets/css/motion.css?v={motion_version}" />'
    scripts = [f'/assets/js/motion/core.js?v={motion_version}'] + [
        f"/assets/js/motion/{name}?v={motion_version}" for name in files
    ]
    if any(name.startswith("iot-") for name in names):
        scripts.append("/assets/js/iot-handbook.js?v=" + motion_version)
    body = "".join(f'\n  <script src="{src}" defer></script>' for src in scripts)
    return head, body


def render_chapter(chapter: dict, all_chapters: list) -> str:
    md_path = MD_DIR / chapter["file"]
    if not md_path.exists():
        raise FileNotFoundError(f"Markdown file not found: {md_path}")

    raw_md = md_path.read_text(encoding="utf-8")

    # Remove Meta section from rendered body; we keep it only in source.
    raw_md = re.split(r"\n## Meta\n", raw_md)[0]

    body_html, toc_html = md_to_html(raw_md)
    body_html = wrap_diagrams(body_html)
    motion_head, motion_body = motion_assets(body_html)
    if COLLECTION["path"] == "/iiot-handbook/":
        motion_head += '\n  <link rel="stylesheet" href="/assets/css/iiot-handbook.css" />'
    if re.search(r'data-ix(?:=|-anim)', body_html):
        motion_body += '\n  <script type="module" src="/assets/js/iiot-handbook.mjs"></script>'

    # Clean up title line so it doesn't render as H1 in body (we use hero)
    body_html = re.sub(r"<h1[^>]*>.*?</h1>", "", body_html, count=1, flags=re.DOTALL)

    prev_ch, next_ch = find_prev_next(all_chapters, chapter)
    nav_html = chapter_nav_html(prev_ch, next_ch)
    cta_html = CTA_HTML.replace("/handbook/", COLLECTION["path"])
    toc_sidebar = render_toc(toc_html)
    prereq_box = render_prerequisites(chapter, all_chapters)
    mobile_toc = render_mobile_toc(body_html)

    page_url = f"{COLLECTION['path']}chapter-{chapter['id']:02d}-{chapter['slug']}.html"
    canonical = BASE_URL + page_url
    og_image = BASE_URL + chapter["ogImage"]
    description = chapter.get("description") or extract_first_paragraph(body_html)
    if len(description) > 160:
        description = description[:157] + "..."

    title = f"Chapter {chapter['id']}: {chapter.get('shortTitle', chapter['title'])} — {COLLECTION['shortTitle']}"

    badge = f"{COLLECTION['code']}-{chapter['id']:03d}"
    difficulty = chapter.get("difficulty", "").capitalize()
    reading_time = chapter.get("readingTime", "")
    last_modified = chapter.get("lastModified") or chapter.get("publishedAt") or ""

    schema = build_schema(chapter, body_html)
    breadcrumbs = build_breadcrumbs(chapter)
    faq_schema = build_faq_schema(body_html)
    faq_script = (
        f'\n  <script type="application/ld+json">\n{faq_schema}\n  </script>'
        if faq_schema else ""
    )

    html = f"""<!DOCTYPE html>
<html lang="en" data-theme="nature">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>{title}</title>
  <meta name="description" content="{description}" />
  <meta name="author" content="Ghassan Alhamoud" />
  <link rel="canonical" href="{canonical}" />

  <meta property="og:type" content="article" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:title" content="Chapter {chapter['id']}: {chapter['title']} — {chapter['subtitle']}" />
  <meta property="og:description" content="{description}" />
  <meta property="og:image" content="{og_image}" />
  <meta property="article:published_time" content="{chapter.get('publishedAt', '')}" />
  <meta property="article:author" content="Ghassan Alhamoud" />

  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="{canonical}" />
  <meta property="twitter:title" content="Chapter {chapter['id']}: {chapter['title']} — {chapter['subtitle']}" />
  <meta property="twitter:description" content="{description}" />
  <meta property="twitter:image" content="{og_image}" />

  <script type="application/ld+json">
{schema}
  </script>
  <script type="application/ld+json">
{breadcrumbs}
  </script>{faq_script}

  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="alternate" type="application/rss+xml" title="Ghassan Alhamoud — AI Architecture &amp; Automation" href="/rss.xml" />
  <link rel="preload" href="/assets/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/css/main.css" />
  <link rel="stylesheet" href="/assets/css/handbook.css" />{motion_head}
  <link rel="stylesheet" href="/assets/css/consent.css" />
  <script src="/assets/js/consent.js" defer></script>
</head>
<body>
  <header class="header" id="header">
    <nav class="nav container">
      <a href="/" class="nav__logo" aria-label="Home">
        <svg class="nav__monogram" width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#e4006f" fill-opacity="0.15"/>
          <text x="18" y="24" text-anchor="middle" fill="#e4006f" font-family="Inter, sans-serif" font-weight="700" font-size="18">GA</text>
        </svg>
        <span class="nav__name">Ghassan Alhamoud</span>
      </a>

      <button class="nav__toggle" id="navToggle" aria-label="Toggle navigation menu" aria-expanded="false">
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>

      <ul class="nav__menu" id="navMenu" aria-label="Main navigation">
        <li><a href="/projects/" class="nav__link">Systems</a></li>
        <li><a href="/articles/" class="nav__link">Field Notes</a></li>
        <li><a href="/handbook/" class="nav__link nav__link--active">Handbook</a></li>
        <li><a href="/research/" class="nav__link">Research</a></li>
        <li><a href="/#about" class="nav__link">About</a></li>
      </ul>
    </nav>
  </header>

  <main class="article-single handbook-page">
    <div class="container article-layout">
      <article>
        {collection_links()}
        <header class="article-single__header handbook-hero">
          <span class="handbook-hero__badge">{badge}</span>
          <h1 class="handbook-hero__title">{chapter['title']}</h1>
          <p class="handbook-hero__subtitle">{chapter['subtitle']}</p>
          <div class="handbook-hero__meta">
            <span>Chapter {chapter['id']}</span>
            {f'<span class="handbook-hero__dot">•</span><span>{reading_time}</span>' if reading_time else ''}
            {f'<span class="handbook-hero__dot">•</span><span>{difficulty}</span>' if difficulty else ''}
            {f'<span class="handbook-hero__dot">•</span><span>Updated {last_modified}</span>' if last_modified else ''}
          </div>
        </header>

        {prereq_box}

        {mobile_toc}

        <div class="article-single__body handbook-body">
{body_html}
        </div>

        {nav_html}

        {cta_html}
      </article>

      <aside class="article-sidebar handbook-sidebar">
        {toc_sidebar}
      </aside>
    </div>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <a href="/" class="footer__brand-link" aria-label="Home">
          <svg class="footer__monogram" width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="#e4006f" fill-opacity="0.15"/>
            <text x="18" y="24" text-anchor="middle" fill="#e4006f" font-family="Inter, sans-serif" font-weight="700" font-size="18">GA</text>
          </svg>
        </a>
        <p class="footer__tagline">Senior Software Engineer — AI Agent Enabler, Software Architecture</p>
        <div class="footer__socials">
          <a href="https://github.com/gh-assan" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://linkedin.com/in/ghassanalhamoud" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>
      </div>
      <nav class="footer__nav" aria-label="Footer navigation">
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Explore</span>
          <a href="/projects/" class="footer__nav-link">Systems</a>
          <a href="/articles/" class="footer__nav-link">Field Notes</a>
          <a href="/handbook/" class="footer__nav-link">Handbook</a>
          <a href="/research/" class="footer__nav-link">Research</a>
          <a href="/#about" class="footer__nav-link">About</a>
        </div>
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Connect</span>
          <a href="mailto:galhamoud@gmx.de" class="footer__nav-link">Email</a>
          <a href="https://github.com/gh-assan" target="_blank" rel="noopener noreferrer" class="footer__nav-link">GitHub</a>
          <a href="https://linkedin.com/in/ghassanalhamoud" target="_blank" rel="noopener noreferrer" class="footer__nav-link">LinkedIn</a>
        </div>
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Legal</span>
          <a href="/impressum.html" class="footer__nav-link">Impressum</a>
          <a href="/privacy.html" class="footer__nav-link">Privacy</a>
          <button type="button" class="footer__nav-link" data-consent-settings hidden>Privacy settings</button>
        </div>
      </nav>
    </div>
    <div class="footer__bottom">
      <div class="container">
        <span class="footer__copy">&copy; 2026 Ghassan Alhamoud — All rights reserved</span>
      </div>
    </div>
  </footer>

  <script>
    (function() {{
      document.documentElement.classList.add('js');
      var saved = localStorage.getItem("theme");
      if (saved) {{
        document.documentElement.setAttribute("data-theme", saved);
      }}
    }})();
  </script>
  <script src="/assets/js/nav.js" defer></script>{motion_body}
</body>
</html>"""

    return html


def render_index(handbook: dict, chapters: list) -> str:
    published = [c for c in chapters if c["status"] == "published"]
    published.sort(key=lambda c: c["id"])
    title = f"{handbook['title']} — {COLLECTION['indexTagline']}"
    canonical = BASE_URL + COLLECTION["path"]
    og_image = BASE_URL + "/images/og-default.webp"
    description = COLLECTION["description"]

    schema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": handbook["title"],
        "description": description,
        "url": canonical,
        "author": {
            "@type": "Person",
            "name": "Ghassan Alhamoud",
            "url": BASE_URL + "/",
        },
        "courseCode": COLLECTION["code"],
        "educationalLevel": handbook.get("educationalLevel", "Advanced"),
        "hasCourseInstance": [
            {
                "@type": "CourseInstance",
                "courseMode": "online",
                "courseWorkload": handbook.get("courseWorkload", "PT8M"),
                "instructor": {"@type": "Person", "name": "Ghassan Alhamoud"},
            }
        ],
    }

    item_list = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": idx + 1,
                "name": c["title"],
                "url": BASE_URL + f"{COLLECTION['path']}chapter-{c['id']:02d}-{c['slug']}.html",
            }
            for idx, c in enumerate(published)
        ],
    }

    breadcrumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL + "/"},
            {"@type": "ListItem", "position": 2, "name": "Handbook", "item": canonical},
        ],
    }

    chapter_cards = []
    for c in published:
        url = f"{COLLECTION['path']}chapter-{c['id']:02d}-{c['slug']}.html"
        outcome = c.get("outcome") or CHAPTER_OUTCOMES.get(c["slug"])
        outcome_html = (
            f'<p class="chapter-card__outcome">Outcome: {outcome}</p>'
            if outcome else ""
        )
        editorial_status = c.get("editorialStatus", "")
        status_html = f'<span class="handbook-index__card-status">{editorial_status}</span>' if editorial_status else ""
        chapter_cards.append(
            f'<a href="{url}" class="handbook-index__card">'
            f'<span class="handbook-index__card-number">{COLLECTION["code"]}-{c["id"]:03d}</span>'
            f'<h3 class="handbook-index__card-title">{c["title"]}</h3>'
            f'<p class="handbook-index__card-desc">{c["description"]}</p>'
            f'{outcome_html}'
            f'{status_html}'
            f'<span class="handbook-index__card-meta">{c.get("readingTime", "")} • {c.get("difficulty", "").capitalize()}</span>'
            f'</a>'
        )

    first = published[0] if published else None
    first_url = (
        f"{COLLECTION['path']}chapter-{first['id']:02d}-{first['slug']}.html"
        if first else COLLECTION["path"]
    )
    start_here = ""
    if first:
        start_here = (
            '<div class="article-cta handbook-index__start-here">'
            '<p class="article-cta__text">'
            f'<strong>Start here.</strong> The handbook is a single reading path, '
            f'not a reference pile: begin with Chapter {first["id"]}, '
            f'&ldquo;{first["title"]},&rdquo; and each chapter builds the '
            f'vocabulary and decisions the next one assumes.'
            '</p>'
            f'<a href="{first_url}" class="btn btn--primary">'
            f'Begin Chapter {first["id"]}</a>'
            '</div>'
        )
    if any(
        right["id"] - left["id"] > 1
        for left, right in zip(published, published[1:])
    ):
        start_here += (
            '<p class="handbook-index__intro">Series numbers are retained. '
            'Gaps indicate chapters not yet published in this edition; '
            'each chapter lists its available prerequisites.</p>'
        )

    html = f"""<!DOCTYPE html>
<html lang="en" data-theme="nature">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>{title}</title>
  <meta name="description" content="{description}" />
  <meta name="author" content="Ghassan Alhamoud" />
  <link rel="canonical" href="{canonical}" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{description}" />
  <meta property="og:image" content="{og_image}" />

  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="{canonical}" />
  <meta property="twitter:title" content="{title}" />
  <meta property="twitter:description" content="{description}" />
  <meta property="twitter:image" content="{og_image}" />

  <script type="application/ld+json">
{json.dumps(schema, indent=2)}
  </script>
  <script type="application/ld+json">
{json.dumps(item_list, indent=2)}
  </script>
  <script type="application/ld+json">
{json.dumps(breadcrumbs, indent=2)}
  </script>

  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="alternate" type="application/rss+xml" title="Ghassan Alhamoud — AI Architecture &amp; Automation" href="/rss.xml" />
  <link rel="preload" href="/assets/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/css/main.css" />
  <link rel="stylesheet" href="/assets/css/handbook.css" />
  <link rel="stylesheet" href="/assets/css/consent.css" />
  <script src="/assets/js/consent.js" defer></script>
</head>
<body>
  <header class="header" id="header">
    <nav class="nav container">
      <a href="/" class="nav__logo" aria-label="Home">
        <svg class="nav__monogram" width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#e4006f" fill-opacity="0.15"/>
          <text x="18" y="24" text-anchor="middle" fill="#e4006f" font-family="Inter, sans-serif" font-weight="700" font-size="18">GA</text>
        </svg>
        <span class="nav__name">Ghassan Alhamoud</span>
      </a>

      <button class="nav__toggle" id="navToggle" aria-label="Toggle navigation menu" aria-expanded="false">
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>

      <ul class="nav__menu" id="navMenu" aria-label="Main navigation">
        <li><a href="/projects/" class="nav__link">Systems</a></li>
        <li><a href="/articles/" class="nav__link">Field Notes</a></li>
        <li><a href="/handbook/" class="nav__link nav__link--active">Handbook</a></li>
        <li><a href="/research/" class="nav__link">Research</a></li>
        <li><a href="/#about" class="nav__link">About</a></li>
      </ul>
    </nav>
  </header>

  <main class="handbook-index">
    <div class="container">
      {collection_links()}
      <div class="handbook-index__hero">
        <span class="handbook-hero__badge">{COLLECTION["code"]}</span>
        <h1 class="section__title">{handbook['title']}</h1>
        <p class="section__subtitle">{handbook['subtitle']}</p>
        <p class="handbook-index__intro">
          {COLLECTION["intro"]}
        </p>
      </div>

      {start_here}

      <div class="handbook-index__grid">
{chr(10).join(chapter_cards)}
      </div>

      <div class="article-cta handbook-index__cta">
        <p class="article-cta__text">The chapters are sequential — start at the beginning and the patterns compound.</p>
        <a href="{first_url}" class="btn btn--primary">Start with Chapter {first['id'] if first else 0}</a>
      </div>
    </div>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <a href="/" class="footer__brand-link" aria-label="Home">
          <svg class="footer__monogram" width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="#e4006f" fill-opacity="0.15"/>
            <text x="18" y="24" text-anchor="middle" fill="#e4006f" font-family="Inter, sans-serif" font-weight="700" font-size="18">GA</text>
          </svg>
        </a>
        <p class="footer__tagline">Senior Software Engineer — AI Agent Enabler, Software Architecture</p>
        <div class="footer__socials">
          <a href="https://github.com/gh-assan" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://linkedin.com/in/ghassanalhamoud" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>
      </div>
      <nav class="footer__nav" aria-label="Footer navigation">
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Explore</span>
          <a href="/projects/" class="footer__nav-link">Systems</a>
          <a href="/articles/" class="footer__nav-link">Field Notes</a>
          <a href="/handbook/" class="footer__nav-link">Handbook</a>
          <a href="/research/" class="footer__nav-link">Research</a>
          <a href="/#about" class="footer__nav-link">About</a>
        </div>
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Connect</span>
          <a href="mailto:galhamoud@gmx.de" class="footer__nav-link">Email</a>
          <a href="https://github.com/gh-assan" target="_blank" rel="noopener noreferrer" class="footer__nav-link">GitHub</a>
          <a href="https://linkedin.com/in/ghassanalhamoud" target="_blank" rel="noopener noreferrer" class="footer__nav-link">LinkedIn</a>
        </div>
        <div class="footer__nav-col">
          <span class="footer__nav-heading">Legal</span>
          <a href="/impressum.html" class="footer__nav-link">Impressum</a>
          <a href="/privacy.html" class="footer__nav-link">Privacy</a>
          <button type="button" class="footer__nav-link" data-consent-settings hidden>Privacy settings</button>
        </div>
      </nav>
    </div>
    <div class="footer__bottom">
      <div class="container">
        <span class="footer__copy">&copy; 2026 Ghassan Alhamoud — All rights reserved</span>
      </div>
    </div>
  </footer>

  <script>
    (function() {{
      document.documentElement.classList.add('js');
      var saved = localStorage.getItem("theme");
      if (saved) {{
        document.documentElement.setAttribute("data-theme", saved);
      }}
    }})();
  </script>
  <script src="/assets/js/nav.js" defer></script>
</body>
</html>"""
    return html


def main():
    parser = argparse.ArgumentParser(description="Build a handbook collection.")
    parser.add_argument("--collection", choices=COLLECTION_NAMES, default="handbook")
    configure_collection(parser.parse_args().collection)
    data = load_json()
    chapters = data["chapters"]

    os.makedirs(OUT_DIR, exist_ok=True)

    published = [c for c in chapters if c["status"] == "published"]
    published.sort(key=lambda c: c["id"])

    print(f"Building {len(published)} handbook chapters...")
    for chapter in published:
        html = render_chapter(chapter, chapters)
        out_path = OUT_DIR / f"chapter-{chapter['id']:02d}-{chapter['slug']}.html"
        out_path.write_text(html, encoding="utf-8")
        print(f"  ✓ {out_path.name}")

    index_html = render_index(data, chapters)
    index_path = OUT_DIR / "index.html"
    index_path.write_text(index_html, encoding="utf-8")
    print(f"  ✓ {index_path.name}")

    print("Done.")


if __name__ == "__main__":
    main()
