<?php
// Copy as cli-config.php alongside inbox.php outside document root, mode 0600.
// Separate least-privilege CLI account; no real credentials or identifiers in Git.
return [
 'dsn'=>'mysql:host=localhost;dbname=REPLACE_ME;charset=utf8mb4',
 'db_user'=>'REPLACE_ME','db_password'=>'REPLACE_ME',
 'actor_ref'=>'', // reference to authorised operator/role; resolve in private records
 'retention_months'=>0, // approved 1-12 calendar months; match web config
 'purge_approved'=>false,
 'purge_decision_ref'=>'', // private approved retention decision reference
];
