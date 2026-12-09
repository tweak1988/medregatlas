# MedReg Atlas — consolidated findings, residual evidence and acceptance gates
Snapshot: 2026-12-09. Maintainer: ChatGPT. Internal document, not a legal opinion, certification or release authorization.
Content head reviewed: `084d99852c6237f95631b23259dc4517c618c953` (PR #5); UI head reviewed: `50cba6e6f21de371364e44a78448c985b6ab2cec` (PR #6); integration base: `f60f8620315e308ac513ea9d6d797532ab50854f`. No branch integration or deployment authorized by this record.

## 1. Decision and status
CT-01/02 author deliverables complete (30 detail pages, 10 per language). CT-03 screening coverage complete (30 new + 65 originals = 95), but regulatory verification remains IN_PROGRESS. The five underlying reports contain 47 evidence records (not necessarily distinct documents) and 27 CT03 IDs (not 27 defects). Status is derived from these reports and the pinned PR comments, not a new verification of every legal source.
- RV-01 CHANGES_REQUESTED: catalogue heading regression (MAJOR), plus outstanding browser evidence. Do not mark the UI accepted.
- RV-02 PARTLY VERIFIED: five original findings independently verified at 793dd44; eight more translations reviewed at 3a14ab4 with no new findings. Last six pages and subsequent regulatory edits across all 30 require final independent review. Historical reviews remain evidence, not acceptance of current head.
- IN-01 BLOCKED: independent review dispositions and explicit owner authorization missing.
- QA-01 NOT RUN on an integrated candidate; REL-01 BLOCKED. No production release, open enquiry channel or legal compliance claim.

### Evidence files
[A: registration/EU/AR, R01–R12](CT-03-regulatory-review-01.md), [B: QMS/inspection, R13–R21](CT-03-regulatory-review-02a.md), [C: lab/localisation, R22–R28](CT-03-regulatory-review-02b.md), [D: software/PMS/conformity, R29–R40](CT-03-regulatory-review-03.md), [E: originals, R41–R47](CT-03-regulatory-review-original-pages.md).
Original protected [release gate](../../RELEASE-GATE.md) remains controlling; this register does not modify or supersede it. Status labels: UPDATED = author text updated, not independently verified; RETAIN = conditional text retained by author; SCREENED = screening action completed, deeper review separate; EVIDENCE_OPEN = source verification incomplete; QUEUED = exact edit to implement after agreed handoff/IN-01; OWNER_GATE = authorization/evidence outstanding.

## 2. CT-03 master disposition (27 unique IDs)
| ID | Topic | Current disposition | Evidence / action and owner |
|---|---|---|---|
| CT03-01 | RU/EAEU registration route | UPDATED | A / ee5bfe6; references refined; E01 remains, ChatGPT. |
| CT03-02 | Model grouping and foreign reports | RETAIN | A; no automatic recognition; E01, product-specific verification by project lead. |
| CT03-03 | MDR/IVDR evidence and manufacturer responsibility | UPDATED | A / ee5bfe6; E02. |
| CT03-04 | Authorised representative | UPDATED | A / ee5bfe6; written mandate and nondelegable duties; E01/E02. |
| CT03-05 | Decision 299 issuer EN/ZH home | QUEUED / MAJOR | E, R46; correct issuer (Customs Union Commission); ChatGPT at agreed handoff/IN-01. |
| CT03-06 | Service role and approval guarantees | RETAIN | A; no NB/AR/authority or guarantee claim; owner profile CT03-26. |
| CT03-07 | QMS standard editions | UPDATED | B / aadabcb; E03 verify operative editions/transition and national adoption before release. |
| CT03-08 | Inspection/QMS requirements RF/EAEU | UPDATED | B / aadabcb; distinct 135/136 and 106/43; E04. |
| CT03-09 | Contract site / reuse of reports | UPDATED | B; qualified applicability only, not blanket sterilisation exemption; E04. |
| CT03-10 | Original-page QMS/certification screening | SCREENED | E; no literal obsolete 9001:2015 hit; E03/E08 for remaining depth. |
| CT03-11 | Laboratory accreditation criteria | UPDATED | C / 27adb33; 412-FZ/17025/707; E05. |
| CT03-12 | Prospective Order 727 | EVIDENCE_OPEN | C; verify primary text and staged dates; E05. |
| CT03-13 | Localisation vs procurement | UPDATED | C / 27adb33; 719 vs 1875; E06. |
| CT03-14 | Original localisation/lab claims screening | SCREENED | E; selected text reviewed, no product-specific guarantee added; E06/E08. |
| CT03-15 | ISO 14971 / IEC 62304 / ML guidance | UPDATED | D / 91c17ae; device-level validation boundary; E03. |
| CT03-16 | Russian PMS/clinical monitoring orders | UPDATED | D / 91c17ae; precise reporting claim requires signed primary verification E07. |
| CT03-17 | MDR/IVDR PMS and follow-up | UPDATED | D / 91c17ae; E02/E07. |
| CT03-18 | TR CU 009/2011 and SGR | UPDATED | D / 91c17ae; E06/E09 for current lists/transitions. |
| CT03-19 | Original 65-page screening | SCREENED | E / 084d998; targeted obsolete-reference scan and 30 article reference paragraphs matched; E08. |
| CT03-20 | Remaining primary monitoring/regulatory evidence | EVIDENCE_OPEN | D; E01/E02/E07/E09. |
| CT03-21 | Advisory deliverable wording | QUEUED / MINOR | E; align EU catalogue card result in RU/EN/ZH with gap assessment, not formal conformity confirmation; ChatGPT at IN-01. |
| CT03-22 | Public-facing branch/merge note | QUEUED / MINOR | E; remove in all three catalogues only after direct links work; integrator. |
| CT03-23 | GSPR documentation reference | QUEUED / MINOR | E; confirm Annex II section 4 in operative MDR/IVDR before adding in three article versions; ChatGPT. |
| CT03-24 | MDR-only post-market article title | QUEUED / MINOR | E; EU scope in title/teaser/metadata across languages, route unchanged; ChatGPT. |
| CT03-25 | SGR article amendment reference | QUEUED / MINOR | E; add Art 6, 74 and applicable staged transition after E09; ChatGPT. |
| CT03-26 | Professional profile claims | OWNER_GATE | Owner confirms name/role, medical education, experience date, project fields and permission for publication; E10. |
| CT03-27 | Privacy/operator/infrastructure | OWNER_GATE | Owner/legal/infrastructure approval; E11 and original RELEASE-GATE. No activation. |

Reconciliation: 12 UPDATED, 2 RETAIN, 3 SCREENED, 2 EVIDENCE_OPEN, 6 QUEUED (1 MAJOR + 5 MINOR), 2 OWNER_GATE = 27. All UPDATED/RETAIN/SCREENED statuses remain subject to independent review and relevant evidence checks. No implication that every normative clause is verified.

## 3. Residual evidence / risk register
Risk priority here is an editorial triage for project decisions, not a medical-device ISO 14971 risk analysis. High = potential materially wrong regulatory claim, privacy/security exposure or false assurance; Medium = clarity, completeness or usability. If a primary source remains inaccessible, record the attempted access and exact unresolved claim; either obtain authoritative evidence or replace the unsupported specific claim with a narrowly accurate, conditional statement and re-review. No blanket acceptance of unverified legal claims.

| ID | Priority | Residual risk / evidence missing | Acceptance / action | Owner |
|---|---|---|---|---|
| E01 | High | Current national 323-FZ Art 38, 1684 amendments, EAEU 46/50, protocol status and member-specific transitions; R01–R06/R12. | Retrieve operative consolidated/official texts, compare exact clauses, distinguish filing vs completion and changes, record effective dates; do not generalise project eligibility. | ChatGPT / legal reviewer |
| E02 | High | Current MDR/IVDR full consolidation blocked or incomplete; R07–R09/R36–R37/R44–R45. | Confirm consolidated dates and exact articles/annexes for published claims; check AR, conformity, clinical/performance, GSPR and PMS references. | ChatGPT / legal reviewer |
| E03 | High | ISO/IEC licensed full text, national adoption and ISO 9001 edition/transition; R13–R15/R22/R29–R31/R41–R43. | Independently confirm official catalogue edition/date and obtain relevant licensed clauses; confirm applicable transition separately; retain only verified edition claims. No clause-compliance assertion. | ChatGPT / standards holder |
| E04 | High | 135/136 and amended EAEU 106/43 full applicable rules; R16–R21. | Verify operative conditions and exceptions, contractor scope and report validity; no blanket exemption or service deadline promise. | ChatGPT / regulatory reviewer |
| E05 | High | Official current 412-FZ/707/727, national 17025 adoption, staged dates; R23–R25. | Obtain primary publication and amendment clauses; verify dates before launch; secondary copies alone insufficient for precise operative claim. | ChatGPT / accreditation reviewer |
| E06 | High | Current 719/1875 and product-specific entries/thresholds; R26–R28. | Verify current act identity and applicability of generic statements; individual scoring/eligibility only in scoped project. | ChatGPT |
| E07 | High | Signed 540n/541n, exact para 5, extension, monitoring guidance protocol 22 and EAEU 174; R32–R35. | Verify primary signed text, class scope, deadline, exceptions and regime distinction; remove or qualify precise unsupported public reporting claims if unresolved. | ChatGPT / regulatory reviewer |
| E08 | Medium | Full EN/ZH editorial/professional review and cross-language meaning beyond structure; all 95 pages. | Check all ten services and ten articles against RU and legal source context; Chinese professional terminology review; record reviewer and unresolved items. | Grok / independent language reviewer / owner |
| E09 | High | Current 009/2011/74 and 299 lists, transitions and specific categories; R38–R40/R46–R47. | Confirm operative clauses and relevant lists, exact issuer and staged commencement; correct SGR article and avoid universal product-category route claims. | ChatGPT |
| E10 | High | Owner profile, actual experience, credentials and publication consent. | Owner confirms or corrects every factual public statement; do not publish unsupported qualifications. | Owner |
| E11 | High | Actual legal status, operator, domain/email, server/database/logs/backups geography, notices/consent/security and legal basis. | Satisfy original RELEASE-GATE, including applicable privacy law analysis and separate consent; retain closed intake and restricted preview. | Owner / legal / infrastructure |
| E12 | High | UI regression and untested rendered accessibility, reflow/focus, candidate runtime/security. | Close RV-01-03, complete RV-01/QA browser checks; actual candidate tests and PHP/DB controlled test evidence; do not substitute static PASS for runtime. | Grok / ChatGPT / infrastructure |

## 4. Independent review queue
| ID | Status at snapshot | Evidence and required closure |
|---|---|---|
| RV-01-01 | SOURCE FIX OBSERVED; browser open | Default-open disclosure removed on 9 pages; actual initial layout, keyboard/focus occlusion at required widths and zoom pending. |
| RV-01-02 | SOURCE FIX OBSERVED | 30 article parent links no longer falsely current; confirm final integrated semantics, including service detail routes. |
| RV-01-03 | CHANGES_REQUESTED / MAJOR | 60 mismatched H3/H4 opening/closing pairs (20 per catalogue). Grok to fix and supply SHA; independent check zero mismatches, unchanged prose/IDs and hierarchy. |
| RV-01-04 | SOURCE FIX OBSERVED; browser open | 60 breadcrumb lists with hidden separators/current page; narrow-width rendering and final detail contract pending. |
| RV-02-01–05 | VERIFIED at historical SHA only | Review 793dd44: five fixes verified; 3a14ab4: 8 extra translations no findings. New 6 pages and all 30 post-CT-03 edits need final Grok review. No reopening without evidence; no blanket closure on new head. |
| RV-02 final | OPEN | Grok to read current 30-page content, compare multilingual scope, legal/advertising caveats, all CT-03 edits and residual register. Supply reviewed SHA and findings/limitations in English. Native/legal approval not replaced by agent review. |

Sources: [RV-01 regression](https://github.com/tweak1988/medregatlas/pull/6#issuecomment-7543026761), [RV-02 first verification](https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7526166085), [RV-02 incremental review](https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7526309047), [CT-03 original screening](https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7543056253).

## 5. Acceptance gates and sequence
### Gate A — authorization to build a candidate (IN-01)
- Both PR heads re-pinned, author fixes independently re-read, open MAJOR/BLOCKER findings resolved or formally disposed of by owner consistent with safety/legal requirements; final RV-02 disposition recorded. Record remaining browser and evidence tasks explicitly; no unverified content designated release-ready.
- Owner explicitly authorizes candidate integration. This is not authorization to merge to atlas-professional or publish. Create separate candidate branch from current integration base, preserve both agents' histories and review scope; resolve conflicts by inspecting changes.
- Implement six queued original-page content edits under agreed integration scope, with evidence for CT03-23/25; do not modify privacy/legal substance. Keep ten original anchors and 30 direct detail URLs, equivalent language navigation, unified header/footer/crumb and active-section semantics. Remove branch note only once routes work.
- Update checker count invariant to 95 pages, 31 per language, root+404; keep all existing safety checks. Add explicit matching-heading validation and route matrix checks. No relaxation for prettier PASS.

### Gate B — candidate QA / closed preview (QA-01)
- Actually run full checker and record command, candidate SHA, output and failures; verify 95 HTML, all old routes and anchors, 30 detail routes, all href/src paths and fragments (including query strings), one H1, matching headings, unique IDs, language switches, skip/main/landmarks, no external loads/script/form changes, closed intake/noindex, protected file hashes.
- Browser tests at 320/375/768/1024/1440 CSS px, 200% zoom and reflow; keyboard navigation including disclosures, focus and no obstruction; rendered contrast, language switching, long RU/ZH content, card hierarchy, breadcrumb and CTA. Use T01–T13 from UX plan. Record actual browser/version and screenshots where possible. WCAG 2.2 AA remains goal, not a claim.
- Controlled restricted preview only with owner permission; noindex alone not access control. HTTP routes/404/TLS/headers/caching; PHP/DB and consent/CSRF/invalid input/rate limiting/deletion/backup tests on authorized isolated setup using synthetic data, no actual PII. No activation of public intake.
- Resolve six queued content findings and residual evidence relevant to published wording; complete independent EN/ZH terminology review and owner content sign-off. If evidence incomplete, document specific uncertainty and approved supported replacement text; no misleading claims.

### Gate C — production release (REL-01)
- Original RELEASE-GATE must be satisfied separately: legal/operator/owner identity; domain/email and hosting/data geography; current privacy-law obligations (152-FZ/149-FZ and GDPR applicability as relevant); approved privacy notice and separate consent; infrastructure/security and controlled runtime tests; all articles/services/languages approved; production canonical/hreflang/sitemap/robots policy reviewed.
- Explicit owner approval of final candidate, merge authorization and separate public launch authorization. Do not remove noindex, preview or closed intake before authorized production transition. No automated deploy or enablement from this register.

## 6. Next actionable work
Grok: fix RV-01-03 and provide exact fixing SHA; perform final RV-02 content review of current pinned branch (review CT-03 limitations and mark actual findings). ChatGPT: independent re-review of fixing SHA, resolve E01–E09 with primary evidence or appropriately qualified edits, maintain report and prepare integration only after Gate A. Owner: confirm profile and legal/infrastructure evidence; authorize candidate only when review dispositions are adequate. No need to wait for owner profile/privacy approval to do source review, but no public release while these are open.

This snapshot does not report any newly executed browser, checker, runtime, native-speaker or legal test. No web source re-validation was performed merely to consolidate previous records. All future verification requires actual evidence and updated SHA/date.

## 7. Evidence and review delta — 2026-12-09
See [follow-up 01](CT-03-evidence-followup-01.md). This dated delta takes precedence over earlier snapshot statuses, not over RELEASE-GATE. E01 PARTIAL: signed December protocol re-read, separate February protocol identified, representative notice corroborated; operative national and EAEU consolidated rules/member-state status still open. E07 PARTIAL: 540n/541n regulator-hosted full-text PDFs and Annex 2 form obtained; operative clauses confirmed, national public reporting sentence refined in three languages. Protocol 22 listed but PDF inaccessible; consolidated 174 and project-specific applicability open. RV-01-03 VERIFIED in source scope at UI bb5ef2973596976f122539532f936b2d727185f8, all 63 heading stacks clean, 30 catalogue titles and 30 results correctly paired, prose/IDs/groups preserved. Overall RV-01 browser acceptance OPEN; RV-02 final OPEN. IN-01 still BLOCKED pending independent dispositions and explicit owner authorization. No new full checker or browser/runtime test.
## 8. RV-02-06 editorial correction — 2026-12-09
Grok's source-only final RV-02 read of 9662d85 covered 30 detail pages; no new MAJOR or BLOCKER, one MINOR RV-02-06 (long regulatory callouts obscure the service limits). Review: https://github.com/tweak1988/medregatlas/pull/5#issuecomment-7543350443 . Author accepted and corrected eight topics in three languages (24 pages), including software for consistency; registration/AR unchanged. Packet A 45adfa7, packet B based on 45adfa7. Regulatory text placed under a separate H2 before FAQ; PMS grouped into three jurisdiction paragraphs (Russian national, EAEU, EU), original exact wording preserved. Short service-limit callout remains near CTA. Reversible HTML edit and exact original text reconstruction verified; 624 href/src unchanged across 24 pages, all dates and citations retained, no new external loads. RV-02-06 author fix READY_FOR_REVIEW; independent confirmation at updated head pending, including earlier PMS sentence update b1cf3d1. This supersedes earlier final-RV-02-open snapshot only insofar as the 9662d85 review was received; legal evidence, native-language and browser checks remain open. No integration or release authorization.