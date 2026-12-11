# MRA-WEB-03 | Open issues and release dependencies

Revision 01, 11 December 2026. Working register for candidate review. All items below remain open. Severity refers to intake/public launch risk; no claim that a defect has occurred in production.

| ID | Finding or dependency | Class | Proposed action and acceptance evidence | Proposed owner |
|---|---|---|---|---|
| W01 | Operator status/address and public legal documents remain drafts | Blocker | Confirm actual operator and legally appropriate public address; approve six pages and controlled originals | Owner/legal |
| W02 | Account-specific location of MySQL, logs, sessions, backups, mail and admin/support not fully established | Blocker | Written provider evidence, data-flow review and contract verification | Owner/provider |
| W03 | Full site crawl and browser checks not executed | Blocker | Complete S01–S05 and B01–B05 against pinned candidate | Technical reviewer |
| W04 | HTTP intake/DB and CLI tests not executed | Blocker | Complete P01, P03–P12 and D01–D13 on isolated host, record outcomes | Technical reviewer |
| W05 | Restricted preview not demonstrated; robots/noindex alone insufficient | Blocker | Authenticate preview; verify external access denied and no source/config exposure | Host administrator |
| W06 | Retention extension touch requires a privately recorded contact reference; source review has not established persistent contact decision history in DB | High | Verify workflow and private register, test authorised date changes; consider persistent auditable contact event if needed | Operator/technical |
| W07 | Routine expiry has no demonstrated legal-hold/blocking mechanism | Blocker for intake | Define case assessment, exception/hold and deletion controls; ensure purge cannot delete records required under other lawful basis; test before enabling purge | Operator/legal/technical |
| W08 | Live row destruction does not establish backup or replica deletion; no automatic evidence disposal after mandatory retention | Blocker for intake | Approved backup/restore suppression, destruction evidence and expiry disposal procedure; execute D12/D13 | Operator/provider |
| W09 | Enquiry receipt and rate-limit pseudonymous reference may not by themselves establish all required subject identification | High | Verify legally required act fields, proportional evidence and private mapping; preserve no more than needed | Operator/legal |
| W10 | Actual mailbox flows and ability to exercise data-subject rights remain unverified | Blocker for intake | Confirm inbox, storage and forwarding, response/withdrawal procedures and test contact | Owner/provider |
| W11 | Approved legal bundle must be archived with exact six-file manifest; runtime checks cannot prove legal adequacy | Blocker | Approve all languages and archive manifest privately; verify served bytes and cache behavior | Owner/legal/technical |
| W12 | No documented final release decision or rollback rehearsal | Blocker | Complete RELEASE-RECORD.md privately; rehearse controlled rollback and verify closed intake | Owner/technical |
| W13 | Review of ten articles, services, translation terminology and claims is pending final owner approval | Blocker for public content | Editorial review across RU/EN/ZH; record approved commit | Owner/editor |
| W14 | Actual notifications, legal bases, retention and foreign-service data flows need reconciliation with existing processing outside site | Blocker for intake | Review MRA-PD documentation and actual operational practices; verify applicable notifications | Owner/legal |

Closing fields to maintain privately: ID, evidence, actual owner, due date, decision, verifier, closure date, retest reference. Do not place personal records, signed decisions, or secrets in public Git. W06–W09 are targeted risk/implementation review points, not proof of unlawful processing or completed destruction.
