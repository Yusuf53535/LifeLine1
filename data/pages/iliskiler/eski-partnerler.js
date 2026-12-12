function syncFormerPartners(){
 if(!S)return;
 const list=S.formerPartners||[];
 for(let i=0;i<list.length;i++){
  const ex=list[i],canonical=S.people.find(p=>p.id===ex.id&&p.historyId===ex.historyId);
  if(canonical)list[i]=canonical;
  else if(S.partner?.historyId!==ex.historyId)S.people.push(ex);
 }
}
// Eski partner kayıtları ve yeniden ilişki kurma.
function archiveFormerPartner(partner,married){
 if(!partner||partner.dead)return null;
 syncFormerPartners();
 const list=S.formerPartners??=[];
 const source=partner.from!=null?S.people.find(p=>p.id===partner.from):null;
 let person=list.find(p=>(partner.historyId&&p.historyId===partner.historyId)||(partner.from!=null&&p.id===partner.from));
 if(!person){
  person=source||Pn(married?"Eski eş":"Eski sevgili",partner.n,partner.f??!S.f,relationshipAge(partner),cl(partner.b||20));
  person.historyId=partner.historyId||(S.formerSequence=(S.formerSequence||0)+1);
  list.push(person);
 }
 Object.assign(person,{n:partner.n,f:partner.f??person.f,pa:relationshipAge(partner),b:cl(partner.b??person.b),role:married?"Eski eş":person.wasSpouse?"Eski eş":"Eski sevgili",wasSpouse:!!(married||person.wasSpouse),separatedAge:S.age,dead:false});
 if(partner.relationshipMemory)person.relationshipMemory=partner.relationshipMemory;
 partner.historyId=person.historyId;
 if(!S.people.includes(person))S.people.push(person);
 return person;
}
function formerPartnerRows(person){
 if(!person.historyId||person===S.partner||S.partner?.from===person.id)return [];
 const used=person.reconcileAge===S.age,life=S,age=S.age;
 return [{ic:"💞",t:"Yeniden birlikte ol",d:S.partner?"Önce mevcut ilişkini bitirmelisin":person.enemy?"Önce aranızdaki düşmanlığı bitir":person.b<50?"Önce aranızdaki ilişkiyi geliştir":used?"Bu yıl zaten teklif ettin":"İkinizin de kabul etmesi gerekiyor · Yılda bir kez",disabled:!!S.partner||person.enemy||person.dead||used||person.b<50||!datingAgeAllowed(S.age,relationshipAge(person)),f:()=>{
  if(S!==life||S.dead||S.age!==age||S.partner||person.enemy||person.dead||person.reconcileAge===S.age||person.b<50)return;
  person.reconcileAge=S.age;
  if(Math.random()<Math.max(.05,Math.min(.85,.15+person.b/140+(relationshipTrust(person)-50)/200))){
   rememberRelationship(person,"reconcile","İlişkinize yeniden şans verdiniz.",10);
   person.formerRole=person.role;person.role="Arkadaş";
   S.partner={n:person.n,f:person.f,pa:person.pa,b:cl(person.b),from:person.id,historyId:person.historyId,kinshipRole:person.kinshipRole||null,personalityTraits:ensurePartnerPersonality(person).slice(),personalityVersion:2};
   S.married=false;person.b=S.partner.b;apply({m:7});
   line(person.n+" ile yeniden birlikte oldunuz. Yeniden evlenmek için ayrıca evlenme teklif edebilirsin.","good");
  }else{person.b=cl(person.b-6);line(person.n+" yeniden ilişkiye başlamaya hazır olmadığını söyledi.","bad")}
  render();drawRel();pgDraw();queueLifeSave();
 }}];
}
const endBeforeFormer=endPlayerRelationship;
endPlayerRelationship=function(){if(S.partner)archiveFormerPartner(S.partner,S.married);return endBeforeFormer()};
const yearBeforeFormer=nextYear;
nextYear=function(){
 const life=S,partner=S?.partner,married=S?.married,age=S?.age;
 const result=yearBeforeFormer();
 if(S===life&&S&&!S.dead&&S.age>age){
  syncFormerPartners();
  if(partner&&!partner.dead&&S.partner!==partner&&(!S.partner||S.partner.n!==partner.n||S.partner.from!==partner.from))archiveFormerPartner(partner,married);
  for(const ex of S.formerPartners||[]){
   if(ex.dead)continue;
   if(!S.people.includes(ex)){
    const canonical=S.people.find(p=>p.id===ex.id&&p.historyId===ex.historyId);
    if(canonical)Object.assign(ex,canonical);else {ex.pa+=S.age-age;S.people.push(ex)}
   }
  }
 }
 return result;
};
const chooseBeforeFormer=choose;
choose=function(event){return chooseBeforeFormer({...event,c:event.c.map(option=>({...option,run:()=>{
 const partner=S.partner,married=S.married;
 option.run?.();
 if(partner&&!partner.dead&&!S.partner)archiveFormerPartner(partner,married);
}}))})};
const killedBeforeFormer=killed;
killed=function(person){
 if(person.partner&&S.partner){
  S.partner.dead=true;
  const source=S.people.find(p=>p.id===S.partner.from)||(S.formerPartners||[]).find(p=>p.historyId===S.partner.historyId);
  if(source){source.dead=true;source.died=S.age;}
 }
 return killedBeforeFormer(person);
};

const renderBeforeFormer=render;
render=function(){syncFormerPartners();return renderBeforeFormer()};

