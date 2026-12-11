# PD-TECH — enquiry retention and destruction evidence (review edition)

Status: proposed implementation in candidate, not deployed or approved. Basis: MRA-PD-03, MRA-PD-11 and Roskomnadzor Order No. 179 of 28 October 2022 (paras. 2–8), https://legalacts.ru/doc/prikaz-roskomnadzora-ot-28102022-n-179-ob-utverzhdenii-trebovanii/. This is a technical workflow for the website database only, not a declaration that all personal data have been destroyed.

## Preparation

- New databases: install deploy/schema.sql. Existing v1 databases: close intake, verify schema and backup, apply deploy/migrations/002_destruction_events.sql once, then verify the schema. Review actual last contacts; migration initially copies created_utc only. Do not run migration against a fresh v2 schema.
- Copy inbox.php and cli-config.example.php outside document root, rename the config to cli-config.php, protect directory (0700) and config (0600). Keep web config.php separate. Use the table-scoped grants in TIMEWEB-DEPLOYMENT.md. Do not commit credentials, real records, exports, internal registers or acts to Git.
- Establish operator-approved retention_months (1–12 calendar months) in BOTH configs, approved retention decision and actor reference (mapped privately to the authorised person). Keep purge_approved=false until controls and procedures have been tested and approved. These settings are not a substitute for assessing statutory deadlines or other lawful grounds.
- Document the actual location of database, logs, backups and exports, and protect access. Set UTC consistently. Define maximum cron delay, alerts and a responsible person.

## Operator commands (private SSH only)

```sh
php inbox.php list
php inbox.php show RECORD_ID
php inbox.php touch RECORD_ID 2026-12-11T12:00:00Z CONTACT_RECORD_REF --confirm
php inbox.php delete RECORD_ID consent_withdrawn DECISION_REF --confirm
php inbox.php purge
php inbox.php purge --confirm
umask 077
php inbox.php export-destruction BATCH_ID > destruction-BATCH_ID.jsonl
```

All example IDs and references are placeholders, not actual personal data. Use an actual 32-character hexadecimal record/batch ID and a non-personal, controlled decision reference. Export only the necessary batch, in a protected non-public directory; check command success and protect the file. JSON Lines is the journal export, not the signed act. Record all decisions and actual identities privately.

- last_contact_utc starts at receipt; touch records the actual later substantive contact, not the current date by default. Keep the contact decision/reference in the private register. No touching expired records or artificially extending retention; review other lawful grounds and cases under contract separately. Stop processing earlier whenever required. The expiry calculation uses MySQL calendar months, including month-end adjustment.
- Before deleting a particular enquiry, confirm the applicable legal basis, absence of remaining required retention and the scope of all copies. Reasons supported: purpose_achieved, consent_withdrawn, unlawful_processing, retention_expired, subject_request, other_documented_basis. The decision reference is mandatory; no full names or free-text descriptions are accepted in references.
- For routine expiry, dry-run shows counts. Actual purge requires explicit confirmation, purge_approved=true and a private decision reference. It handles up to 200 enquiries and 200 active rate-limit entries per invocation. Repeat in approved controlled batches if needed. No cron until trial run, review of existing entries and approved schedules; monitor backlog and failures. Other statutory deadlines require separate case management, not waiting for routine expiry.
- Deletion of a live row and insertion of its journal event are one database transaction; a logging failure rolls back the deletion. Missing records produce no success event. The event records a receipt identifier (or pseudonymous rate-limit key plus bucket), categories, system, reason, decision/actor references, UTC time, method and LIVE_DB_ONLY scope. Original name, email and message are not copied into the journal.
- An enquiry receipt is a subject reference; establish that it can be related to the individual through controlled evidence and record any missing mandatory information in the act per paragraph 6 of Order 179. Rate-limit records are treated conservatively as pseudonymous; assess necessity of retaining the identifier for evidence, separately from the active one-day limiter. If identifiers or categories are insufficient, complete the act rather than claim automatic completeness.
- Each successful batch yields an ID. Export it; prepare MRA-PD-11-F1, attach the export and other evidence, record actual operator/processor details, subject identification, method, reason and date, and obtain the responsible person's signature. Complete the legally required act even for automatic purge. The system does not generate signatures or evidence of backup destruction.
- SQL_DELETE proves only the row-level operation in the live database, not physical erasure, replicas, binlogs, backup copies, mail or contractor copies. Verify and record these separately, block where required, prevent restoration of deleted records and observe statutory deadlines. A final act of complete destruction must reflect confirmed facts only. Use separate stages if necessary.
- Store signed acts and journal exports with restricted access for three years from destruction (Order 179 para. 8). Establish a restricted evidence-retention review and disposal process after the mandatory period, subject to any remaining lawful basis. The routine CLI cannot modify or delete evidence events and does not automatically purge them; review and implement controlled evidence disposal before live use. Database privilege separation alone is not tamper-proof; protect exports, audit access, and maintain verified backups of evidence.

## Acceptance tests (synthetic data, disposable controlled MySQL only)

| ID | Scenario | Expected |
|---|---|---|
| D01 | New installation and separate migration of empty v1 test DB | Schema present; correct timestamps, indexes and InnoDB tables |
| D02 | New test enquiry through approved test configuration | created_utc and last_contact_utc equal, consent captured; form remains disabled with example config |
| D03 | Later substantive contact with valid date and reference | Date updated; past/duplicate/future/expired touches refused |
| D04 | Manual delete without reason, reference or confirmation | No deletion or event |
| D05 | Valid manual delete | One live row gone, one matching event, batch ID; repeat fails without extra event |
| D06 | Revoke INSERT on destruction_events in test | Delete rolls back, row remains, no success receipt |
| D07 | Purge without confirmation, then without approval | Counts only or refusal; no deletion |
| D08 | Approved purge with expired and current test enquiries, old and new rate keys | Only eligible rows deleted; matching events for each; bounded batches; no empty batch event |
| D09 | Export known and missing batch | Correct JSONL fields; missing batch fails; no original email/message in export |
| D10 | Web DB user attempts to read/modify evidence; CLI attempts UPDATE/DELETE evidence | Denied; private config, CLI and exports inaccessible over HTTP |
| D11 | Concurrent touch/delete and rollback on failure | Locking and atomic transaction prevent inconsistent success evidence |
| D12 | Restore test backup containing deleted entries | Verified process prevents reintroduction; remaining copies and actual destruction documented |
| D13 | Signed act plus matching export | Required fields per Order 179, signatures, retention and controlled access verified |

No production data or changes to Timeweb are authorised by this document. Test results are to be recorded separately; this list is not a test report.
