// Çocukların kendi eğitim, ilişki ve göç kararları ile aile sırları.
function childProfile(person){return person.familyLife??={country:S.home,city:S.city}}
function independentChildOptions(person){
 const p=childProfile(person),options=[];
 if(!p.education&&person.pa>=18&&person.pa<25)options.push("education");
 if(p.education?.status==="studying"&&person.pa>=p.education.startAge+1)options.push("dropout");
 if(p.romance!=="Evli"&&person.pa>=21)options.push("marriage");
 if(person.pa>=20)options.push("migration");
 if(person.pa>=18&&(!p.job||p.job!=="Emekli"))options.push("work");
 return options;
}
function childDecision(person,kind){
 if(person.dead||person.pa<18||!S.people.includes(person)||!["Oğul","Kız"].includes(person.role)||!independentChildOptions(person).includes(kind))return;
 const p=childProfile(person);
 let text;
 if(kind==="education"){
  const d=R(DEPTS);
  p.education={id:d.id,name:d.n,status:"studying",startAge:person.pa,endAge:person.pa+4};
  delete p.job;text=person.n+" "+d.n+" bölümünü seçti. Kararı sana sormadan verdi.";
 }else if(kind==="dropout"){
  if(p.education?.status!=="studying")return;
  p.education.status="dropped";p.job=R(independentFamilyJobs);
  text=person.n+" "+p.education.name+" bölümünü bırakıp "+p.job+" olarak çalışmaya karar verdi.";
 }else if(kind==="marriage"){
  p.spouseName??=FN(!person.f,p.country||S.home)+" "+SN(p.country||S.home);
  const spouse=Pn(person.f?"Damat":"Gelin",p.spouseName,person.f?0:1,Math.max(18,person.pa+rnd(-2,4)),45);
  spouse.childId=person.id;S.people.push(spouse);p.spouseId=spouse.id;
  p.romance="Evli";text=person.n+" "+p.spouseName+" ile evlendi. Seçimini senin onayına bağlamadı.";
 }else if(kind==="migration"){
  const places=Object.keys(CD).filter(c=>c!==(p.country||S.home));if(!places.length)return;
  p.country=R(places);p.city=R(CD[p.country].cities);
  text=person.n+" "+p.city+" ("+p.country+") şehrine taşındı. Artık daha uzakta yaşayacak.";
 }else{
  const choices=independentFamilyJobs.filter(n=>n!==p.job);
  p.job=R(choices);text=person.n+" kendi isteğiyle "+p.job+" işine geçti.";
 }
 p.lastDecision=person.pa;person.independentDecisions=(person.independentDecisions||0)+1;
 const life=S,age=S.age,fee=Math.round(12000*wm()),valid=()=>S===life&&S.age===age&&!person.dead&&S.people.includes(person);
 queueLifeChoice("Çocuğunun kararı",text,[
  {t:"Kararını destekle",p:1,run:()=>{person.b=cl(person.b+7);rememberRelationship(person,"child-support","Bağımsız kararına destek oldun.",5);apply({m:2});return person.n+" kararına saygı duymana sevindi."}},
  {t:"Masraflarına katkıda bulun",run:()=>{
   if(S.p<fee)return "Destek için "+TL(fee)+" gerekiyor. Bütçen yetmedi.";
   S.p-=fee;person.b=cl(person.b+10);return person.n+" için "+TL(fee)+" destek verdin.";
  }},
  {t:"Kaygılarımı anlat",run:()=>{person.b=cl(person.b+2);lifePlan().stress=cl(lifePlan().stress+3);return "Birbirinizi dinlediniz. "+person.n+" kararını korudu."}},
  {t:"Karşı çık ve baskı yap",run:()=>{
   person.b=cl(person.b-12);rememberRelationship(person,"child-pressure","Yetişkinlik kararına baskı yaptın.",-8);apply({m:-3});
   return person.n+" baskına tepki gösterdi. Yetişkin çocuğunun kararını değiştiremedin.";
  }}
 ],valid);
}
function annualChildDecisions(){
 const kids=(S.people||[]).filter(p=>!p.dead&&["Oğul","Kız"].includes(p.role)&&p.pa>=18);
 for(const person of kids){
  const p=childProfile(person),e=p.education;
  if(e?.status==="studying"&&person.pa>=e.endAge){
   e.status="graduated";p.degree=e.name;
   line(person.n+" "+e.name+" bölümünden mezun oldu.","good");
  }
 }
 if(S.age-(S.lastChildDecisionAge??-10)<2)return false;
 const eligible=kids.filter(p=>p.pa-(childProfile(p).lastDecision??-10)>=(childProfile(p).education?.status==="studying"?1:4)&&independentChildOptions(p).length);
 if(!eligible.length||Math.random()>.28)return false;
 const person=R(eligible),options=independentChildOptions(person);
 const kind=preferChildOption(person,options);
 S.lastChildDecisionAge=S.age;childDecision(person,kind);return true;
}
function revealFamilySecret(kind){
 const secrets=S.familySecrets??=[];
 if(secrets.some(s=>s.kind===kind))return false;
 const life=S,age=S.age,parents=S.people.filter(p=>p.role==="Anne"||p.role==="Baba");
 if(!parents.length)return false;
 const record={kind,age,public:false};secrets.push(record);
 let text,person;
 if(kind==="sibling"){
  const f=rnd(0,1);person=Pn("Üvey kardeş",FN(f)+" "+SN(),f,Math.max(18,S.age+rnd(-7,7)),35);
  person.hiddenSibling=true;S.people.push(person);record.personId=person.id;
  text="Eski aile evraklarında "+person.n+" adında bir üvey kardeşin olduğunu öğrendin. Artık onunla iletişim kurabilirsin.";
 }else if(kind==="adopted"){
  S.adoptedOrigin=true;text="Bir aile mektubundan evlat edinildiğini öğrendin. Seni büyüten ailen bunu yıllardır saklamış.";
 }else if(kind==="debt"){
  person=R(parents.filter(p=>!p.dead));if(!person){secrets.pop();return false}
  record.personId=person.id;record.amount=Math.round(45000*wm());
  text=person.n+" ailesinden sakladığı "+TL(record.amount)+" borcu olduğunu itiraf etti.";
 }else{
  person=R(parents);record.personId=person.id;
  text=person.n+" ile ailenin bir kolunun yıllardır görüşmediğini anlatan mektuplar buldun. Mesele, sana anlatılan küçük tartışmadan büyükmüş.";
 }
 const valid=()=>S===life&&S.age===age&&(!person||!person.dead||kind==="letters")&&S.familySecrets.includes(record);
 const support=kind==="debt"?{t:"Borcu kapat",run:()=>{
  if(S.p<record.amount)return "Bu borcu kapatabilecek bakiyen yok.";
  S.p-=record.amount;record.settled=true;person.b=cl(person.b+12);return person.n+" borcunu senin desteğinle kapattı.";
 }}:{t:kind==="sibling"?"Kardeşimle tanış":"Aile geçmişini araştır",run:()=>{
  if(person&&!person.dead)person.b=cl(person.b+9);
  record.explored=true;apply({z:2,m:2});return "Aile geçmişinin eksik bir parçasını öğrendin.";
 }};
 queueLifeChoice("Aile sırrı",text,[
  support,
  {t:"Açıkça konuş ama özel tut",run:()=>{
   record.private=true;for(const p of parents)if(!p.dead)p.b=cl(p.b+3);
   apply({m:-2});return "Konuşmak zor geldi. Sırrı başka insanlarla paylaşmadın.";
  }},
  {t:"Aileyle paylaş",run:()=>{
   record.public=true;for(const p of parents)if(!p.dead)p.b=cl(p.b-5);
   apply({honor:2,m:-3});return "Aile artık biliyor. Saklayan kişilerle aranız gerildi.";
  }}
 ],valid);
 return true;
}
function annualFamilySecret(){
 if(S.age<18||S.age-(S.lastFamilySecretAge??-10)<6||Math.random()>=.12)return;
 const kinds=["sibling","adopted","debt","letters"].filter(k=>!(S.familySecrets||[]).some(r=>r.kind===k));
 if(kinds.length&&revealFamilySecret(R(kinds)))S.lastFamilySecretAge=S.age;
}
const yearBeforeFamilyStories=nextYear;
nextYear=function(){
 const life=S,age=S?.age,result=yearBeforeFamilyStories();
 if(S===life&&S&&!S.dead&&S.age>age&&S.jail<=0){if(!annualChildDecisions())annualFamilySecret();render();queueLifeSave()}
 return result;
};
const continueBeforeChildChoices=contAs;
contAs=function(child){
 const profile=child.familyLife?JSON.parse(JSON.stringify(child.familyLife)):null,life=S;
 const spouse=profile?.spouseId?S.people.find(p=>p.id===profile.spouseId):null;
 const result=continueBeforeChildChoices(child);
 if(S===life||!profile)return result;
 if(profile.country&&CD[profile.country]){
  S.home=profile.country;HOME=S.home;S.city=profile.city||R(CD[S.home].cities);
  S.loc={ctry:S.home,city:S.city};S.housingRequired=S.age>=18;
 }
 if(profile.romance==="Evli"&&profile.spouseName&&!spouse?.dead){S.partner={n:profile.spouseName,f:spouse?.f??!S.f,pa:spouse?.pa??S.age,b:spouse?.b??55};S.married=true}
 const e=profile.education;
 if(e){
  S.uni=e.status==="studying"&&S.age<e.endAge;S.grad=e.status==="graduated";
  S.dept=S.uni||S.grad?e.id:null;S.deptN=S.uni||S.grad?e.name:null;
  if(S.uni){S.uniEnd=e.endAge;S.gpa=60;S.job=null;mkClass()}
  else{S.cls=[];if(S.grad)recordCompletedDegree(e.id,e.name);else if(!profile.job)S.job=null}
 }
 render();queueLifeSave();return result;
};
