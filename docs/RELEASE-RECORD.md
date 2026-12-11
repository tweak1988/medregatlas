# MRA-WEB-04 | Controlled release and change decision template

Revision 01, 11 December 2026. Blank template; not an approval. Keep the completed record in private controlled storage. Do not enter credentials, residential addresses or real enquiry data in Git.

## 1. Release identification

Record number; candidate commit; deployment package SHA-256; build date/time UTC; target environment; approved content revision; consent/policy versions and private six-file manifest reference; QA protocol and evidence reference; provider evidence; change request; implementer; reviewer; owner.

## 2. Independent decisions

| Decision | Default | Required evidence |
|---|---|---|
| Approve candidate content for restricted review | NOT AUTHORISED | owner approval of languages and claims |
| Deploy restricted preview | NOT AUTHORISED | verified host, access restriction, package and rollback |
| Allow public static pages | NOT AUTHORISED | completed relevant acceptance tests and explicit owner release |
| Allow indexing | NOT AUTHORISED | canonical URLs, hreflang, sitemap and separate owner decision |
| Activate enquiry intake | NOT AUTHORISED | legal/operator/provider approval, complete intake/destruction tests, verified six-file manifest and retention |
| Enable routine purge | NOT AUTHORISED | approved schedule, backup/hold/evidence procedures and destruction tests |
| Change mailbox/forwarding | NOT AUTHORISED | separate verified mail data flow and owner approval |

For each decision record approved/rejected/deferred, rationale, evidence, authorised scope, name/role, date/time and signature or controlled electronic approval. No approval inferred from branch commits, module tests or completed documentation.

## 3. Pre-release checks

Confirm all relevant RELEASE-GATE.md items, QA-ACCEPTANCE.md results and OPEN-ITEMS.md closure. Record the approved exceptions and residual risks; do not waive mandatory legal or security requirements. Archive previous site files, private configs and database recovery evidence securely. Never put secrets into the build. Validate the deploy manifest contains only site/ files. Verify owner approval before any setting is changed.

## 4. Change and rollback sequence

1. Close intake and verify 503 before changing legal texts, schema or hosting settings. Keep preview access restricted.
2. Identify new immutable package; review differences and approve revised legal files where applicable. Archive previous approved text and hashes. For data schema changes use an approved migration and backup plan.
3. Deploy only the authorised scope. Verify file hashes, permissions, routing, HTTPS, no source exposure, private config path and DB privileges. Re-test affected cases with synthetic data.
4. Record observed result; if a blocking condition fails, stop and maintain closed intake. Restore last verified static package where suitable. Do not blindly restore a database containing previously destroyed data. Reconcile records and destruction events, prevent reintroduction and document actual scope of rollback.
5. Apply only separately approved indexing/public/intake decisions. Verify post-release headers, legal manifest and status; record final evidence. No cron or automatic mail notifications without separate approval.

## 5. Final disposition

Current disposition: **HOLD / NOT RELEASED**. No actual Timeweb change authorised. Next review after outstanding evidence and explicit decisions are available. Reopen this record whenever a material change invalidates prior test or approval evidence.
