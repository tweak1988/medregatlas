from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
ROOT=(Path(__file__).resolve().parents[1]/"site").resolve()
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.refs=[];self.ids=set();self.errors=[];self.h1=0;self.lang=None;self.noindex=False;self.headings=[];self.in_footer=False;self.footer_refs=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=="footer":self.in_footer=True
  if self.in_footer and tag=="a" and "href" in a:self.footer_refs.append(a["href"])
  if tag=="html":self.lang=a.get("lang")
  if tag=="h1":self.h1+=1
  if tag in {"h1","h2","h3","h4","h5","h6"}:self.headings.append(tag)
  if tag in {"script","iframe","form"}:self.errors.append("forbidden in static page: "+tag)
  if tag=="meta" and a.get("name")=="robots" and "noindex" in a.get("content",""):self.noindex=True
  if "id" in a:
   if a["id"] in self.ids:self.errors.append("duplicate id "+a["id"])
   self.ids.add(a["id"])
  self.refs.extend(a[k] for k in ("href","src") if k in a)
 def handle_endtag(self,tag):
  if tag=="footer":self.in_footer=False
  if tag in {"h1","h2","h3","h4","h5","h6"}:
   if not self.headings or self.headings.pop()!=tag:self.errors.append("mismatched heading "+tag)
def parse(path):
 p=Parser();p.feed(path.read_text(encoding="utf-8"))
 if p.headings:p.errors.append("unclosed heading")
 return p
pages={p:parse(p) for p in ROOT.rglob("*.html")}
errors=[];count=0
for page,p in pages.items():
 rel=page.relative_to(ROOT);expected={"en":"en","ru":"ru","zh":"zh-Hans"}.get(rel.parts[0])
 if p.h1!=1 or not p.noindex or p.lang not in {"en","ru","zh-Hans"} or expected and p.lang!=expected:errors.append(str(rel)+": metadata")
 errors.extend(str(rel)+": "+e for e in p.errors)
 if expected:
  prefix="../"*(len(rel.parts)-2)
  for section in ("privacy","consent","terms"):
   if p.footer_refs.count(prefix+section+"/")!=1:errors.append(str(rel)+": missing or duplicate legal footer link "+section)
 for ref in p.refs:
  count+=1;u=urlsplit(ref)
  if u.scheme or u.netloc:errors.append(str(rel)+": external "+ref);continue
  path=unquote(u.path);d=(ROOT/path.lstrip("/") if path.startswith("/") else page.parent/path) if path else page
  if d.is_dir():d=d/"index.html"
  d=d.resolve()
  if not d.is_relative_to(ROOT) or not d.is_file():errors.append(str(rel)+": missing "+ref);continue
  if u.fragment and d in pages and u.fragment not in pages[d].ids:errors.append(str(rel)+": missing anchor "+ref)
if len(pages)!=101:errors.append("expected 101 HTML pages")
for lang in ("en","ru","zh"):
 if len(list((ROOT/lang).rglob("index.html")))!=33:errors.append(lang+": expected 33 pages")
for lang in ("en","ru","zh"):
 for section,required in (("privacy","../consent/"),("consent","../privacy/"),("contact","../consent/"),("privacy","../terms/"),("contact","../terms/"),("terms","../privacy/")):
  page=ROOT/lang/section/"index.html"
  if page not in pages or required not in pages[page].refs:errors.append(lang+": missing "+section+" link "+required)
SLUGS={"registration","eu","ar","qms","inspection","lab","localisation","software","pms","conformity"}
for lang in ("en","ru","zh"):
 catalogue=ROOT/lang/"services"/"index.html"
 if catalogue not in pages:errors.append(lang+": catalogue missing");continue
 p=pages[catalogue]
 for slug in SLUGS:
  if slug not in p.ids:errors.append(lang+": missing catalogue anchor "+slug)
  if slug+"/" not in p.refs:errors.append(lang+": missing direct catalogue link "+slug)
  if ROOT/lang/"services"/slug/"index.html" not in pages:errors.append(lang+": missing service detail "+slug)
if "Disallow: /" not in (ROOT/"robots.txt").read_text():errors.append("preview robots missing")
php=(ROOT/"api/enquiry.php").read_text()
if any(x in php.lower() for x in ("formspree","mailto:","curl_","mail(")):errors.append("unexpected external delivery code")
if "release_approved" not in php or "enabled" not in php:errors.append("release gate missing")
for lang in ("en","ru","zh"):
 for section in ("privacy","consent","terms"):
  raw=(ROOT/lang/section/"index.html").read_text(encoding="utf-8")
  if raw.count('<meta name="mra-document-status" content="draft">')!=1 or raw.count('<meta name="mra-document-version" content="01">')!=1:errors.append(lang+": draft legal metadata "+section)
  if section=="consent" and raw.count('id="mra-consent-text"')!=1:errors.append(lang+": canonical consent block")
  if section=="terms":
   for other in ("en","ru","zh"):
    if other!=lang and f"../../{other}/terms/" not in pages[ROOT/lang/section/"index.html"].refs:errors.append(lang+": missing terms language switch "+other)
if "mraLoadLegalDocuments" not in php or "legal-documents.php" not in php:errors.append("legal document gate missing")
if errors:raise SystemExit("\n".join(errors))
print(f"PASS: {len(pages)} static pages, {count} local references; PHP source guard checks (not runtime tests)")
