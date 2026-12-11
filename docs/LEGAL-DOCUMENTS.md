# PD-LEGAL — version-controlled policy and separate consent

Status: draft review candidate; no approval, deployment or collection authorised.

The six static pages (RU, EN, ZH policy and consent) are the sole source of consent text and policy bytes for the enquiry handler. No duplicate consent_text array is used. Consent pages contain exactly one div with id="mra-consent-text", holding only plain-text p elements with HTML entities where needed. Draft notes remain outside the block. The private config has a separate legal_documents_approved flag, two document versions and six SHA-256 values. Empty defaults and draft metadata cannot accept data.

The separate website terms pages at /ru/terms/, /en/terms/ and /zh/terms/ are informational terms, not an offer or a consent instrument. They require owner review before public launch but are not part of the six-file runtime consent manifest. Cookie information is in section 7 of the privacy policy; verify actual cookies and server-side session retention on the host. Review all public pages together. No additional consent is implied by reading the terms.

## Approval and deployment checklist

1. Confirm operator identity/status/address, hosting provider and actual contractual role, rights contact, scope, lawful bases, retention and relevant notifications. Review all languages and match MRA-PD-01 and MRA-PD-02. Do not publish private residential data in the public repository; use a separately controlled production package and an approved legally appropriate public contact address.
2. Keep intake closed while editing and deploying. Finalise all six pages and remove draft wording only after explicit approval. Set one exact mra-document-status meta value approved and one mra-document-version per page, matching the relevant private version. Do not reuse a version for a different approved document. Archive the approved six HTML files, corresponding final controlled documents, approval and manifest privately. Do not put personal data, secrets or private approvals in Git.
3. Compute SHA-256 of exact deployed bytes (e.g. sha256sum on approved files); record the six values in legal_document_sha256 under ru/en/zh and consent/privacy. Archive the manifest and verify the host file hashes. Changes to any file, even unrelated markup, require a controlled update while intake is closed and a fresh approval/version as appropriate. Confirm approved pages are served from the same files, with no stale cache or intermediary substitution; use no-store or revalidation for legal pages and verify on host.
4. Set legal_documents_approved=true only after legal review; this alone does not open intake. The existing enabled and release_approved gates remain separate, as do HTTPS, approved retention and database configuration. Never populate the config with hashes of draft pages or approve production on the basis of tests alone.
5. On each GET and POST, the handler reads and verifies the six page hashes and exact approval/version metadata. Any failure closes intake with 503 before starting sessions or writing enquiries. The selected consent is decoded into paragraphs and displayed with escaped HTML. The separate link opens the verified static consent page; the policy link points to its verified counterpart. The unchecked checkbox remains mandatory. The same canonical plain text is recorded in MySQL.
6. The existing consent_hash field now stores a SHA-256 fingerprint of newline-separated MRA-LEGAL-V2, language, consent_version, policy_version, selected consent file SHA-256, selected privacy file SHA-256 and exact canonical consent text (paragraphs separated by two LF characters). No schema change. The session binds this fingerprint on GET; POST rejects a stale form after a selected document change. Preserve the approved manifest and archived files so the fingerprint can be reconstructed for each record. Legacy records, if any, use the earlier formula and must remain distinguishable by approved version history; never rewrite their evidence.
7. For release QA run python3 scripts/check.py, php -l site/api/legal-documents.php, php -l site/api/enquiry.php and php scripts/test-legal-documents.php. Synthetic tests only; then test a disposable MySQL instance and controlled HTTPS preview. Verify actual session behaviour, consent persistence, database failures, policy change between GET and POST, all three languages and disabled production defaults. No real data during tests.

## Host acceptance tests beyond unit tests

- Missing private configuration or disabled release flag: 503, no session or new data.
- Any draft page, missing hash, wrong version or modified file: 503 for all languages.
- Correct approved synthetic fixture with separately authorised test config: GET shows exact separate consent, unchecked checkbox and matching links.
- POST without consent, stale fingerprint or invalid CSRF: rejection, no enquiry row.
- Valid POST: exactly one row with canonical text, versions, language, date/time and recomputable fingerprint. Check rollback and no receipt on DB failure.
- Legal update: close intake, publish approved bundle and update manifest, then explicitly re-open only after verification. An existing session from previous document version cannot submit.

This is not a legal approval or a test report. Do not enable the actual form on Timeweb until all release conditions are fulfilled.
