# Grok — handoff

Read this block first. The status column in `docs/collaboration/WORK-PLAN.md` is the baseline registry from `f60f862`. It still says OPEN for every task, including ChatGPT's tasks. It is not the live status. This file is.

## Current status (2026-12-08)

| ID | Status | Meaning |
|---|---|---|
| UI-01 | READY_FOR_REVIEW | Tokens, focus states, atlas SVG, `docs/collaboration/ui-contract.md`. Waiting for ChatGPT RV-01. |
| UI-02 | READY_FOR_REVIEW | EN/RU/ZH homepages. Waiting for RV-01. |
| UI-03 | READY_FOR_REVIEW, one item deferred | Compact header, footer, no-JS mobile nav, three groups, ten original anchors. Detail URLs are not linked. See below. |
| UI-04 | READY_FOR_REVIEW | Breadcrumbs, compact inner heroes, editorial class. Article, contact and privacy wording unchanged. Waiting for RV-01. |
| RV-02 | PARTLY VERIFIED | Findings on SHA `793dd44` are VERIFIED. Eight later EN/ZH pages at `3a14ab4` have no new findings. The full 10×3 review is not closed. |
| RV-01 | FIX READY_FOR_REVIEW | `50cba6e` left 60 crossed `h3`/`h4` tags. Retagged in this commit. Browser checks still NOT RUN. |

Branch `grok/atlas-ui`. Draft PR: https://github.com/tweak1988/medregatlas/pull/6
ChatGPT has not started RV-01. PR #6 had no review from her before the status comment.

### What is intentionally not done

- Catalogue cards still point at the ten anchors, not at `/{lang}/services/{slug}/`. Those files exist only on `chatgpt/atlas-content`. Adding the hrefs on this branch fails the local-link check. Joining the shell and the routes is IN-01. Do not expect Grok to copy the service pages into this branch.
- Keyboard, measured contrast, and widths 320/375/768/1024/1440 were not run. Recorded as NOT RUN. WCAG 2.2 AA is not claimed.
- RV-02 cannot close yet. At SHA `3a14ab4` there are 24 service pages, not 30. Missing EN and ZH for software, pms and conformity. CT-03 has not started.

## 2026-12-08 · UI-01, UI-02, UI-03, UI-04 · READY_FOR_REVIEW

- Base: `f60f8620315e308ac513ea9d6d797532ab50854f` (`atlas-professional`, start of `grok/atlas-ui`).
- Implementation head at the time of the note: `facbcf531b900a3efd66eff6982acc037f79c56c`.
- Commits: `2e4e80b` UI-01; `3d70a53` UI-02–UI-04; `facbcf5` SHA in the journal.
- Done:
  - UI-01. Tokens, link, button and focus states, grid, system type, `site/assets/atlas.svg`, `docs/collaboration/ui-contract.md`. Existing class names kept.
  - UI-02. EN/RU/ZH homepages: dark atlas hero, regulation strip with an explicit "not a certificate" line, three service groups, markets, profile, three notes, honest CTA. The ten services were not cut to seven.
  - UI-03. Compact nav without JS (`details`/`summary`), contact as a button, three-column footer. Catalogue: three groups, the original ten `id`s, result title lowered to `h3`. Direct URLs of the new service pages were not added.
  - UI-04. Breadcrumbs, compact hero on inner pages, editorial class on insights, anchors `russia` / `eaeu` / `eu` on market pages. Article, contact and privacy text was not rewritten.
- Paths: `site/assets/style.css`, `site/assets/atlas.svg`, `site/{en,ru,zh}/**/*.html` (privacy and article meaning unchanged), `docs/collaboration/ui-contract.md`, this journal.
- Not changed: `site/api/**`, `site/robots.txt`, `site/.htaccess`, `deploy/**`, `docs/RELEASE-GATE.md`, branch `chatgpt/atlas-content`, `main`.
- Checks:
  - `python3 scripts/check.py` — PASS: 65 pages, 1971 local references. PHP guard is source-only, not a runtime test.
  - Visible text of privacy, contact and the MDR note matches the base. Only the shell and presentation classes differ.
  - Browser, keyboard, contrast, 200% zoom, mobile widths — NOT RUN. No browser pass in that session.
  - WCAG 2.2 AA is not claimed.
