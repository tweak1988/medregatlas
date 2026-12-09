# CT-03 — original-page regulatory and claims screening
Date: 2026-12-09. Content branch base: 91c17aee83096ac3742bcdb7e3e456496bd307c6. UI source reviewed: 50cba6e6f21de371364e44a78448c985b6ab2cec (PR #6). Status: IN_PROGRESS / findings recorded. Not release approval.

## Scope and method
- Retrieved 63 changed language HTML source lines from the UI PR diff; verified unique language routes. Separately retrieved site/index.html and site/404.html at the pinned UI SHA. Total inventory 65 originals.
- Screened all 65 for literal patterns 1113н/1113n, 980н/980n, 1416, ISO 9001:2015; no hits. This is a targeted textual screening, not proof that all law is current. No automatic rewriting.
- Extracted main text, read Russian service catalogue, market/industry, expertise, case/FAQ, partnership, contact/privacy and ten insights; compared the regulatory reference paragraphs of all 30 language versions of insights. Checked selected EN/ZH paragraphs for consistency. Full independent native-language and clause-by-clause review remains outstanding.
- Rechecked selected official sources below. Earlier CT-03 registers R01–R40 contain other references and evidence limits. Official current legal consolidations and full licensed standards not universally available.
- Original pages are owned by Grok for this iteration; no edits to his branch or to original site HTML. Proposed content edits are for IN-01 or explicit agreed handoff.

## Additional evidence (checked 2026-12-09)
| ID | Source | URL | Evidence |
|---|---|---|---|
| R41 | ISO 13485:2016 catalogue | https://www.iso.org/standard/13485 | Official catalogue confirms current edition, reconfirmed 2025. Not full text. |
| R42 | ISO 14971:2019 catalogue | https://www.iso.org/standard/14971 | Official catalogue confirms current edition. Not full text. |
| R43 | ISO 9001:2026 release | https://committee.iso.org/news/2026/09/ISO9001-2026 | Official announcement confirms 2026-09-16 publication; no blanket claim on existing certificates. |
| R44 | MDR 2017/745 original act, Annex I, Annex II section 4, Annex VIII section 3.5 | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex%3A32017R0745 | Official indexed text supports GSPR evidence and higher-class rule. Current full consolidation not independently verified. |
| R45 | IVDR 2017/746, consolidated locator 2025-01-10 | https://eur-lex.europa.eu/eli/reg/2017/746 | Indexed official text supports Annex I–III, Annex XIII and applicable assessment; full consolidation not read. |
| R46 | Customs Union Commission Decision 299 of 2010-05-28 | https://docs.eaeunion.org/documents/211/8993/ | Correct issuer/date, official identity; product lists still require current consolidated review. |
| R47 | EEC Council Decision 74 of 2025-09-12 | https://docs.eaeunion.org/documents/447/10246/ | Official card confirms main effective date 2026-10-28, exception subparagraph d of para 4 effective 2027-01-01. |

## Article register: 10 topics × 3 languages
Paths: site/{ru,en,zh}/insights/{slug}/index.html. The references listed in each row are identical across all three language versions (literal comparison).
| Slug | Existing reference | Editorial screening outcome |
|---|---|---|
| classification | MDR Annex VIII 3.5 | Retain EU context. Higher-class rule supported by R44. Rule 11 applicability must be assessed for each software product. |
| clinical-evaluation | MDR Art 61, Annex XIV | Retain conditional evidence/equivalence language; full clinical clause review pending. |
| gspr | MDR and IVDR Annex I | Retain; add Annex II section 4 as more precise reference for documentation of evidence; see CT03-23. |
| intended-purpose | MDR and IVDR Art 2(12) | Retain intended-purpose reference; full definition and product qualification reviewed in concrete projects. |
| iso-13485 | ISO 13485:2016 clauses 4–8 | Edition confirmed R41; no certificate-as-proof claim found in RU article; full licensed clause review pending. |
| iso-14971 | ISO 14971:2019 clauses 4–10 | Edition confirmed R42; risk-control hierarchy and verification locators for licensed review. |
| ivdr | IVDR Art 56, Annex XIII | Retain performance evidence context and distinction from MDR; full clause review pending. |
| mdr | MDR Annexes I–III, Art 61 | Retain; Art 52 is a useful additional locator, not a missing mandatory statement. |
| post-market | MDR Arts 83–86, Annex III, Annex XIV B | Existing article is about MDR, not RF PRKM. No obsolete Russian order references; make EU scope obvious in title and teaser, see CT03-24. |
| sgr | TR CU 009/2011 Annex 12, Customs Union Commission Decision 299 Section II, applicable product-specific regs | Retain conditional category checks; add Article 6, 74 amendment and effective-date caveat; see CT03-25. |

## Findings and integration queue
| ID | Severity | Paths | Evidence / proposed action | State |
|---|---|---|---|---|
| CT03-05 (carried forward) | MAJOR factual attribution | site/en/index.html; site/zh/index.html | Standards strip misattributes 299 to EEC. Replace “EEC Decision No. 299” with “Customs Union Commission Decision No. 299”, and “欧亚经济委员会决定第299号” with “关税同盟委员会第299号决定”. RU correct. R46. | OPEN |
| CT03-21 | MINOR claims clarity | site/ru/services/index.html, card eu; align EN/ZH | RU result “Отчёт о соответствии” could read as formal conformity confirmation; EN “Compliance assessment”, ZH “合规评估” already less categorical. Proposed RU “Отчёт об оценке документации и выявленных пробелах, план их устранения и согласованные проекты технической документации.” EN “Documentation assessment and gap report, remediation plan and agreed technical documentation drafts.” ZH “文件评估及差距报告、整改计划和约定的技术文件草稿。” Retain advisory scope, no NB/certification claim. | OPEN |
| CT03-22 | MINOR commercial clarity | site/{ru,en,zh}/services/index.html | Public-facing implementation note mentions anchors, services/{slug}/ and branch merge. Remove only when direct routes implemented and validated at IN-01; no replacement necessary. Preserve all IDs. | DEFERRED IN-01 |
| CT03-23 | MINOR precision | site/{ru,en,zh}/insights/gspr/index.html | Regulatory reference currently only Annex I. Proposed add “Annex II, section 4” for both regulations; distinguish evidence traceability obligation from optional format of a matrix. Verify against consolidated text before publication. R44/R45. | OPEN |
| CT03-24 | MINOR jurisdiction clarity | site/{ru,en,zh}/insights/post-market/index.html; corresponding index teaser if needed | Article text and legal refs explicitly MDR; title generic. Proposed RU “Пострегистрационный надзор и клиническое наблюдение по MDR (ЕС)”; EN “EU MDR post-market surveillance and clinical follow-up”; ZH “欧盟 MDR 上市后监督与临床随访”. Do not introduce RF PRKM deadlines into this EU article. Preserve separate national PMS service route. | OPEN |
| CT03-25 | MINOR regulatory update | site/{ru,en,zh}/insights/sgr/index.html | Add Art 6 and reference to Council Decision 74 of 2025-09-12, applicable amended requirements and staged entry. Suggested reference: “TR CU 009/2011, Article 6 and Annex 12, as amended (including EEC Council Decision No. 74 of 12 September 2025); Customs Union Commission Decision No. 299, Section II; applicable product-specific regulations.” Do not claim all changes in force or alter category list without checking current consolidated lists. R47. | OPEN |
| CT03-26 | RELEASE GATE / owner verification | site/{ru,en,zh}/index.html; expertise/index.html; footer attribution | Practice leader name, medical education, experience since 2021 and project fields are owner-supplied public claims. Confirm evidence and consent before publication; do not invent evidence or modify profile based on AI inference. | OWNER_CONFIRMATION |
| CT03-27 | RELEASE GATE / legal and infrastructure | site/{ru,en,zh}/privacy/index.html and contact/index.html | Existing text explicitly preliminary, closed intake, planned corporate address, operator/server/DB/retention/legal basis not confirmed. Retain restrictions; final policy, separate consent, infrastructure, address operation, notification and lawful handling require owner/legal approval. No actual legal compliance or data localisation claim. | BLOCKED FOR PUBLIC RELEASE ONLY |

## Separate UI regression (not a regulatory finding)
RV-01 re-review on 50cba6e6f21de371364e44a78448c985b6ab2cec: 60 incorrect H3/H4 opening-closing pairs in the three catalogues (20 each); directly confirmed RU source. 01/02/04 source changes observed: no default-open disclosure, no parent article link falsely current, 60 breadcrumb lists with hidden separator/current item. Browser acceptance NOT RUN. RV-01-03 remains open, escalated MAJOR. English author request: https://github.com/tweak1988/medregatlas/pull/6#issuecomment-7543026761 .

## Remaining work / boundaries
30 new detail pages have prior CT-03 source review; 65 originals screened, not complete legal or translation verification. CT03-01–20 and new queue must be resolved or explicitly accepted/deferred by owner. Obtain operative consolidated acts, signed Russian monitoring orders and regulator recommendations, licensed ISO/IEC text where required, current product-specific lists, credential evidence and legal/privacy approval. Full checker, browser, native-speaker review and runtime NOT RUN in this audit. No merge/deploy. Do not equate 95-page screening with legal approval.
