#!/usr/bin/env python3
"""Generate the English static pages from the Swedish source pages.

Shared HTML, links, images, dates and form configuration come from the Swedish
pages; the English text dictionary must cover every visible text and label.
Run with --check to detect untranslated or out-of-date content.
"""
from pathlib import Path
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlsplit, urlunsplit
import argparse
import json
import re
import sys
sys.dont_write_bytecode = True
from seo_metadata import BASE, SEO_BLOCK, bakery_schema, metadata, crawl_files

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "dist" if (ROOT / "dist" / "index.html").is_file() else ROOT
ROUTES = {
    "index.html": "index.html",
    "sortiment.html": "assortment.html",
    "forbestallning.html": "preorder.html",
    "tack.html": "thank-you.html",
    "integritetspolicy.html": "privacy.html",
}
TRANSLATIONS = json.loads((ROOT / "translations/en.json").read_text(encoding="utf-8"))
SWITCH = re.compile(r"[ \t]*<!-- languages:start -->[\s\S]*?<!-- languages:end -->\n?")
ALTERNATES = re.compile(r"[ \t]*<!-- hreflang:start -->[\s\S]*?<!-- hreflang:end -->\n?")
missing = {}

# These formats are data, not prose: dates and times can change without
# duplicating them in the English source. Named months/weekdays are translated.
months = dict(zip("januari februari mars april maj juni juli augusti september oktober november december".split(),
                  "January February March April May June July August September October November December".split()))