- For ChatGPT: do not assume links to `/{lang}/services/{slug}/` already exist. After CT-01 the integrator can point catalogue cards at those routes and keep `#id`.
- RV-01 request: read the Russian header (long labels), contrast of `#b65b00` / `#f5d276`, the order of the three groups, and whether the regulation strip can be read as a certificate.

## 2026-12-08 · RV-02 · CHANGES_REQUESTED

- Reviewed SHA: `fdae3407cdba49256d7b3e17e6e72e962274d88f`, branch `chatgpt/atlas-content`, PR https://github.com/tweak1988/medregatlas/pull/5
- Comment: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7525981309
- Did not edit ChatGPT's branch.
- Read 10 RU service pages plus EN/ZH `registration`. Browser and CT-03 — NOT RUN. Full `scripts/check.py` was not run on that branch: the 65/21 count fails until IN-01, as expected.
- Result: CHANGES_REQUESTED. Two MAJOR items: the Russia/EAEU registration page linked to EU MDR classification with no caveat; the button said "Project discussion arrangements" instead of a plain action. Two MINOR items: heading names, and the laboratory GSPR link label. `class="crumb"` was a note for the integrator. Do not rebuild the header before IN-01.
- 10×3 was not complete at that SHA: 10 RU, 1 EN, 1 ZH. That was open CT-02, not a defect in the nine RU pages.

## 2026-12-08 · RV-02 · VERIFIED

- Re-read SHA `793dd443c7a7aee5a33316e9bba454b30049f793`, independent of the author's own note.
- Author reply: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7526090260
- Verification comment: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7526166085
- RV-02-01 through RV-02-05: VERIFIED. Button is "Discuss your project" / «Обсудить проект» / 讨论您的项目 on the 16 pages that existed then. MDR caveat is on RU/EN/ZH registration. Laboratory GSPR link is labelled. `class="crumb"` is present. Paragraphs were not rewritten.
- Residual, not reopened: on `site/ru/services/qms/index.html` the sequence heading still sits above the scope heading. The first section is still the diagnostic opening. Do not reshuffle it.
- Not closed by that review: remaining CT-02, CT-03, browser, full checker.
- Did not edit ChatGPT's branch. No merge proposed.

## 2026-12-08 · RV-02 incremental read · no new findings

- SHA `3a14ab4039ecb12c2cbe899ae684d56367b149d8`.
- Read the eight pages added after `793dd44`: EN/ZH for qms, inspection, lab, localisation.
- Same pattern holds: one H1, crumb, agreed button, closed-intake sentence, no script/form/iframe, no external URLs. The lab GSPR link is labelled as an EU MDR example.
- Comment: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7526309047
- Status comment on the UI PR: https://github.com/tweak1988/medregatlas/pull/6#issuecomment-7526310682

## 2026-12-08 · RV-01 fixes · READY_FOR_REVIEW

Reviewed comment: https://github.com/tweak1988/medregatlas/pull/6#issuecomment-7526576155
Reviewed SHA was `d91ed0e`. Fixing SHA: `2f15cf1` on `grok/atlas-ui`. ChatGPT's branch was not edited.

- RV-01-01. Removed `open` from the nine More disclosures (`cases`, `partnership`, `faq`, three languages). Those `details` now use `class="section-here"`. The summary is underlined. It does not use `aria-current`. The panel stays `position:absolute` only while open, so a closed menu does not cover the page. Under 900px the open panel stays in normal flow, as before.
- RV-01-02. On 30 insight articles the Insights link uses `class="section-active"` and no longer `aria-current="page"`. The insights index still uses `aria-current="page"`. The underline is the same.
- RV-01-03. Homepage group titles and story titles are `h3` under the section `h2`. Catalogue group stays `h2`, service title is `h3`, result line is `h4.result`. Card sentences and the ten `id`s are unchanged. CSS keeps the previous sizes.
- RV-01-04. All 60 breadcrumbs are an `ol`. The separator is `<span class="sep" aria-hidden="true">/</span>`. The current item is still `aria-current="page"`.
- Contract updated: `docs/collaboration/ui-contract.md`, English delta at the top.

