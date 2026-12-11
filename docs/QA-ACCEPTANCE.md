# MRA-WEB-01 | Website verification and acceptance programme

Revision 01, 11 December 2026. Candidate review only. Not a signed acceptance protocol.

## 1. Scope and responsibilities

Verify the integrated RU/EN/ZH website, static catalogue, navigation, legal pages, PHP enquiry endpoint, MySQL records, private operator tools and approved hosting configuration. Baseline for the legal-module evidence: commit 6dc0a83efac243c4c83e6e4d530197bab789fb71; source blobs are recorded in QA-EVIDENCE.md. The complete candidate and actual deployment package shall be identified by their own immutable commit and manifest when tested.

Owner: approve content, data processing and release. Technical implementer: prepare isolated build, tests and fixes. Reviewer: verify evidence and outstanding discrepancies; obtain independent review where practicable. Hosting provider: confirm account-specific infrastructure and security facts. One person may perform multiple roles, but self-review must be identified.

Only synthetic test data; no real client or patient records. No public deployment, form activation, removal of noindex or mailbox changes are authorised. Host tests use a restricted, separate test environment and disposable DB; production credentials, approved actual legal texts and real data must not be used in synthetic fixtures. Stop testing if a live system is reached.

## 2. Status and evidence rules

PASS = observed result meets expectation; FAIL = observed deviation; BLOCKED = prerequisite missing; NOT RUN = no observed result; N/A = documented and approved rationale. Source inspection is not execution. Test protocol fields: test ID, exact commit and package hash, environment, UTC time, executor, observed result, status, evidence reference, discrepancy ID, retest result and reviewer. Store actual screenshots, logs and records in private controlled storage; redact secrets and personal data. Do not upload evidence containing private information to GitHub.

## 3. Test matrix

| ID | Verification | Acceptance criterion | Required evidence |
|---|---|---|---|
| S01 | Run python3 scripts/check.py against candidate checkout | 101 static pages; 33 index pages per language; local references, anchors, h1, noindex and draft markers pass | complete stdout, exit code, commit |
| S02 | Compare catalogue and service pages | ten catalogue anchors and ten detail pages in each language, correct card links | route inventory |
| S03 | All language switches, legal/contact links and navigation | equivalent destinations, no broken or wrong-language routes | crawl report, manual sampling |
| S04 | Preview restrictions | robots disallow all; noindex headers/meta; restricted host authentication independent of robots | response headers, access test |
| S05 | Page metadata and content | correct language, titles, headings, no unsupported credentials or claims; references reviewed | editorial approval RU/EN/ZH |
| B01 | Desktop/mobile at 320, 375, 768, 1024, 1440 CSS pixels | no horizontal clipping or hidden essential actions; More panel stays in viewport | screenshots at each width |
| B02 | Zoom 200%, keyboard, focus and skip links | all controls reachable; visible focus; no keyboard traps | recorded manual walkthrough |
| B03 | Screen-reader and contrast review | meaningful landmarks, accessible names, correct language, labels and contrast | audit report; manual check |
| B04 | Network requests in browser | only approved same-origin requests; no unexpected trackers, fonts or third-party forms | redacted network capture |
| B05 | Missing route and assets | HTTP 404 for missing pages; existing resources return correct content types | response log |
| P01 | PHP lint of all PHP files | php -l successful for enquiry, legal helper, inbox, both example configs and test script | lint log |
| P02 | Run php scripts/test-legal-documents.php | all L01–L13 pass | output and hashes (QA-EVIDENCE.md) |
| P03 | Missing private config; disabled flags | GET and POST in all languages return 503; no session cookie, row or receipt | HTTP/DB test log |
| P04 | HTTP, private directory exposure and direct helper access | HTTP intake fails closed; private paths not served; helper returns 404; PHP source not served | restricted host test |
| P05 | Draft metadata, missing hashes and changed document in any language | intake closed with 503 before session or DB write | synthetic mutation tests |
| P06 | Approved synthetic fixture on isolated HTTPS host | correct paragraphs and versions; separate links; unchecked consent; warning and labels | screenshots and manifest |
| P07 | Invalid CSRF, absent consent, wrong language, stale form, replay and honeypot | rejection, no enquiry row; no receipt | request/DB comparisons |
| P08 | Invalid email, empty/overlong fields, invalid UTF-8, oversized POST | reject invalid input; no raw exception or sensitive data in response | boundary tests |
| P09 | Valid RU/EN/ZH submission | 201, one unique record per valid request, UTC values and recomputable fingerprint, exact text | synthetic DB extract |
| P10 | Rate limit | sixth otherwise valid submission in same IP/hour receives 429, no additional enquiry | controlled sequence and counters |
| P11 | Database unavailable or transaction failure | no success receipt; no partial enquiry commit; retry response generic | fault-injection log |
| P12 | Session and transport | Secure, HttpOnly, SameSite=Strict, /api/ path; no session ID in URL; TLS valid | response headers and config evidence |
| D01–D13 | Retention and destruction acceptance | all scenarios in DATA-DESTRUCTION.md, including rollback, export, backup restoration and signed act | linked destruction test protocol |
| H01 | Hosting location and access | written confirmation of web, DB, sessions, logs, backups, admin/support and processors; no unapproved flows | account-specific provider evidence |
| H02 | Private config, roles and grants | private directory outside root; 0700/0600 where supported; minimal DB privileges; CLI evidence protected | redacted configuration, SHOW GRANTS |
| H03 | Deployment manifest and rollback | deploy only site/; no secrets/docs/deploy/scripts in docroot; backup and rollback rehearsed with synthetic data | manifest, restore test |
| H04 | Logs, backup, evidence and incident handling | no request-body logging; approved retention, restoration prevention, evidence disposal and response arrangements | private procedure and test evidence |
| H05 | Domain and contact mailbox | control verified; actual contact works; forwarding, storage and data geography checked | provider confirmation and test email |
| R01 | Legal release and operations | approved policy/consents and website terms in all languages, six exact policy/consent hashes, retention and signed decision; no unresolved blocking issues | private approval bundle |
| R02 | Final launch changes | independent explicit owner approvals for public access, indexing and intake; verify actual settings afterwards | signed release decision, post-release check |

## 4. Decision rule

No go while a blocking test is FAIL, BLOCKED or NOT RUN, or evidence is missing. Editorial acceptance, technical acceptance, public preview approval, indexing and intake activation are separate decisions. A passing module test cannot establish legal compliance or authorise live collection. See QA-EVIDENCE.md, OPEN-ITEMS.md and RELEASE-RECORD.md. Repeat affected tests after every relevant change. The full final checklist in RELEASE-GATE.md remains mandatory.
