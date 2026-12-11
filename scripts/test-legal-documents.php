<?php
declare(strict_types=1);
// Synthetic documents only. No database or real personal data required.
require dirname(__DIR__).'/site/api/legal-documents.php';
$root=sys_get_temp_dir().'/mra-legal-'.bin2hex(random_bytes(8));
$cfg=['legal_documents_approved'=>true,'consent_version'=>'test-01','policy_version'=>'test-02','legal_document_sha256'=>[]];
$original=[];$passed=0;
function expectReject(callable $fn,string $label):void{
 global $passed;
 try{$fn();}catch(RuntimeException $e){echo "PASS $label\n";$passed++;return;}
 throw new RuntimeException("Expected rejection: ".$label);
}
function expectTrue(bool $condition,string $label):void{
 global $passed;
 if(!$condition)throw new RuntimeException("Assertion failed: ".$label);
 echo "PASS $label\n";$passed++;
}
function replaceFixture(string $lang,string $kind,string $html,bool $rehash):void{
 global $root,$cfg;
 file_put_contents("$root/$lang/$kind/index.html",$html);
 if($rehash)$cfg['legal_document_sha256'][$lang][$kind]=hash('sha256',$html);
}
try{
 foreach(['ru','en','zh'] as $lang){
  foreach(['consent','privacy'] as $kind){
   mkdir("$root/$lang/$kind",0700,true);
   $version=$kind==='consent'?'test-01':'test-02';
   $sample=['ru'=>'Тест &amp; проверка','en'=>'Test &amp; review','zh'=>'测试 &amp; 审核'][$lang];
   $html='<meta name="mra-document-status" content="approved"><meta name="mra-document-version" content="'.$version.'">'.($kind==='consent'?'<div id="mra-consent-text"><p>'.$sample.'</p><p>Second paragraph &lt;literal&gt;</p></div>':'<p>Synthetic policy</p>');
   $original[$lang][$kind]=$html;replaceFixture($lang,$kind,$html,true);
  }
 }
 $a=mraLoadLegalDocuments($root,$cfg,'ru');
 expectTrue($a['consent_text']==="Тест & проверка\n\nSecond paragraph <literal>",'L01 exact canonical consent');
 expectTrue(mraConsentParagraphs($a['consent_text'])==='<p>Тест &amp; проверка</p><p>Second paragraph &lt;literal&gt;</p>','L02 escaped paragraph rendering');
 expectTrue($a['fingerprint']===mraLoadLegalDocuments($root,$cfg,'ru')['fingerprint'],'L03 stable fingerprint');
 expectTrue($a['fingerprint']!==mraLoadLegalDocuments($root,$cfg,'zh')['fingerprint'],'L04 language binding');
 $bad=$cfg;$bad['legal_documents_approved']=false;
 expectReject(fn()=>mraLoadLegalDocuments($root,$bad,'ru'),'L05 approval disabled');
 $bad=$cfg;unset($bad['legal_document_sha256']['zh']['privacy']);
 expectReject(fn()=>mraLoadLegalDocuments($root,$bad,'ru'),'L06 incomplete manifest');
 replaceFixture('zh','privacy',$original['zh']['privacy'].' ',false);
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L07 changed non-selected language fails closed');
 replaceFixture('zh','privacy',$original['zh']['privacy'],true);
 replaceFixture('en','consent',str_replace('content="approved"','content="draft"',$original['en']['consent']),true);
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L08 draft with matching hash still rejected');
 replaceFixture('en','consent',$original['en']['consent'],true);
 replaceFixture('ru','privacy',str_replace('test-02','wrong-02',$original['ru']['privacy']),true);
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L09 version mismatch');
 replaceFixture('ru','privacy',$original['ru']['privacy'],true);
 replaceFixture('ru','consent',str_replace('<p>Тест','<p><b>Тест',$original['ru']['consent']),true);
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L10 unexpected markup');
 replaceFixture('ru','consent',$original['ru']['consent'],true);
 replaceFixture('ru','consent',$original['ru']['consent'].'<div id="mra-consent-text"><p>Duplicate</p></div>',true);
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L11 duplicate consent block');
 replaceFixture('ru','consent',$original['ru']['consent'],true);
 replaceFixture('ru','privacy',$original['ru']['privacy'].'<p>New text</p>',true);
 expectTrue($a['fingerprint']!==mraLoadLegalDocuments($root,$cfg,'ru')['fingerprint'],'L12 policy revision changes session fingerprint');
 replaceFixture('ru','privacy',$original['ru']['privacy'],true);
 unlink("$root/en/consent/index.html");
 expectReject(fn()=>mraLoadLegalDocuments($root,$cfg,'ru'),'L13 missing page');
 replaceFixture('en','consent',$original['en']['consent'],true);
 echo "PASS $passed legal-document tests\n";
}finally{
 foreach(['ru','en','zh'] as $l){foreach(['consent','privacy'] as $k){@unlink("$root/$l/$k/index.html");@rmdir("$root/$l/$k");}@rmdir("$root/$l");}@rmdir($root);
}
