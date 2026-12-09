# IN-01 — candidate assembly (owner authorized; no merge or deploy)
Date: 2026-12-09.
Base: f60f8620315e308ac513ea9d6d797532ab50854f
UI source: 49b6487dc05d20e05569be5fbe1289adc99a66ea (reviewed UI site blobs unchanged since bb5ef29; latest change handoff only)
Content source: bfa9ce11cd0680afae700037172770f8ad841801 (RV-02-06 independently verified: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7543647410)
Owner authorization: IN-01 only. Single-parent candidate commit based on atlas-professional; no merge into any existing branch.
- Imported disjoint source changes: 67 UI blobs and 39 content blobs. No deleted base files and no overlaps.
- Unified header, navigation, contact action, closed disclosure, ordered breadcrumb, compact hero and three-column footer on all 30 detail pages. Existing article markup preserved byte-for-byte; current language switches to equivalent routes; Services section-active, not aria-current=page on parent.
- Linked all ten catalogue titles per language to relative slug/ (canonical /{lang}/services/{slug}/). Existing 30 catalogue anchor IDs retained. Removed buyer-facing merge note in EN/RU/ZH.
- EN/ZH home Decision No. 299 issuer corrected to Customs Union Commission; RU unchanged.
- scripts/check.py: expected 95/31/31/31, explicit matching heading and catalogue anchor/direct route checks added; original guards retained.
- All existing protected blobs checked against base: deploy/private/config.example.php, deploy/private/inbox.php, deploy/schema.sql, docs/RELEASE-GATE.md, site/.htaccess, site/api/enquiry.php, site/robots.txt. No changes. No form activation, no noindex removal, no database changes, no deploy. Remaining CT03-21/23/24/25 and evidence gates not authorized for content edits in this pass.
- Static staged tree inventory: 95 HTML, 31 per language + root and 404; 30 detail pages, 30 catalogue links, 30 anchors. Per-language construction assertions checked intact article markup and preview metadata.
- Python checker execution not run: local container cannot resolve github.com; repository accessed via connector. Actual integrated source-link and structure verification to be recorded in candidate QA evidence separately; no browser, keyboard, viewport, zoom, runtime PHP/DB, legal or native-language approval claimed. No public release.
