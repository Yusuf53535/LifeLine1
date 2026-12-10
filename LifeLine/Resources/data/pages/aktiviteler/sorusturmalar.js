// Kurgusal suç dosyaları. Gerçek dava süreçleri veya ceza süreleri değildir.
function openCrimeInvestigation(label,minYears,maxYears,severity=1){
 const files=S.investigations??=[];
 let record=files.find(c=>c.label===label&&c.crimeAge===S.age&&c.status==="open");
 if(!record&&files.filter(c=>["open","cold","charged"].includes(c.status)).length>=30)record=files.find(c=>c.label===label&&["open","cold","charged"].includes(c.status));
 if(record){record.incidents++;record.evidence=cl(record.evidence+8);return record}
 record={id:S.investigationSequence=(S.investigationSequence||0)+1,label,crimeAge:S.age,country:S.home,minYears,maxYears,severity,status:"open",evidence:25+severity*7,incidents:1};
 files.push(record);
 // Only old, resolved records are pruned.
 const closed=files.filter(c=>["closed","acquitted","convicted"].includes(c.status));
 for(const c of closed.slice(0,Math.max(0,closed.length-20)))files.splice(files.indexOf(c),1);
 return record;
}
function convictInvestigation(record,years){
 record.status="convicted";record.resolvedAge=S.age;
 H().crimes++;H().jailY+=years;
 applyJailSentence(years,record.label+" dosyasında mahkûm oldun");
 for(const person of [S.partner,...S.people.filter(p=>["Anne","Baba","Oğul","Kız"].includes(p.role)&&p.pa>=12)].filter(p=>p&&!p.dead)){
  rememberRelationship(person,"conviction","Suç nedeniyle ceza alman aranızdaki güveni sarstı.",-8);
 }
}
function resolveInvestigation(record,defense){
 if(record.status!=="charged"||S.dead)return;
 let probability=Math.max(.15,Math.min(.9,record.evidence/100));
 if(defense==="lawyer")probability=Math.max(.1,probability-.2);
 if(defense==="admit"||Math.random()<probability){
  const sentence=defense==="admit"?Math.max(1,Math.round(record.minYears*.65)):rnd(record.minYears,record.maxYears);
  convictInvestigation(record,sentence);
  return record.label+" davası "+sentence+" yıl hapisle sonuçlandı.";
 }
 record.status="acquitted";record.resolvedAge=S.age;
 return record.label+" davasında yeterli kanıt bulunamadı. Beraat ettin.";
}
function presentInvestigation(record){
 const life=S,age=S.age,fee=Math.round(18000*record.severity*serviceCostIndex()),hearing=record.status==="charged";
 if(record.promptAge===S.age)return;
 record.promptAge=S.age;
 const valid=()=>S===life&&!S.dead&&S.age===age&&S.jail<=0&&S.investigations.includes(record)&&["open","charged"].includes(record.status);
 if(hearing){
  queueLifeChoice("Eski suçun mahkemede",record.label+" dosyası, olaydan "+(S.age-record.crimeAge)+" yıl sonra mahkemeye taşındı.",[
   {t:"Avukat tut",run:()=>{
    const hired=S.p>=fee;if(hired)S.p-=fee;
    return (hired?"Avukatın savunmanı hazırladı. ":"Avukat ücretin yetmedi. Davada kendin savunma yaptın. ")+resolveInvestigation(record,hired?"lawyer":"self");
   }},
   {t:"Kendi savunmamı yap",run:()=>resolveInvestigation(record,"self")},
   {t:"Sorumluluğu kabul et",run:()=>resolveInvestigation(record,"admit")}
  ],valid);
 }else{
  queueLifeChoice("Soruşturma sürüyor",record.label+" hakkında yeni bir tanık veya kayıt ortaya çıktı. Dosya hâlâ açık.",[
   {t:"Avukatla dosyayı değerlendir",run:()=>{
    if(S.p>=fee){S.p-=fee;record.evidence=cl(record.evidence-12);return "Avukatın tutarsız kayıtları tespit etti. Dosya açık kalıyor. Ücret "+TL(fee)+"."}
    return "Avukat ücreti için bakiyen yetmedi. Soruşturma devam ediyor.";
   }},
   {t:"Resmî görüşmeye katıl",run:()=>{
    const change=Math.random()<.45?-6:7;record.evidence=cl(record.evidence+change);
    lifePlan().stress=cl(lifePlan().stress+5);
    return change<0?"Görüşme bazı çelişkileri açıkladı.":"Görüşmeden sonra dosyadaki sorular arttı.";
   }},
   {t:"Gelişmeleri bekle",run:()=>{lifePlan().stress=cl(lifePlan().stress+3);return "Soruşturma bitmedi. Sonraki yıllarda tekrar karşına çıkabilir."}}
  ],valid);
 }
}
function annualInvestigations(){
 if(S.jail>0||S.dead)return;
 const files=S.investigations||[];
 for(const c of files){
  if(c.lastAge===S.age||S.age<=c.crimeAge)continue;c.lastAge=S.age;
  if(c.status==="cold"&&Math.random()<.04){c.status="open";c.evidence=cl(c.evidence+15);line(c.label+" dosyası yeni bir bilgiyle yeniden açıldı.","bad")}
  if(c.status!=="open")continue;
  if(Math.random()<.3)c.evidence=cl(c.evidence+rnd(5,15));
  if(c.evidence>=60)c.status="charged";
  else if(S.age-c.crimeAge>=6&&c.evidence<45&&Math.random()<.25){c.status="cold";line(c.label+" soruşturması sonuçsuz kaldı ve rafa kaldırıldı. Yeni bilgiyle açılabilir.")}
 }
 if(S.lastInvestigationPrompt===S.age)return;
 const active=files.filter(c=>c.crimeAge<S.age&&["open","charged"].includes(c.status)&&c.promptAge!==S.age);
 const selected=active.find(c=>c.status==="charged")||(Math.random()<.3?R(active):null);
 if(selected){S.lastInvestigationPrompt=S.age;presentInvestigation(selected)}
}
function openInvestigationFiles(){
 const labels={open:"Soruşturma açık",cold:"Rafa kaldırıldı",charged:"Dava açıldı",convicted:"Mahkûmiyet",acquitted:"Beraat",closed:"Kapandı"};
 pgOpen(()=>({title:"SUÇ DOSYALARI",rows:(S.investigations||[]).length?S.investigations.slice().reverse().map(c=>({
  ic:"📁",t:esc(c.label),d:c.crimeAge+" yaşında · "+labels[c.status]+" · "+c.country,disabled:true
 })):[{ic:"📁",t:"Kayıtlı dosya yok",d:"Yeni suçların soruşturmaları burada görünür.",disabled:true}]}));
}
const crimeActivities=ACTS.find(c=>c.items.some(it=>it.crime));
if(crimeActivities)crimeActivities.items.push({t:"Soruşturma dosyaları",a:14,special:"investigation-files",fx:{}});
const doActBeforeInvestigations=doAct;
doAct=function(it){
 if(it.special==="investigation-files")return openInvestigationFiles();
 return doActBeforeInvestigations(it);
};
const yearBeforeLongTerm=nextYear;
nextYear=function(){
 const life=S,age=S?.age,result=yearBeforeLongTerm();
 if(S===life&&S&&!S.dead&&S.age>age){
  if(S.jail<=0)annualUpbringing();
  annualInvestigations();render();queueLifeSave();
 }
 return result;
};
$("next").onclick=nextYear;
