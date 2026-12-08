# MedReg Atlas — remediation preview

Independent medical device regulatory and quality consulting. Russia/EAEU first; EU MDR/IVDR and QMS support.

## Run locally

Python 3 (standard library only). No npm install, no third-party JS, no tracking, no external fonts.

```sh
python3 scripts/check.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
````
Open http://127.0.0.1:8000/ in a browser. Stop with Ctrl+C. On Windows use `py -3` if needed.

## Architecture decision

The original incomplete TanStack Start + Tailwind source is preserved in main at 07fb21d42d47ebeb2fbcaf9d147311eced525ff5. This branch intentionally replaces it with a dependency-free static preview to remove missing runtime dependencies and simplify data-flow review. Only the site/ directory is intended to be served. The 404 document assumes deployment at domain root; server configuration must route 404s to it.

## Publication blocked

Private review only. No hosting or domain settings changed. No public deployment, no web form, no tracking. The displayed preview email is not an approved public collection channel. robots.txt and noindex are not access control: restrict preview access at the server. Complete docs/RELEASE-GATE.md before public launch. No claims of approval, confirmed local data hosting, client endorsements or corporate registration.
