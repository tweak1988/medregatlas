<?php
declare(strict_types=1);
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
$cfg=require __DIR__.'/config.php';
$pdo=new PDO($cfg['dsn'],$cfg['db_user'],$cfg['db_password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
$pdo->exec("SET time_zone = '+00:00'");
$cmd=$argv[1]??'help';
if($cmd==='list'){$q=$pdo->query('SELECT id, created_utc, language FROM enquiries ORDER BY created_utc DESC LIMIT 100');foreach($q as $r)echo json_encode($r,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE).PHP_EOL;exit;}
if(in_array($cmd,['show','delete'],true)&&preg_match('/^[a-f0-9]{32}$/D',$argv[2]??'')){
 $id=$argv[2];if($cmd==='delete'&&($argv[3]??'')!=='--confirm')exit("Requires --confirm\n");
 $q=$pdo->prepare($cmd==='show'?'SELECT * FROM enquiries WHERE id=?':'DELETE FROM enquiries WHERE id=?');$q->execute([$id]);
 if($cmd==='show'){echo json_encode($q->fetch(PDO::FETCH_ASSOC),JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_PRETTY_PRINT).PHP_EOL;}else echo 'Deleted '.$q->rowCount().PHP_EOL;exit;
}
if($cmd==='purge'){
 $days=filter_var($cfg['retention_days']??0,FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>3650]]);
 if(!$days||($argv[2]??'')!=='--confirm')exit("Set approved retention_days and pass --confirm\n");
 $cut=(new DateTimeImmutable('now',new DateTimeZone('UTC')))->modify('-'.$days.' days')->format('Y-m-d H:i:s');
 $q=$pdo->prepare('DELETE FROM enquiries WHERE created_utc < ?');$q->execute([$cut]);$n=$q->rowCount();
 $pdo->exec('DELETE FROM enquiry_limits WHERE bucket_utc < UTC_TIMESTAMP() - INTERVAL 1 DAY');echo "Deleted enquiries: $n\n";exit;
}
echo "Usage: php inbox.php list | show ID | delete ID --confirm | purge --confirm\n";
