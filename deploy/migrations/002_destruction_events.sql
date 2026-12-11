-- Apply once to an EXISTING v1 database only, with intake closed and tested backup.
-- For a new empty database use deploy/schema.sql instead. DDL may auto-commit.
-- Verify all existing records and actual contact dates before enabling purge.
ALTER TABLE enquiries ADD COLUMN last_contact_utc DATETIME NULL AFTER created_utc;
UPDATE enquiries SET last_contact_utc=created_utc WHERE last_contact_utc IS NULL;
ALTER TABLE enquiries MODIFY last_contact_utc DATETIME NOT NULL, ADD INDEX idx_last_contact(last_contact_utc);
CREATE TABLE destruction_events (
 event_id CHAR(32) PRIMARY KEY,
 batch_id CHAR(32) NOT NULL,
 subject_ref VARCHAR(120) NOT NULL,
 data_categories VARCHAR(500) NOT NULL,
 system_name VARCHAR(150) NOT NULL,
 reason VARCHAR(48) NOT NULL,
 decision_ref VARCHAR(80) NOT NULL,
 actor_ref VARCHAR(80) NOT NULL,
 deleted_utc DATETIME NOT NULL,
 method VARCHAR(80) NOT NULL,
 scope VARCHAR(48) NOT NULL,
 INDEX idx_destruction_batch(batch_id, deleted_utc),
 INDEX idx_destruction_date(deleted_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
