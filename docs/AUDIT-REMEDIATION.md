# Integrated remediation register

Base 6d06f3399649969b12383333128dcb8be3312ba8; source bf760fc3fa5fc55bc1da695b718115daf5dea629. Original branches retained.

| Item | Design action | Verification status |
|---|---|---|
| Incomplete framework and missing byLang | Static 3-language routes, no framework dependency | Static preflight; browser test pending |
| Source content | 10 articles x 3 languages, originals archived; 10 service groups including localisation, AR, SGR; FAQ, partnerships, scenarios | Editorial and legal review pending |
| External form and mailto | Removed from application; same-origin PHP handler; disabled by default | PHP runtime and local infrastructure tests pending |
| Consent and records | Separate approved text, versions, timestamp, hash and durable record; no receipt before commit | Enabled-path acceptance tests pending |
| Localisation | No claim of verified storage. Configure and confirm local DB, sessions, backups/logs | Provider proof and legal review pending |
| Cookie banner and fonts | No unnecessary analytics or external resources; essential session only for enabled form | Live network checks pending |
| Responsive navigation, language attributes and links | EN/RU/ZH routes, local assets, detail service anchors and consistent 404 | Static checks; live UX pending |
| Search visibility | Preview noindex and robots block. Production SEO deferred | Open until release |
