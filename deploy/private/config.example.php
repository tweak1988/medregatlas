<?php
// Copy to medregatlas-private/config.php OUTSIDE the website document root.
// Do not commit the real config. Permissions 0600; use a separate least-privilege DB user.
return [
 'enabled'=>false, 'release_approved'=>false,
 'dsn'=>'mysql:host=localhost;dbname=REPLACE_ME;charset=utf8mb4',
 'db_user'=>'REPLACE_ME','db_password'=>'REPLACE_ME',
 'rate_secret'=>'', // generate 32+ random bytes (hex) on the host
 'consent_version'=>'','policy_version'=>'',
 'consent_text'=>['en'=>'','ru'=>'','zh'=>''], // approved separate consent, all languages
 'retention_months'=>0, // 1-12 calendar months, owner-approved, maximum per draft policy
];
