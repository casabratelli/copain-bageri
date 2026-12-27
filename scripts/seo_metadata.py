"""Generate production SEO metadata from the existing Swedish site.

The private Sites preview remains access-controlled. Generated URLs always point
to the production domain, not the preview host. No visible content is changed.
"""
from datetime import date
from html import escape, unescape
import json
import re
from xml.etree import ElementTree as ET

BASE = "https://copainbageri.se"
DAYS_SV = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"]
DAYS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
MONTHS_SV = "januari februari mars april maj juni juli augusti september oktober november december".split()
SEO_BLOCK = re.compile(r"[ \t]*<!-- seo:start -->[\s\S]*?<!-- seo:end -->\n?")

def canonical(page, routes, en=False):
    return BASE + ("/en/" if en else "/") + ("" if page == "index.html" else (routes[page] if en else page).removesuffix(".html"))

def clean(value):
    return unescape(re.sub(r"<[^>]*>", "", value)).strip()

def hours(value):
    if value.casefold() == "stängt":
        return {"opens": "00:00", "closes": "00:00"}
    m = re.fullmatch(r"(\d{1,2})(?:[.:](\d{2}))?\s*[–-]\s*(\d{1,2})(?:[.:](\d{2}))?", value)
    if not m:
        raise ValueError(f"Unknown opening hours: {value!r}")
    a, b, c, d = m.groups()
    return {"opens": f"{int(a):02}:{int(b or 0):02}", "closes": f"{int(c):02}:{int(d or 0):02}"}

def rows(block):
    return [(clean(a), clean(b)) for a,b in re.findall(r"<dt>(.*?)</dt>\s*<dd>(.*?)</dd>", block, re.S)]

def ordinary_hours(html):
    m = re.search(r'<h4>Ordinarie öppettider</h4>\s*<dl class="hours">(.*?)</dl>', html, re.S)
    if not m:
        raise ValueError("Ordinarie öppettider saknas i den svenska startsidan")
    result = []
    for label, value in rows(m.group(1)):
        names = [s.strip().casefold() for s in re.split(r"\s*[–-]\s*",label)]
        first, last = DAYS_SV.index(names[0]), DAYS_SV.index(names[-1])
        indexes = [(first+i)%7 for i in range((last-first)%7 + 1)]
        result.append({"@type": "OpeningHoursSpecification", "dayOfWeek":[DAYS_EN[i] for i in indexes], **hours(value)})
    return result

def special_hours(html):
    m = re.search(r'<div class="holiday-hours" data-last-date="(\d{4}-\d{2}-\d{2})">.*?<dl class="hours">(.*?)</dl>', html, re.S)
    if not m:
        return []
    last = date.fromisoformat(m.group(1))
    result = []
    for label, value in rows(m.group(2)):
        # Visible labels such as 29–31 december or Fredag 15 januari – öppnar igen.
        span = re.search(rf"(\d{{1,2}})(?:[–-](\d{{1,2}}))?\s+({'|'.join(MONTHS_SV)})\b",label,re.I)
        if not span:
            raise ValueError(f"Unknown special-hours date: {label!r}. Update the parser with the new date format.")
        a, b, month = span.groups()
        month = MONTHS_SV.index(month.casefold())+1
        year = last.year - (month > last.month)
        start, end = date(year,month,int(a)), date(year,month,int(b or a))
        if end > last:
            raise ValueError(f"Special-hours date {end} exceeds the visible period {last}")
        result.append({"@type":"OpeningHoursSpecification","validFrom":str(start),"validThrough":str(end),**hours(value)})
    return result

def bakery_schema(sv):
    # Contact information comes directly from the visible homepage.
    address = re.search(r'<address>(.*?)<br>(.*?)<br>',sv,re.S)
    phone = re.search(r'href="tel:([^"]+)"',sv)
    email = re.search(r'href="mailto:([^"]+)"',sv)
    hero = re.search(r'<figure class="hero-photo">\s*<img src="([^"]+)"',sv)
    name = re.search(r'<p class="eyebrow">(Copain.*?) i Örgryte</p>',sv)
    if not all((address,phone,email,hero,name)):
        raise ValueError("Missing visible bakery contact/brand/image data")
    postal = re.fullmatch(r"(\d{3}\s?\d{2})\s+(.+)",clean(address.group(2)))
    if not postal:
        raise ValueError("Invalid visible postal address")
    return {
        "@context":"https://schema.org",
        "@type":["Bakery","CafeOrCoffeeShop"],
        "@id":BASE+"/#copain",
        "name":clean(name.group(1)),
        "url":BASE+"/",
        "image":[BASE+"/"+hero.group(1),BASE+"/bilder/brod-FXT41593.webp",BASE+"/bilder/cafe-FXT41575.webp"],
        "logo":BASE+"/copain_logo_transparent.webp",
        "telephone":phone.group(1),
        "email":email.group(1),
        "address":{"@type":"PostalAddress","streetAddress":clean(address.group(1)),"postalCode":postal.group(1),"addressLocality":postal.group(2),"addressCountry":"SE"},
        "sameAs":["https://www.instagram.com/copainbageri/"],
        "openingHoursSpecification":ordinary_hours(sv)+special_hours(sv),
    }

def metadata(html, page, routes, en=False, schema=None):
    """Add language-specific canonical and sharing metadata after translation."""
    url = canonical(page,routes,en)
    out = ["  <!-- seo:start -->", f'  <link rel="canonical" href="{url}">']
    # The confirmation page must stay out of public search results and out of social previews.
    if page != "tack.html":
        title = clean(re.search(r"<title>(.*?)</title>",html,re.S).group(1))
        desc = clean(re.search(r'<meta name="description" content="([^"]*)"',html).group(1))
        image = {"sortiment.html":"bilder/sortiment-FXT42342.webp","forbestallning.html":"bilder/brod-FXT41593.webp","semlor.html":"bilder/semla-illustration.jpg"}.get(page,"bilder/hero-FXT41401.webp")
        for prop,value in [
            ("og:type","website"),("og:site_name","Copain Ateljé & Bageri"),("og:locale","en_GB" if en else "sv_SE"),
            ("og:url",url),("og:title",title),("og:description",desc),("og:image",BASE+"/"+image),
        ]:
            out.append(f'  <meta property="{prop}" content="{escape(value,quote=True)}">')
        out.extend(['  <meta name="twitter:card" content="summary_large_image">'])
    if page == "index.html" and schema:
        out.append('  <script type="application/ld+json">')
        out.append(json.dumps(schema,ensure_ascii=False,indent=2).replace("</","<\\/"))
        out.append("  </script>")
    out.append("  <!-- seo:end -->")
    return html.replace("</head>","\n".join(out)+"\n</head>",1)

def crawl_files(web,routes):
    # Only canonical, indexable production URLs are listed; never list thank-you pages.
    ns="http://www.sitemaps.org/schemas/sitemap/0.9"
    ET.register_namespace("",ns)
    root=ET.Element(f"{{{ns}}}urlset")
    for page in routes:
        if page == "tack.html":
            continue
        for en in (False,True):
            node=ET.SubElement(root,f"{{{ns}}}url")
            ET.SubElement(node,f"{{{ns}}}loc").text=canonical(page,routes,en)
    ET.indent(root,space="  ")
    return {
        web/"sitemap.xml":'<?xml version="1.0" encoding="UTF-8"?>\n'+ET.tostring(root,encoding="unicode")+"\n",
        web/"robots.txt":"User-agent: *\nAllow: /\nSitemap: "+BASE+"/sitemap.xml\n",
    }
