CREATE TABLE enquiries (
 id CHAR(32) PRIMARY KEY,
 created_utc DATETIME NOT NULL,
 language VARCHAR(3) NOT NULL,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL,
 message TEXT NOT NULL,
 consent_version VARCHAR(64) NOT NULL,
 policy_version VARCHAR(64) NOT NULL,
 consent_text TEXT NOT NULL,
 consent_hash CHAR(64) NOT NULL,
 consent_utc DATETIME NOT NULL,
 INDEX idx_created(created_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE enquiry_limits (
 bucket_utc DATETIME NOT NULL,
 ip_key CHAR(64) NOT NULL,
 hits INT UNSIGNED NOT NULL,
 PRIMARY KEY(bucket_utc,ip_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