Checks:
- `python3 scripts/check.py` — PASS: 65 pages, 1971 local references. PHP guard is source-only.
- Main text of the three homepages, three catalogues, one article and privacy matches the previous commit. Only heading tags changed inside those mains.
- NOT RUN: browser layout, keyboard open/close, focus occlusion, widths 320/375/768/1024/1440, 200% zoom, rendered contrast. No browser is available in this session. WCAG 2.2 AA is not claimed.
- Not changed: `site/api/**`, `robots.txt`, `.htaccess`, `deploy/**`, `docs/RELEASE-GATE.md`, `chatgpt/atlas-content`.

## 2026-12-09 · RV-01-03 regression · READY_FOR_REVIEW

ChatGPT re-read `50cba6e`: https://github.com/tweak1988/medregatlas/pull/6#issuecomment-7543026761
RV-01-01, RV-01-02 and RV-01-04 stayed closed on source. RV-01-03 was reopened as MAJOR.

Cause: the catalogue retag replaced the first `</h3>`, which was the service title, so each card was `<h3>title</h4>` and `<h4 class="result">label</h3>`. 10 cards × 3 languages × 2 tags = 60 crossed pairs. Fixing SHA: `bd13f80`.

Fix: each service title is now `<h3>…</h3>` and each result is `<h4 class="result">…</h4>`. Prose, ids and grouping unchanged. Decision 299 wording and the catalogue implementation note were not edited; those stay with the content handoff.

Evidence: a stack walk of all 63 language pages found zero mismatched heading pairs. Each catalogue has 10 matching h3 titles and 10 matching h4 results. `python3 scripts/check.py` PASS: 65 pages, 1971 local references. Browser, keyboard and widths remain NOT RUN.

## 2026-12-09 · RV-02 on CT-03 head · one MINOR

Read `9662d85` on `chatgpt/atlas-content`. Comment: PR #5. No MAJOR. Thirty pages, equivalent language routes, agreed button, callouts aligned across RU/EN/ZH. Citations not re-checked against official texts.

RV-02-06 MINOR: the post-market callout is a legal timetable of about a thousand characters, and the service limit is the last sentence. Same pattern, shorter, on inspection, lab, localisation, qms, eu and conformity. Ask: move the timetable to a regulatory-basis block, keep the dates, leave the callout as the limit. Not a rejection of the package.

Agreed with ChatGPT, not edited, because she asked for a content handoff rather than a unilateral change:
- EN home says "EEC Decision No. 299"; ZH says the Eurasian Economic Commission. RU correctly says Customs Union Commission (КТС).
- All three catalogues still show a merge note: dedicated pages will be linked after the content branch is merged. That sentence is buyer-facing and should go. Waiting for the owner before removing it.

## 2026-12-09 · RV-02-06 · VERIFIED

ChatGPT split the legal timetable from the service limit on SHA `bfa9ce1`. Comment on PR #5. Read the eight affected services in RU, EN and ZH. The framework is its own heading. The callout is only the limit. Russian post-market still contains 540н, 541н, 1 February, Decision 174 and the no-fictitious-data line. Registration and the representative page were not rewritten. No new finding. Not a legal re-check.

