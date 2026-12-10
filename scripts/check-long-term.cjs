const vm=require("node:vm");
const {loadGame,root}=require("./check-game-data.cjs");
const {context}=loadGame(root,true);
vm.runInContext(`(()=>{
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let event,log=[];
 render=()=>{};drawOcc=()=>{};drawRel=()=>{};pgDraw=()=>{};queueLifeSave=()=>{};
 line=t=>log.push(t);check=()=>{};modal=()=>{};
 queueLifeChoice=(title,text,choices,guard)=>{event={title,text,choices,guard}};
 const life=(country="Türkiye")=>({name:"Test Kişi",age:30,f:0,p:1000000,m:60,h:70,z:60,g:60,gpa:60,honor:50,home:country,city:CD[country].cities[0],people:[],assets:[],cls:[],cw:[],dis:[],jail:0,seen:[],once:[]});
 S=life();const friend=Pn("Arkadaş","Ada Test",1,30,60);S.people=[friend];
 for(let i=0;i<5;i++){S.age++;rememberRelationship(friend,"support","Destek oldun.",6)}
 const high=relationshipTrust(friend);assert(high===80,"Olumlu anılar");
 rememberRelationship(friend,"support","Destek oldun.",6);assert(relationshipTrust(friend)===80,"Aynı anı iki kez");
 for(let i=0;i<20;i++){S.age++;rememberRelationship(friend,"chat","Konuştunuz.",1)}
 assert(relationMemory(friend).entries.length===12,"Sınırlı geçmiş");
 S=JSON.parse(JSON.stringify(S));assert(S.people[0].relationshipMemory.entries.length===12,"Kalıcı geçmiş");
 rememberRelationship(S.people[0],"betrayal","Gizli ilişkin ortaya çıktı.",-25);for(let i=0;i<20;i++){S.age++;rememberRelationship(S.people[0],"chat","Konuştunuz.",1)}assert(relationMemory(S.people[0]).milestones.some(e=>e.kind==="betrayal"),"Önemli anı korunmalı");
 S=life();const positive=Pn("Arkadaş","Efe Test",0,30,60);S.people=[positive];relationMemory(positive).trust=90;S.p=0;Math.random=()=>.4;requestRelationshipMoney(positive);assert(S.p>0,"Güven yardımı etkiler");
 S=life();const negative=Pn("Arkadaş","Efe Test",0,30,60);S.people=[negative];relationMemory(negative).trust=10;S.p=0;requestRelationshipMoney(negative);assert(S.p===0,"Düşük güven yardımı etkiler");
 S=life();S.partner={n:"Eski Test",pa:31,f:1,b:70};rememberRelationship(S.partner,"gift","Hediye verdin.",3);endPlayerRelationship();
 assert(S.formerPartners[0].relationshipMemory.entries.some(e=>e.kind==="gift"),"Eski partnere anı aktarımı");
 S=life();const a=Pn("Kız","A Test",1,8,60),b=Pn("Oğul","B Test",0,8,60);S.people=[a,b];
 upbringing(a).style="supportive";upbringing(b).style="strict";
 for(let i=0;i<3;i++){S.age++;a.pa++;b.pa++;annualUpbringing();annualUpbringing()}
 assert(a.upbringing.years===3&&a.upbringing.confidence===59&&b.upbringing.discipline===62,"Yıllık yetiştirme etkisi");
 assert(a.b>b.b&&relationshipTrust(a)>relationshipTrust(b),"Yetiştirme ve güven");
 a.pa=18;const frozen=a.upbringing.years;S.age++;annualUpbringing();assert(a.upbringing.years===frozen,"Yetişkinlikte tarz biter");
 S=life("Almanya");const publicCare=healthcareCost(20000),publicSchool=educationCost(5000),first=countryJobListings().map(j=>j.n).join("|");assert(first===countryJobListings().map(j=>j.n).join("|"),"İlanlar sayfa yenileyince değişmemeli");
 S=life("ABD");assert(healthcareCost(20000)>publicCare&&educationCost(5000)>publicSchool,"Ülke hizmet farkları");
 assert(Object.keys(CD).every(c=>COUNTRY_LIFE[c]),"Her ülkenin koşulları");
 function workingYears(count){
  S=life();S.job={n:"Muhasebeci",s:800000,ry:0};S.retirement={credits:[],claimed:false};
  for(let i=0;i<count;i++){S.age=18+i;recordEmploymentYear(800000);recordEmploymentYear(800000)}
 }
 workingYears(35);assert(pensionLedger().credits.length===35,"Tek katkı/yıl");
 S.age=65;const standard=pensionAward().annual;assert(claimPension(),"Normal emeklilik");const payout=pensionExpectedAnnual(),cash=S.p;
 payRetirementIncome();payRetirementIncome();assert(S.p===cash+payout,"Tek aylık/yıl");
 S.home="ABD";assert(pensionExpectedAnnual()===payout,"Göçle ücretsiz aylık artışı yok");
 S=JSON.parse(JSON.stringify(S));assert(pensionExpectedAnnual()===payout&&pensionLedger().credits.length===35,"Kalıcı emeklilik");
 workingYears(35);S.age=59;assert(!claimPension(),"Erken yaş sınırı");S.age=60;assert(claimPension(),"Erken emeklilik");
 assert(pensionExpectedAnnual()===Math.round(standard*.7),"Kalıcı erken kesinti");
 const earlyAmount=pensionExpectedAnnual();S.age=61;S.job={n:"Mühendis",s:1500000};recordEmploymentYear(1500000);assert(pensionExpectedAnnual()===0,"Çalışırken aylık durur");resumePension();assert(pensionExpectedAnnual()>=earlyAmount&&pensionLedger().earlyReduction>.29,"Yeni katkı ve kalıcı kesinti");
 S=life();S.age=65;S.p=0;payRetirementIncome();assert(S.p===0,"Katkısız otomatik aylık yok");
 S=life();S.age=70;S.hx={jobs:["Öğretmen"]};assert(pensionLedger().legacyGrant&&pensionExpectedAnnual()>0,"Önceki emekli aylığı korunmalı");
 S=life();S.job={n:"Öğretmen",s:480000,career:{years:9}};assert(pensionLedger().legacyYears===9&&pensionLedger().credits.every(c=>c.estimated),"Eski kayıt aktarımı");
 S=life("Almanya");S.job={n:"Öğretmen",s:960000};S.retirement={credits:Array.from({length:4},(_,i)=>({age:20+i,country:"Almanya",base:300000,social:1000})),claimed:false};
 markEmploymentExit("dismissed");S.job=null;const support=unemploymentExpectedAnnual(),before=S.p;assert(support>0,"İşsizlik hakkı");payRetirementIncome();payRetirementIncome();assert(S.p===before+support,"İşsizlik iki kez ödenmemeli");
 S.age++;payRetirementIncome();S.age++;const ended=S.p;payRetirementIncome();assert(S.p===ended,"İşsizlik süresi sınırı");
 S=life();S.job={n:"Kasiyer",s:400000};markEmploymentExit("resigned");S.job=null;assert(!unemploymentExpectedAnnual(),"İstifada otomatik destek yok");
 S=life();const file=openCrimeInvestigation("Eski soygun",2,5,2);S.age++;Math.random=()=>0;annualInvestigations();const evidence=file.evidence;annualInvestigations();assert(file.evidence===evidence&&event.guard(),"Yılda tek soruşturma adımı");
 S.age++;assert(!event.guard(),"Eski olay geçersiz olmalı");
 file.status="charged";file.evidence=70;presentInvestigation(file);Math.random=()=>.99;event.choices[1].run();assert(file.status==="acquitted","Dava sonucu");
 const admitted=openCrimeInvestigation("Başka soygun",3,7,2);admitted.status="charged";S.age++;presentInvestigation(admitted);event.choices[2].run();assert(admitted.status==="convicted"&&S.jail>=1,"Gecikmiş mahkumiyet");
 S=life();const cold=openCrimeInvestigation("Eski dosya",1,2,1);cold.status="cold";S.age+=7;Math.random=()=>0;annualInvestigations();assert(cold.status==="open","Dosya yeniden açılır");
 S=JSON.parse(JSON.stringify(S));assert(S.investigations[0].status==="open","Dosya kayıtta korunur");
 S=life();crime({t:"Test hırsızlığı",crime:{p:1,g:[10,20],j:[1,2]}});assert(S.investigations[0].status==="open"&&!S.jail,"Yakalanmayan suç kaydı");
 S=life();const victim=Pn("Arkadaş","Tanık Test",0,30,40);S.people=[victim];doKill(victim,false);assert(victim.dead&&S.investigations.some(c=>c.severity===3),"Şiddet suçunda açık dosya");
 console.log("İlişki belleği, yetiştirme, ülkeler, katkı ve erken emeklilik, işsizlik ve yıllar süren soruşturma kontrolleri geçti.");
})()`,context);
