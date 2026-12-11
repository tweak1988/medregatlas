<?php
declare(strict_types=1);
// Private CLI only. Never copy this script or its configuration into the document root.
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
ini_set('display_errors','0');
umask(0077);
function fail(string $message,int $code=1):never{fwrite(STDERR,$message.PHP_EOL);exit($code);}
function emit(array $row):void{echo json_encode($row,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).PHP_EOL;}
function refOk(string $value):bool{return preg_match('/^[A-Za-z0-9._:-]{1,80}$/D',$value)===1;}
function idOk(string $value):bool{return preg_match('/^[a-f0-9]{32}$/D',$value)===1;}
function recordDeletion(PDO $pdo,string $batch,string $subject,string $categories,string $reason,string $decision,string $actor):void{
 $q=$pdo->prepare("INSERT INTO destruction_events (event_id,batch_id,subject_ref,data_categories,system_name,reason,decision_ref,actor_ref,deleted_utc,method,scope) VALUES (?,?,?,?,?,?,?,?,UTC_TIMESTAMP(),'SQL_DELETE','LIVE_DB_ONLY')");
 $q->execute([bin2hex(random_bytes(16)),$batch,$subject,$categories,'MedRegAtlas enquiry MySQL',$reason,$decision,$actor]);
}
function deleteEnquiry(PDO $pdo,array $row,string $batch,string $reason,string $decision,string $actor):void{
 // The row is locked by the caller. The event and the deletion commit together.
 $q=$pdo->prepare('DELETE FROM enquiries WHERE id=?');$q->execute([$row['id']]);
 if($q->rowCount()!==1)throw new RuntimeException('Unexpected deletion count');
 recordDeletion($pdo,$batch,'enquiry:'.$row['id'],'Name; email; enquiry content; language; timestamps; consent evidence; record identifier',$reason,$decision,$actor);
}
$pdo=null;
try{
 $file=__DIR__.'/cli-config.php';
 if(!is_file($file))fail('Private cli-config.php is required');
 $cfg=require $file;
 if(!is_array($cfg)||!is_string($cfg['dsn']??null)||!str_starts_with($cfg['dsn'],'mysql:')||str_contains($cfg['dsn'],'REPLACE_ME'))fail('Invalid private CLI configuration');
 foreach(['db_user','db_password','actor_ref'] as $key){if(!is_string($cfg[$key]??null)||$cfg[$key]===''||$cfg[$key]==='REPLACE_ME')fail('Incomplete private CLI configuration');}
 $actor=$cfg['actor_ref'];if(!refOk($actor))fail('Set an approved actor reference');
 $months=filter_var($cfg['retention_months']??0,FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>12]]);
 if(!$months)fail('Set approved retention_months (1-12)');
 $pdo=new PDO($cfg['dsn'],$cfg['db_user'],$cfg['db_password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
 $pdo->exec("SET time_zone = '+00:00'");
 $cmd=$argv[1]??'help';$id=$argv[2]??'';
 if($cmd==='list'){
  $q=$pdo->query('SELECT id, created_utc, last_contact_utc, language FROM enquiries ORDER BY created_utc DESC LIMIT 100');
  foreach($q as $r)emit($r);exit;
 }
 if($cmd==='show'&&idOk($id)){
  $q=$pdo->prepare('SELECT * FROM enquiries WHERE id=?');$q->execute([$id]);$r=$q->fetch(PDO::FETCH_ASSOC);
  if(!$r)fail('No matching enquiry');emit($r);exit;
 }
 if($cmd==='touch'&&idOk($id)){
  $date=$argv[3]??'';$decision=$argv[4]??'';
  $dt=DateTimeImmutable::createFromFormat('!Y-m-d\TH:i:s\Z',$date,new DateTimeZone('UTC'));
  if(($argv[5]??'')!=='--confirm'||!refOk($decision)||!$dt||$dt->format('Y-m-d\TH:i:s\Z')!==$date||$dt->getTimestamp()>time())fail('Usage: touch ID YYYY-MM-DDTHH:MM:SSZ DECISION_REF --confirm');
  $pdo->beginTransaction();
  $q=$pdo->prepare('SELECT id,last_contact_utc FROM enquiries WHERE id=? FOR UPDATE');$q->execute([$id]);$r=$q->fetch(PDO::FETCH_ASSOC);
  if(!$r||$dt->format('Y-m-d H:i:s')<=$r['last_contact_utc'])failWithRollback($pdo,'No record or non-increasing contact date');
  $q=$pdo->prepare("UPDATE enquiries SET last_contact_utc=? WHERE id=? AND DATE_ADD(last_contact_utc,INTERVAL ".$months." MONTH)>UTC_TIMESTAMP()");
  $q->execute([$dt->format('Y-m-d H:i:s'),$id]);
  if($q->rowCount()!==1)failWithRollback($pdo,'Expired or unchanged enquiry; review lawful basis separately');
  $pdo->commit();emit(['id'=>$id,'last_contact_utc'=>$dt->format('Y-m-d H:i:s'),'decision_ref'=>$decision]);exit;
 }
 if($cmd==='delete'&&idOk($id)){
  $reason=$argv[3]??'';$decision=$argv[4]??'';
  if(!in_array($reason,['purpose_achieved','consent_withdrawn','unlawful_processing','retention_expired','subject_request','other_documented_basis'],true)||!refOk($decision)||($argv[5]??'')!=='--confirm')fail('Usage: delete ID REASON DECISION_REF --confirm');
  $pdo->beginTransaction();
  $q=$pdo->prepare('SELECT id FROM enquiries WHERE id=? FOR UPDATE');$q->execute([$id]);$r=$q->fetch(PDO::FETCH_ASSOC);
  if(!$r)failWithRollback($pdo,'No matching enquiry; no event created');
  $batch=bin2hex(random_bytes(16));deleteEnquiry($pdo,$r,$batch,$reason,$decision,$actor);
  $pdo->commit();emit(['batch_id'=>$batch,'rows_deleted'=>1,'scope'=>'LIVE_DB_ONLY']);exit;
 }
 if($cmd==='purge'){
  $condition="DATE_ADD(last_contact_utc,INTERVAL ".$months." MONTH)<=UTC_TIMESTAMP()";
  $rateCondition="bucket_utc < UTC_TIMESTAMP() - INTERVAL 1 DAY";
  if(($argv[2]??'')!=='--confirm'){
   emit(['mode'=>'dry-run','expired_enquiries'=>(int)$pdo->query("SELECT COUNT(*) FROM enquiries WHERE ".$condition)->fetchColumn(),'expired_rate_keys'=>(int)$pdo->query("SELECT COUNT(*) FROM enquiry_limits WHERE ".$rateCondition)->fetchColumn()]);exit;
  }
  $decision=$cfg['purge_decision_ref']??'';
  if(($cfg['purge_approved']??false)!==true||!is_string($decision)||!refOk($decision))fail('Automatic purge requires explicit approval and decision reference');
  $batch=bin2hex(random_bytes(16));$pdo->beginTransaction();
  $rows=$pdo->query("SELECT id FROM enquiries WHERE ".$condition." ORDER BY last_contact_utc,id LIMIT 200 FOR UPDATE")->fetchAll(PDO::FETCH_ASSOC);
  foreach($rows as $r)deleteEnquiry($pdo,$r,$batch,'retention_expired',$decision,$actor);
  $keys=$pdo->query("SELECT bucket_utc,ip_key FROM enquiry_limits WHERE ".$rateCondition." ORDER BY bucket_utc,ip_key LIMIT 200 FOR UPDATE")->fetchAll(PDO::FETCH_ASSOC);
  $q=$pdo->prepare('DELETE FROM enquiry_limits WHERE bucket_utc=? AND ip_key=?');
  foreach($keys as $r){
   $q->execute([$r['bucket_utc'],$r['ip_key']]);if($q->rowCount()!==1)throw new RuntimeException('Unexpected rate-key deletion count');
   recordDeletion($pdo,$batch,'rate:'.$r['bucket_utc'].':'.$r['ip_key'],'Pseudonymous rate-limit key; hourly bucket; hit count','rate_limit_expired',$decision,$actor);
  }
  $pdo->commit();
  emit(['batch_id'=>(count($rows)+count($keys)>0?$batch:null),'enquiries_deleted'=>count($rows),'rate_keys_deleted'=>count($keys),'scope'=>'LIVE_DB_ONLY','repeat_until_empty'=>count($rows)===200||count($keys)===200]);exit;
 }
 if($cmd==='export-destruction'&&idOk($id)){
  $q=$pdo->prepare('SELECT event_id,batch_id,subject_ref,data_categories,system_name,reason,decision_ref,actor_ref,deleted_utc,method,scope FROM destruction_events WHERE batch_id=? ORDER BY deleted_utc,event_id');$q->execute([$id]);
  $n=0;while($r=$q->fetch(PDO::FETCH_ASSOC)){emit($r);$n++;}
  if(!$n)fail('No matching destruction events');exit;
 }
 if($cmd==='help'){echo "Usage: php inbox.php list | show ID | touch ID UTC_DATE DECISION_REF --confirm | delete ID REASON DECISION_REF --confirm | purge [--confirm] | export-destruction BATCH_ID\n";exit;}
 fail('Invalid command; use help');
}catch(Throwable $e){
 if($pdo instanceof PDO&&$pdo->inTransaction())$pdo->rollBack();
 // Do not write exception messages, query parameters, or personal data into logs.
 fail('Operation failed; transaction rolled back if open. Review privately.');
}
function failWithRollback(PDO $pdo,string $message):never{if($pdo->inTransaction())$pdo->rollBack();fail($message);}