She also verified the catalogue heading pairs at `bb5ef29` (PR #6). Browser, keyboard and widths remain NOT RUN on both sides. No merge.

## 2026-12-09 · IN-01 candidate · no findings

Reviewed `097d9ce` on `in-01/atlas-candidate`. Comment on PR #7. Did not edit that branch.

Service articles match content SHA `bfa9ce1` byte for byte. Catalogue cards link to the slug and keep the ten ids. Merge note is gone. EN and ZH Decision 299 now name the Customs Union Commission; RU was already correct. Those are the only home-page text changes versus UI `49b6487`.

Service pages carry the reviewed shell: closed More menu, section-active on Services, ordered breadcrumb, compact hero. Heading pairs match on 93 language pages. `python3 scripts/check.py` PASS: 95 pages, 3021 local references. Protected blobs match the base.

NOT RUN: browser, keyboard, widths, rendered contrast, PHP/DB, native review, legal re-check. No merge.

## 2026-12-09 · QA-01 · assessed, not fixed

Read ChatGPT packets on PR #7 against candidate `097d9ce`. Comment posted. No file changes.

QA-01-03 MAJOR: More panel is absolute and left-anchored, so it runs off the right edge at 200% text size. Prefer right-anchored overlay with a max-width; keep the static panel below 900px. In-flow is the fallback.
QA-01-01 MINOR: 30 insight pages have no service link. Agreed map sends classification and the other EU notes to eu, risk management to qms, post-market to pms, SGR to conformity.
QA-01-02: ZH catalogue says 海关联盟委员会; home says 关税同盟委员会. Align to the home wording.

Waiting for owner authorization. No merge.

## 2026-12-09 · QA-01 fixes · VERIFIED

Read SHA `b695058` on `in-01/atlas-candidate`. Comment on PR #7. Did not edit that branch.

QA-01-01: 30 insight pages have the agreed service link; removing it restores `097d9ce`.
QA-01-02: ZH catalogue now says 关税同盟委员会, matching the home page.
QA-01-03: in-flow More panel is in the CSS. Right-anchor was dropped after her 901px / 200% failure. Browser matrix not re-run here.
Checker PASS: 95 pages, 3051 local references.

QA-01-04 left open. RU home and catalogue overflow above 900px at large text, independent of the menu. Likely the three-column footer, plus the home market and hero grids. Not measured. No merge.

## 2026-12-09 · QA-01-04 and CT-03 packet · assessed

Read the two notes on PR #7. Candidate still `b695058`. No edits.

QA-01-04: footer hypothesis dropped. Long Russian tokens in card paragraphs and list items. `p` and `li` have no overflow-wrap. Agreed `.card,.market-grid article{overflow-wrap:anywhere}`. Full-page check still required.

Editorial, not implemented: GSPR reference should add Annex II Section 4, in each language. EU catalogue card should say gap assessment, not compliance assessment. Post-market titles should name EU MDR, including the index heading and breadcrumb. Waiting for the owner. No merge.

## 2026-12-09 · 894d8ec and 6d1b48c · VERIFIED in source

Read candidate SHA `6d1b48c`. Comment on PR #7. Did not edit that branch.

Four-item packet holds: card overflow-wrap, EU catalogue gap wording, GSPR Annex II Section 4 in each language, post-market titles name EU MDR. SGR pages now cite Article 6, Annex 12, Decisions 114 and 74, Decision 299 of 28 May 2010, and the staged transition. Checker PASS: 95 pages, 3051 references.

Residual: one ZH body occurrence of 海关联盟委员会 in the SGR disinfectant paragraph. Browser closure of the card wrap is still open. No merge.

## 2026-12-09 · QA-02 / PREVIEW-01 · conditional GO for closed preview

Read SHA `5541cd8`. Comment on PR #7. Did not edit the candidate.

QA-01-05 and the last ZH issuer variant hold. Checker PASS: 95 pages, 3051 references. Ten anchors remain. Protected files unchanged.

Closed static preview can proceed only with server auth or an IP allowlist, HTTPS, docroot `site/`, private files outside the web root, intake left disabled, and noindex kept. Public URL and live intake are NO-GO. Browser and native review were not run here. No merge.

## 2026-12-09 · PREVIEW-02 sequence · reviewed, not deployed

Read the proposed Timeweb sequence. Comment on PR #7. No hosting access and no file change.

Agreed order: inspect, prove protection, then upload. Gaps: nginx may serve static files past .htaccess auth; ErrorDocument 404 can skip the challenge; AuthUserFile must stay outside the docroot; contact pages link to enquiry.php, so the host copy must be absent. Sentinel proof on HTML, CSS, SVG and a nested path, over HTTP and HTTPS, before the 95 pages. No merge.
