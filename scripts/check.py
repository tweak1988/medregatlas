"""Static integrity checks for the private preview. No third-party dependencies."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parents[1]/"site"
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.ids=set(); self.errors=[]; self.h1=0; self.lang=None; self.noindex=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="html": self.lang=a.get("lang")
        if tag=="h1": self.h1+=1
        if tag in {"script","form","iframe"}: self.errors.append("forbidden tag "+tag)
        if tag=="meta" and a.get("name")=="robots" and "noindex" in a.get("content",""): self.noindex=True
        if "id" in a:
            if a["id"] in self.ids: self.errors.append("duplicate id "+a["id"])
            self.ids.add(a["id"])
        for attr in ("href","src"):
            if attr in a: self.refs.append(a[attr])
def target(page,ref):
    u=urlsplit(ref)
    if u.scheme or u.netloc: raise ValueError("external reference "+ref)
    path=unquote(u.path)
    dest=(ROOT/path.lstrip("/") if path.startswith("/") else page.parent/path) if path else page
    if dest.is_dir(): dest=dest/"index.html"
    dest=dest.resolve()
    if not dest.is_relative_to(ROOT): raise ValueError("path escape "+ref)
    if not dest.is_file(): raise ValueError("broken reference "+ref)
    if u.fragment and dest.suffix==".html":
        d=Parser(); d.feed(dest.read_text(encoding="utf-8"))
        if u.fragment not in d.ids: raise ValueError("broken anchor "+ref)
    return dest
errors=[]; count=0; links=0
for page in sorted(ROOT.rglob("*.html")):
    count+=1; q=Parser(); q.feed(page.read_text(encoding="utf-8"))
    rel=page.relative_to(ROOT)
    if q.lang not in {"en","ru"} or q.h1!=1 or not q.noindex: errors.append(f"{rel}: lang/h1/noindex")
    if rel.parts[0] in {"en","ru"} and q.lang!=rel.parts[0]: errors.append(f"{rel}: wrong language")
    errors.extend(f"{rel}: {e}" for e in q.errors)
    for ref in q.refs:
        links+=1
        try: target(page,ref)
        except ValueError as e: errors.append(f"{rel}: {e}")
if count!=22: errors.append(f"expected 22 HTML pages; got {count}")
for lang in ("en","ru"):
    if len(list((ROOT/lang).rglob("index.html")))!=10: errors.append(lang+": expected 10 pages")
if "Disallow: /" not in (ROOT/"robots.txt").read_text(): errors.append("missing preview robots block")
if errors: raise SystemExit("\n".join(errors))
print(f"PASS: {count} HTML pages, {links} references, no forbidden form/script/iframe tags, language and noindex checks")
