CREATE TABLE enquiries (
 id CHAR(32) PRIMARY KEY,
 created_utc DATETIME NOT NULL,
 last_contact_utc DATETIME NOT NULL,
 language VARCHAR(3) NOT NULL,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL,
 message TEXT NOT NULL,
 consent_version VARCHAR(64) NOT NULL,
 policy_version VARCHAR(64) NOT NULL,
 consent_text TEXT NOT NULL,
 consent_hash CHAR(64) NOT NULL,
 consent_utc DATETIME NOT NULL,
 INDEX idx_created(created_utc),
 INDEX idx_last_contact(last_contact_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE enquiry_limits (
 bucket_utc DATETIME NOT NULL,
 ip_key CHAR(64) NOT NULL,
 hits INT UNSIGNED NOT NULL,
 PRIMARY KEY(bucket_utc,ip_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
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
