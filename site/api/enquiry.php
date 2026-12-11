<?php
declare(strict_types=1);
// No foreign form processor. Disabled until local infrastructure and legal review are approved.
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors','0');
$lang = is_string($_GET['lang'] ?? null) && in_array($_GET['lang'], ['en','ru','zh'], true) ? $_GET['lang'] : 'en';
$copy = [
'en'=>['title'=>'Project enquiry','closed'=>'Intake is not enabled. No enquiry has been stored.','name'=>'Name','email'=>'Email','message'=>'Non-confidential project overview','consent'=>'I agree to the separate consent text below.','submit'=>'Submit enquiry','invalid'=>'Please check the fields and consent. No enquiry was accepted.','retry'=>'Please try again later. No enquiry receipt was issued.','ok'=>'Enquiry saved. Receipt: ','back'=>'Back to contact','policy'=>'Privacy policy','separate'=>'Separate consent text','warning'=>'Do not include patient data, confidential documents or special-category personal data.'],
'ru'=>['title'=>'Обращение по проекту','closed'=>'Приём обращений отключён. Обращение не сохранено.','name'=>'Имя','email'=>'Электронная почта','message'=>'Неконфиденциальное описание проекта','consent'=>'Я соглашаюсь с отдельным текстом согласия ниже.','submit'=>'Отправить обращение','invalid'=>'Проверьте поля и согласие. Обращение не принято.','retry'=>'Повторите попытку позднее. Подтверждение приёма не выдано.','ok'=>'Обращение сохранено. Номер: ','back'=>'Вернуться к контактам','policy'=>'Политика ПДн','separate'=>'Отдельный текст согласия','warning'=>'Не указывайте данные пациентов, конфиденциальные документы или специальные категории персональных данных.'],
'zh'=>['title'=>'项目咨询','closed'=>'咨询暂未开放。未保存咨询数据。','name'=>'姓名','email'=>'电子邮件','message'=>'非保密项目概述','consent'=>'我同意下方独立的同意文本。','submit'=>'提交咨询','invalid'=>'请核对字段及同意选项。未受理咨询。','retry'=>'请稍后再试。未签发接收凭证。','ok'=>'咨询已保存。编号：','back'=>'返回联系页','policy'=>'隐私政策','separate'=>'独立同意文本','warning'=>'请勿提供患者数据、保密文件或特殊类别个人数据。']];
$t=$copy[$lang];
function e(string $s):string{return htmlspecialchars($s, ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function page(array $t,string $lang,string $body,int $status=200):never{
 http_response_code($status);$htmlLang=$lang==='zh'?'zh-Hans':$lang;
 echo '<!doctype html><html lang="'.e($htmlLang).'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'.e($t['title']).' | MedReg Atlas</title><link rel="stylesheet" href="../assets/style.css"></head><body><main class="wrap section"><h1>'.e($t['title']).'</h1>'.$body.'<p><a href="../'.e($lang).'/contact/">'.e($t['back']).'</a></p></main></body></html>';exit;
}
function failure(array $t,string $lang,int $status,string $key='retry'):never{page($t,$lang,'<p class="error" role="alert">'.e($t[$key]).'</p>',$status);}
$configPath=dirname(__DIR__,2).'/medregatlas-private/config.php';
if(!is_file($configPath))failure($t,$lang,503,'closed');
try{$cfg=require $configPath;}catch(Throwable $x){failure($t,$lang,503,'closed');}
if(!is_array($cfg)||($cfg['enabled']??false)!==true||($cfg['release_approved']??false)!==true)failure($t,$lang,503,'closed');
$docroot=realpath($_SERVER['DOCUMENT_ROOT']??'');$private=realpath(dirname($configPath));
if(!$docroot||!$private||$private===$docroot||str_starts_with($private,$docroot.DIRECTORY_SEPARATOR))failure($t,$lang,503,'closed');
if(($_SERVER['HTTPS']??'')!=='on'&&($_SERVER['HTTPS']??'')!=='1')failure($t,$lang,503,'closed');
$consentVersion=$cfg['consent_version']??'';$consentText=$cfg['consent_text'][$lang]??'';$secret=$cfg['rate_secret']??'';
if(!is_string($consentVersion)||$consentVersion===''||strlen($consentVersion)>64||!is_string($consentText)||trim($consentText)===''||strlen($consentText)>20000||!is_string($secret)||strlen($secret)<32)failure($t,$lang,503,'closed');
$policyVersion=$cfg['policy_version']??'';if(!is_string($policyVersion)||$policyVersion===''||strlen($policyVersion)>64)failure($t,$lang,503,'closed');
$months=filter_var($cfg['retention_months']??0,FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>12]]);
if(!$months)failure($t,$lang,503,'closed');
foreach(['en','ru','zh'] as $requiredLang){$approvedText=$cfg['consent_text'][$requiredLang]??null;if(!is_string($approvedText)||trim($approvedText)===''||strlen($approvedText)>20000)failure($t,$lang,503,'closed');}
if(!extension_loaded('pdo_mysql')||!extension_loaded('mbstring'))failure($t,$lang,503,'closed');
if(!is_string($cfg['dsn']??null)||!str_starts_with($cfg['dsn'],'mysql:')||str_contains($cfg['dsn'],'REPLACE_ME')||!is_string($cfg['db_user']??null)||$cfg['db_user']===''||$cfg['db_user']==='REPLACE_ME'||!is_string($cfg['db_password']??null)||$cfg['db_password']===''||$cfg['db_password']==='REPLACE_ME')failure($t,$lang,503,'closed');
$method=$_SERVER['REQUEST_METHOD']??'GET';
if(!in_array($method,['GET','POST'],true)){header('Allow: GET, POST');failure($t,$lang,405);}
if($method==='GET'&&($_GET['consent']??'')==='1')page($t,$lang,'<h2>'.e($t['separate']).'</h2><p>'.e($consentText).'</p><p>'.e($consentVersion).'</p>');
session_name('mra_session');ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');
session_set_cookie_params(['lifetime'=>0,'path'=>'/api/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
if(!session_start())failure($t,$lang,503);
if($method==='GET'){
 $_SESSION['csrf']=bin2hex(random_bytes(32));$_SESSION['issued']=time();$_SESSION['form_lang']=$lang;
 $_SESSION['consent_hash']=hash('sha256',$consentVersion."\n".$policyVersion."\n".$consentText);
 $form='<p>'.e($t['warning']).'</p><form class="form" method="post" action="enquiry.php?lang='.e($lang).'"><input type="hidden" name="csrf" value="'.e($_SESSION['csrf']).'"><label>'.e($t['name']).'<input name="name" required maxlength="120" autocomplete="name"></label><label>'.e($t['email']).'<input type="email" name="email" required maxlength="254" autocomplete="email"></label><label>'.e($t['message']).'<textarea name="message" rows="7" required maxlength="4000"></textarea></label><div class="trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><h2>'.e($t['separate']).'</h2><p>'.e($consentText).'</p><p><a href="enquiry.php?lang='.e($lang).'&amp;consent=1">'.e($t['separate']).'</a> · <a href="../'.e($lang).'/privacy/">'.e($t['policy']).'</a></p><label class="consent"><input type="checkbox" name="consent" value="yes" required> '.e($t['consent']).'</label><p><button class="button" type="submit">'.e($t['submit']).'</button></p></form>';
 page($t,$lang,$form);
}
if((int)($_SERVER['CONTENT_LENGTH']??0)>25000)failure($t,$lang,413,'invalid');
$get=function(string $key):string{return is_string($_POST[$key]??null)?trim($_POST[$key]):'';};
$token=$get('csrf');$issued=(int)($_SESSION['issued']??0);$hash=hash('sha256',$consentVersion."\n".$policyVersion."\n".$consentText);
if(!is_string($_SESSION['csrf']??null)||!hash_equals($_SESSION['csrf'],$token)||($_SESSION['form_lang']??'')!==$lang||!hash_equals((string)($_SESSION['consent_hash']??''),$hash)||time()-$issued<2||time()-$issued>1800||$get('website')!==''||$get('consent')!=='yes')failure($t,$lang,400,'invalid');
$name=$get('name');$email=$get('email');$message=$get('message');
if(!extension_loaded('mbstring')||!mb_check_encoding($name,'UTF-8')||!mb_check_encoding($message,'UTF-8')||$name===''||mb_strlen($name,'UTF-8')>120||strlen($email)>254||!filter_var($email,FILTER_VALIDATE_EMAIL)||$message===''||mb_strlen($message,'UTF-8')>4000)failure($t,$lang,400,'invalid');
unset($_SESSION['csrf'],$_SESSION['issued'],$_SESSION['form_lang'],$_SESSION['consent_hash']);session_write_close();
try{
 if(!is_string($cfg['dsn']??null)||!str_starts_with($cfg['dsn'],'mysql:'))throw new RuntimeException('Invalid DSN');
 $pdo=new PDO($cfg['dsn'],$cfg['db_user'],$cfg['db_password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
 $pdo->exec("SET time_zone = '+00:00'");
 $pdo->beginTransaction();
 $bucket=gmdate('Y-m-d H:00:00');$ipKey=hash_hmac('sha256',($_SERVER['REMOTE_ADDR']??'unknown').'|'.$bucket,$secret);
 $q=$pdo->prepare('INSERT INTO enquiry_limits (bucket_utc, ip_key, hits) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE hits=hits+1');$q->execute([$bucket,$ipKey]);
 $q=$pdo->prepare('SELECT hits FROM enquiry_limits WHERE bucket_utc=? AND ip_key=? FOR UPDATE');$q->execute([$bucket,$ipKey]);$hits=(int)$q->fetchColumn();
 if($hits>5){$pdo->commit();header('Retry-After: 3600');failure($t,$lang,429);}
 $id=bin2hex(random_bytes(16));
 $q=$pdo->prepare('INSERT INTO enquiries (id, created_utc, last_contact_utc, language, name, email, message, consent_version, policy_version, consent_text, consent_hash, consent_utc) VALUES (?, UTC_TIMESTAMP(), UTC_TIMESTAMP(), ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())');
 $q->execute([$id,$lang,$name,$email,$message,$consentVersion,$policyVersion,$consentText,$hash]);
 $pdo->commit();
 page($t,$lang,'<p role="status">'.e($t['ok'].$id).'</p>',201);
}catch(Throwable $x){if(isset($pdo)&&$pdo->inTransaction())$pdo->rollBack();failure($t,$lang,503);}
