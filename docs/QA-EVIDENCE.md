# MRA-WEB-02 | Verification evidence register

Revision 01, 11 December 2026. Preliminary technical evidence; not final acceptance.

## E-001. Legal module execution

Execution: local isolated Linux container, PHP 8.4.24 CLI, synthetic fixtures only. No network, actual host, production configuration or database used. Candidate source read from GitHub and reproduced locally; git hash-object verified both exact source blobs before execution.

| File | Git blob SHA-1 |
|---|---|
| site/api/legal-documents.php | 35786de90dc30c5f2a4a9e844d2999778d7de14d |
| scripts/test-legal-documents.php | 9fd39169c786f33838fd5b965560f4e51fa3e726 |

Commands and observed output:

```text
php -l site/api/legal-documents.php
No syntax errors detected in site/api/legal-documents.php
php -l scripts/test-legal-documents.php
No syntax errors detected in scripts/test-legal-documents.php
php scripts/test-legal-documents.php
PASS L01 exact canonical consent
PASS L02 escaped paragraph rendering
PASS L03 stable fingerprint
PASS L04 language binding
PASS L05 approval disabled
PASS L06 incomplete manifest
PASS L07 changed non-selected language fails closed
PASS L08 draft with matching hash still rejected
PASS L09 version mismatch
PASS L10 unexpected markup
PASS L11 duplicate consent block
PASS L12 policy revision changes session fingerprint
PASS L13 missing page
PASS 13 legal-document tests
```

P02: PASS, 13/13. P01: partial evidence only (2 files linted), remaining lint NOT RUN. The test verifies the helper and fingerprint, not actual HTTP session invalidation, database persistence or host behavior.

## E-002. Candidate source review

| Check | Observation | Scope |
|---|---|---|
| robots.txt | User-agent: * / Disallow: / | source only, not host |
| site/.htaccess | Options -Indexes, 404 route, security/noindex headers under mod_headers | source only, host support unverified |
| deploy/private/config.example.php | enabled=false, release_approved=false, legal_documents_approved=false, blank hashes and invalid default retention | source only |
| deploy/private/cli-config.example.php | purge_approved=false, no real credentials | source only |
| site/api/enquiry.php | requires private config, enabled/release gates, HTTPS and legal document verification before session | source review, not runtime |

The example config is not evidence of actual Timeweb configuration. Noindex is not access control.

## E-003. Remaining tests

| Area | Status | Reason |
|---|---|---|
| Full static crawl S01–S05 | NOT RUN | complete candidate checkout not available in local container; GitHub network resolution failed |
| Browser B01–B05 | NOT RUN | full checkout and controlled host required |
| P01 remaining PHP files | NOT RUN | exact local copies not assembled |
| P03–P12 HTTP/DB | BLOCKED | local PHP has PDO and session, but not pdo_mysql/mbstring; no disposable MySQL or approved HTTPS test host |
| D01–D13 | NOT RUN | isolated database and operational evidence required |
| H01–H05 | BLOCKED | account-specific evidence and authorised host access required |
| R01–R02 | BLOCKED | legal, technical and explicit owner approval outstanding |

No final acceptance, operational compliance, or readiness for public deployment established. All unsigned records remain drafts. Execution and documentation prepared by assistant; owner/reviewer approval not recorded.