days = dict(zip("måndag tisdag onsdag torsdag fredag lördag söndag".split(),
                "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split()))
abbr = dict(zip("JAN FEB MAR APR MAJ JUN JUL AUG SEP OKT NOV DEC".split(),
                "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split()))

def translate(value, page):
    s = value.strip()
    if not s:
        return value
    if s in TRANSLATIONS:
        result = TRANSLATIONS[s]
    elif re.fullmatch(r"[\d\s.,:–+\-/]+", s):
        result = s
    elif s in abbr:
        result = abbr[s]
    elif re.fullmatch(r"(?:(?:%s) )?\d{1,2}(?:[–-]\d{1,2})? (?:%s)" %
                      ("|".join(days), "|".join(months)), s, re.I):
        result = " ".join(days.get(word.lower(), months.get(word.lower(), word)) for word in s.split())
    else:
        missing.setdefault(page, set()).add(s)
        result = s
    return value[:len(value)-len(value.lstrip())] + result + value[len(value.rstrip()):]

def route(value, tag, attr):
    parts = urlsplit(value)
    if parts.scheme or parts.netloc:
        return value
    path = parts.path
    if not path:
        return value
    key = path.lstrip("/")
    if key in ROUTES:
        mapped = ROUTES[key]
        if attr == "action":
            mapped = "/en/" + mapped
    elif key == "en" or key.startswith("en/"):
        return value
    else:
        mapped = "../" + key
    return urlunsplit(("", "", mapped, parts.query, parts.fragment))

class EnglishParser(HTMLParser):
    def __init__(self, page):
        super().__init__(convert_charrefs=True)
        self.page = page
        self.raw = False
        self.out = []

    def start(self, tag, attrs, close=False):
        if tag in ("script", "style"):
            self.raw = True
        d = dict(attrs)
        result = []
        shared_order = tag == "form" and d.get("id") == "order-form"
        for attr, value in attrs:
            if shared_order and attr in ("data-netlify", "data-netlify-honeypot"):
                continue
            if value is None:
                result.append(attr)
                continue
            if tag == "html" and attr == "lang":
                value = "en"
            elif attr in ("aria-label", "alt", "placeholder", "title") or (tag == "meta" and attr == "content" and d.get("name") == "description"):
                value = translate(value, self.page)
            elif attr in ("href", "src", "action"):
                value = route(value, tag, attr)
            result.append(f'{attr}="{escape(value, quote=True)}"')
        self.out.append("<" + tag + (" " + " ".join(result) if result else "") + (" />" if close else ">"))

        if shared_order:
            form_name = escape(d["name"], quote=True)
            self.out.append(f'\n        <input type="hidden" name="form-name" value="{form_name}">')

    def handle_starttag(self, tag, attrs):
        self.start(tag, attrs)

    def handle_startendtag(self, tag, attrs):
        self.start(tag, attrs, True)

    def handle_endtag(self, tag):
        self.out.append("</" + tag + ">")
        if tag in ("script", "style"):
            self.raw = False

    def handle_data(self, data):
        self.out.append(data if self.raw else escape(translate(data, self.page), quote=False))

    def handle_decl(self, decl):
        self.out.append("<!" + decl + ">")

    def handle_comment(self, data):
        self.out.append("<!--" + data + "-->")

def without_language(html):
    return SEO_BLOCK.sub("", ALTERNATES.sub("", SWITCH.sub("", html)))

def version_links(page):
    sv = BASE + "/" + ("" if page == "index.html" else page)
    en = BASE + "/en/" + ("" if page == "index.html" else ROUTES[page])
    return f'''  <!-- hreflang:start -->
  <link rel="alternate" hreflang="sv" href="{sv}">
  <link rel="alternate" hreflang="en" href="{en}">
  <link rel="alternate" hreflang="x-default" href="{sv}">
  <!-- hreflang:end -->
'''

def switch_markup(page, en=False):
    if en:
        return f'''      <!-- languages:start -->
      <span class="language-switch" role="group" aria-label="Language">
        <a href="../{"" if page == "index.html" else page}" lang="sv" hreflang="sv" aria-label="Svenska">SV</a><span aria-hidden="true">/</span><span class="language-active" lang="en" aria-current="true">EN</span>
      </span>
      <!-- languages:end -->
'''
    return f'''      <!-- languages:start -->
      <span class="language-switch" role="group" aria-label="Språk">
        <span class="language-active" lang="sv" aria-current="true">SV</span><span aria-hidden="true">/</span><a href="en/{"" if page == "index.html" else ROUTES[page]}" lang="en" hreflang="en" aria-label="English">EN</a>
      </span>
      <!-- languages:end -->
'''

def with_language(html, page, en=False):
    # This insertion changes only the shared header and metadata.
    topline = re.compile(r'(<div class="topline">[\s\S]*?)(    </div>)')
    html, count = topline.subn(lambda m: m.group(1)+switch_markup(page,en)+m.group(2),html,count=1)
    if count != 1:
        raise ValueError(f"{page}: Missing topline")
    return html.replace("</head>", version_links(page)+"</head>", 1)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail if translations or generated pages are missing/stale")
    args = parser.parse_args()
    outputs = {}
    schema = bakery_schema(without_language((WEB / "index.html").read_text(encoding="utf-8")))
    for page, dest in ROUTES.items():
        sv = without_language((WEB / page).read_text(encoding="utf-8"))
        p = EnglishParser(page)
        p.feed(sv)
        p.close()
        outputs[WEB / page] = metadata(with_language(sv, page), page, ROUTES, schema=schema)
        outputs[WEB / "en" / dest] = metadata(with_language("".join(p.out), page, en=True), page, ROUTES, en=True, schema=schema)
    outputs.update(crawl_files(WEB, ROUTES))
    if missing:
        for page, strings in missing.items():
            for value in sorted(strings):
                print(f"{page}: MISSING {value!r}", file=sys.stderr)
        return 1
    if args.check:
        stale = [str(p.relative_to(WEB)) for p, content in outputs.items()
                 if not p.exists() or p.read_text(encoding="utf-8") != content]
        if stale:
            print("Generated pages are out of date: " + ", ".join(stale), file=sys.stderr)
            return 1
    else:
        (WEB / "en").mkdir(exist_ok=True)
        for path, content in outputs.items():
            path.write_text(content, encoding="utf-8")
    print(f"OK: {len(ROUTES)} Swedish and {len(ROUTES)} English pages")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
