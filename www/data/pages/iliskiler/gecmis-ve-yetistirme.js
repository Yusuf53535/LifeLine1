// İlişkilerde hatırlanan davranışlar ve çocuk yetiştirme.
function relationMemory(person){
 let source=person;
 if(S.partner===person&&person.from!=null)source=S.people.find(p=>p.id===person.from)||person;
 const current=S.partner&&(S.partner===person||person.id!=null&&S.partner.from===person.id)?S.partner:null;
 const memory=source.relationshipMemory||current?.relationshipMemory||{trust:50,entries:[],actions:{}};
 memory.milestones??=[];
 memory.actions??={};source.relationshipMemory=memory;
 if(current)current.relationshipMemory=memory;
 return memory;
}
function relationshipTrust(person){return relationMemory(person).trust}
function rememberRelationship(person,kind,text,trustDelta=0){
 if(!person)return;
 const memory=relationMemory(person),key=kind+"|"+S.age;
 if(memory.actions[key])return;
 memory.actions[key]=true;memory.trust=cl(memory.trust+trustDelta);
 const entry={age:S.age,kind,text,trust:trustDelta};
 memory.entries.unshift(entry);
 if(["betrayal","separation","reconcile","relationship","financial-support","child-pressure","child-support","conviction"].includes(kind)){memory.milestones.unshift(entry);memory.milestones.length=Math.min(24,memory.milestones.length)}
 memory.entries.length=Math.min(12,memory.entries.length);
 // Keep the annual guard bounded while entries retain the recent history.
 for(const k of Object.keys(memory.actions))if(Number(k.split("|").at(-1))<S.age-2)delete memory.actions[k];
}
function rememberRelationshipAction(person,kind,before){
 if(!Number.isFinite(before)||person.b===before)return;
 const positive=person.b>before;
 const names={chat:"Birlikte vakit geçirdiniz.",compliment:"Güzel sözlerinle destek oldun.",insult:"Kırıcı konuştun.",gift:"Hediye verdin.",date:"Birlikte randevuya çıktınız.",money:positive?"Maddi yardım konusunda anlaştınız.":"Maddi yardım talebin gerilim yarattı.","gift-money":"Maddi destek verdin.",enemy:positive?"Aranızdaki gerilimi azaltmaya çalıştın.":"Aranızdaki husumet büyüdü."};
 const text=names[kind];if(!text)return;
 rememberRelationship(person,kind,text,kind==="insult"?-10:positive?3:-3);
}
function relationshipMemoryRows(person){
 const memory=relationMemory(person);
 return [{ic:"📖",t:"Geçmişiniz",d:"Güven %"+memory.trust+" · "+(memory.entries[0]?.text||"Yeni anılar birlikte yaşadıkça oluşur."),f:()=>pgOpen(()=>({
  title:"İLİŞKİ GEÇMİŞİ",rows:[
   {ic:"🤝",t:esc(person.n),d:"Güven %"+memory.trust+" · Davranışların barışma ve yardım kararlarını etkiler.",disabled:true},
   ...[...new Map([...memory.milestones,...memory.entries].map(e=>[e.kind+"|"+e.age,e])).values()].sort((a,b)=>b.age-a.age).map(e=>({ic:e.trust>=0?"💛":"💔",t:e.age+" yaş",d:esc(e.text),disabled:true}))
  ]
 }))}];
}
function upbringing(person){
 return person.upbringing??={style:"balanced",confidence:50,discipline:50,independence:50,years:0};
}
function parentingRows(person){
 if(person.dead||!["Oğul","Kız"].includes(person.role)||person.pa>=18)return [];
 const names={balanced:"Dengeli",supportive:"Destekleyici",strict:"Katı",distant:"İlgisiz"};
 return [{ic:"🧒",t:"Yetiştirme tarzı",d:names[upbringing(person).style],f:()=>parentingMenu(person)}];
}
function parentingMenu(person){
 const life=S;
 pgOpen(()=>{
  if(S!==life||person.dead||person.pa>=18)return {title:"ÇOCUK YETİŞTİRME",rows:[]};
  const u=upbringing(person),rows=[{ic:"🧒",t:esc(person.n),d:person.pa<3?"Gelişim etkileri 3 yaşında başlar.":"Özgüven %"+u.confidence+" · Disiplin %"+u.discipline+" · Bağımsızlık %"+u.independence,disabled:true}];
  for(const [key,name,description] of [
   ["balanced","Dengeli","İletişim ve sınırlar birlikte gelişir."],
   ["supportive","Destekleyici","Bağ ve özgüven güçlenir. Disiplin daha yavaş gelişir."],
   ["strict","Katı","Disiplin hızla artar. Özgüven ve yakınlık zarar görebilir."],
   ["distant","İlgisiz","Çocuk daha bağımsız olur. Bağ ve disiplin zayıflar."]
  ])rows.push({ic:u.style===key?"✅":"👪",t:name,d:description,f:()=>{
   if(S!==life||person.dead||person.pa>=18)return;
   u.style=key;pgDraw();queueLifeSave();
  }});
  rows.push({ic:"🎓",t:"Yetişkinlikte etkisi",d:"Eğilimler bölüm ve iş kararlarını etkiler. Karar yine çocuğuna aittir.",disabled:true});
  return {title:"ÇOCUK YETİŞTİRME",rows};
 });
}
function annualUpbringing(){
 for(const child of S.people||[]){
  if(child.dead||!["Oğul","Kız"].includes(child.role)||child.pa<3||child.pa>=18)continue;
  const u=upbringing(child);if(u.lastAge===S.age)continue;u.lastAge=S.age;u.years++;
  const changes={balanced:[1,2,1,1],supportive:[3,1,2,2],strict:[-1,4,-2,-2],distant:[-2,-1,4,-3]}[u.style]||[1,2,1,1];
  u.confidence=cl(u.confidence+changes[0]);u.discipline=cl(u.discipline+changes[1]);u.independence=cl(u.independence+changes[2]);child.b=cl(child.b+changes[3]);
  if(u.years%3===0){
   const positive=u.style==="supportive"||u.style==="balanced";
   rememberRelationship(child,"upbringing",positive?"Çocukluğunda yanında oldun.":u.style==="strict"?"Kararlarına sıkı sınırlar koydun.":"Çocukluğunda senden yeterince ilgi görmedi.",positive?4:-5);
  }
 }
}
function preferChildOption(person,options){
 const u=upbringing(person);
 if(options.includes("education")&&Math.random()<Math.max(.2,Math.min(.85,.35+(u.confidence+u.discipline)/300-u.independence/500)))return "education";
 if(options.includes("dropout")&&Math.random()<(u.discipline<40?.25:.06))return "dropout";
 if(options.includes("migration")&&u.independence>=75&&Math.random()<.45)return "migration";
 const other=options.filter(k=>k!=="education"&&k!=="dropout");
 return other.length?R(other):R(options);
}
const archiveBeforeMemories=archiveFormerPartner;
archiveFormerPartner=function(partner,married){
 if(partner&&!partner.dead)rememberRelationship(partner,"separation",married?"Evliliğiniz sona erdi.":"İlişkiniz sona erdi.",-8);
 return archiveBeforeMemories(partner,married);
};
const continueBeforeUpbringing=contAs;
contAs=function(child){
 const development=child.upbringing?JSON.parse(JSON.stringify(child.upbringing)):null,life=S;
 const result=continueBeforeUpbringing(child);
 if(S!==life&&development){
  S.upbringing=development;
  S.m=cl(S.m+(development.confidence-50)*.1);
  if(S.job)S.perf=cl(S.perf+(development.discipline-50)*.15);
  render();
 }
 return result;
};
