# Release gate — integrated review edition

- [ ] Confirm legal status, owner details, operator and approved public contact; verify domain/email control. Confirm public owner location/address, copyright contact and terms of use in all three languages. Verify actual cookies and session retention against the policy; assess applicable cookie rules before public release.
- [ ] Confirm Timeweb hosting, database, session storage, logs, backups and admin access geography. Verify security and contracts, HTTPS and restricted preview. A domain or provider statement alone is insufficient.
- [ ] Verify processing under current 152-FZ arts. 9, 12, 18(5), 18.1, 19, 22 and 149-FZ art. 10(2) as applicable. Assess GDPR applicability. Confirm required notices, processing purposes, bases, data categories, rights, retention and deletion. Approve separate consent and actual privacy notice before intake. Reference: https://mintrud.gov.ru/docs/laws/130 ; https://www.consultant.ru/document/cons_doc_LAW_511584/ ; https://eur-lex.europa.eu/eli/reg/2016/679.
- [ ] Review all ten articles and three language editions, current normative sources, Chinese terminology, service claims and illustrative cases. Obtain owner approval.
- [ ] Test live controlled preview, PHP and DB paths, consent records, CSRF, invalid input, rate limit, deletion/backup controls and no third-party requests. Review least privilege and monitoring. No real PII during tests.
- [ ] Approve the 1–12 calendar-month enquiry retention rule, review last substantive contact and remaining lawful bases, and confirm the same retention setting in web and CLI configs.
- [ ] Complete destruction QA per docs/DATA-DESTRUCTION.md: transactional deletion plus event, restricted export, signed act, three-year evidence retention, backup and restoration controls. Verify separation of database roles, no private config or exports exposed and purge disabled until separately approved.
- [ ] Verify approved RU/EN/ZH consent and policy through the six-file manifest, separate approval flag, archival, unit and host tests in docs/LEGAL-DOCUMENTS.md. Draft pages are not approved.
- [ ] Verify browser accessibility, mobile widths, 200% zoom, HTTP routing, TLS, caching, header delivery and 404.
- [ ] Confirm production canonical URLs, hreflang and sitemap. Replace preview robots/noindex and notices only at approved public launch. Noindex is not access control.

## Controlled acceptance evidence

- Use docs/QA-ACCEPTANCE.md (MRA-WEB-01) for execution and acceptance criteria.
- Record observed results in docs/QA-EVIDENCE.md (MRA-WEB-02) or private evidence records; module tests alone are insufficient.
- Resolve applicable blockers in docs/OPEN-ITEMS.md (MRA-WEB-03).
- Record each independent owner decision using docs/RELEASE-RECORD.md (MRA-WEB-04) in private controlled storage.

Current disposition: HOLD / NOT RELEASED. No release approval inferred. No certification of legal compliance.
