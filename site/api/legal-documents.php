<?php
declare(strict_types=1);
// No configuration or personal data in this file. Direct HTTP access returns 404.
if(PHP_SAPI!=='cli' && !defined('MRA_ENQUIRY_CONTEXT')){http_response_code(404);exit;}
function mraLegalVersion(mixed $value):bool{
 return is_string($value)&&preg_match('/^[A-Za-z0-9._-]{1,64}$/D',$value)===1;
}
function mraLegalPage(string $root,string $lang,string $kind,string $version,mixed $expected):array{
 if(!in_array($lang,['ru','en','zh'],true)||!in_array($kind,['consent','privacy'],true)||!mraLegalVersion($version)||!is_string($expected)||preg_match('/^[a-f0-9]{64}$/D',$expected)!==1)throw new RuntimeException('Invalid legal manifest');
 $file=$root.'/'.$lang.'/'.$kind.'/index.html';
 $size=@filesize($file);
 if($size===false||$size<1||$size>262144)throw new RuntimeException('Legal document unavailable');
 $html=@file_get_contents($file,false,null,0,262145);
 if(!is_string($html)||strlen($html)>262144||preg_match('//u',$html)!==1)throw new RuntimeException('Invalid legal document');
 $digest=hash('sha256',$html);
 if(!hash_equals($expected,$digest))throw new RuntimeException('Legal document digest mismatch');
 foreach(['status'=>'approved','version'=>$version] as $key=>$value){
  $pattern='/<meta name="mra-document-'.$key.'" content="([^"]*)"\s*\/?>/';
  if(preg_match_all($pattern,$html,$matches)!==1||!hash_equals($value,$matches[1][0]))throw new RuntimeException('Legal document not approved or version mismatch');
 }
 $result=['sha256'=>$digest];
 if($kind==='consent'){
  if(preg_match_all('/<div id="mra-consent-text">([\s\S]*?)<\/div>/',$html,$matches)!==1)throw new RuntimeException('Consent text missing or duplicated');
  $block=$matches[1][0];
  if(preg_match('/\A(?:\s*<p>[^<>]*<\/p>)+\s*\z/uD',$block)!==1)throw new RuntimeException('Unexpected consent markup');
  preg_match_all('/<p>([^<>]*)<\/p>/u',$block,$paragraphs);
  $plain=[];
  foreach($paragraphs[1] as $p){
   $decoded=html_entity_decode($p,ENT_QUOTES|ENT_HTML5,'UTF-8');
   if(trim($decoded)===''||preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/',$decoded))throw new RuntimeException('Invalid consent paragraph');
   $plain[]=$decoded;
  }
  $text=implode("\n\n",$plain);
  if(strlen($text)>20000)throw new RuntimeException('Consent text exceeds storage limit');
  $result['text']=$text;
 }
 return $result;
}
function mraLoadLegalDocuments(string $root,array $cfg,string $lang):array{
 $cv=$cfg['consent_version']??null;$pv=$cfg['policy_version']??null;$manifest=$cfg['legal_document_sha256']??null;
 if(($cfg['legal_documents_approved']??false)!==true||!mraLegalVersion($cv)||!mraLegalVersion($pv)||!is_array($manifest)||!in_array($lang,['ru','en','zh'],true))throw new RuntimeException('Legal release not approved');
 $all=[];
 foreach(['ru','en','zh'] as $l){
  $all[$l]=[
   'consent'=>mraLegalPage($root,$l,'consent',$cv,$manifest[$l]['consent']??null),
   'privacy'=>mraLegalPage($root,$l,'privacy',$pv,$manifest[$l]['privacy']??null)
  ];
 }
 $consent=$all[$lang]['consent'];$policy=$all[$lang]['privacy'];
 $fingerprint=hash('sha256',implode("\n",['MRA-LEGAL-V2',$lang,$cv,$pv,$consent['sha256'],$policy['sha256'],$consent['text']]));
 return ['consent_version'=>$cv,'policy_version'=>$pv,'consent_text'=>$consent['text'],'fingerprint'=>$fingerprint];
}
function mraConsentParagraphs(string $text):string{
 return implode('',array_map(static fn(string $p):string=>'<p>'.htmlspecialchars($p,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8').'</p>',explode("\n\n",$text)));
}
