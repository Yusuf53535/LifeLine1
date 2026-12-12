// Bunlar oyun dengesi değerleridir; gerçek tıbbi risk oranları değildir.
const BIRTH_SUPPORT_BALANCE={ordinary:.03,cousin:.07,distant:.045};
const BIRTH_SUPPORT_TYPES=[
 {id:'hearing',name:'İşitme engeli',support:'İşitme desteği ve erişilebilir iletişim'},
 {id:'vision',name:'Görme engeli',support:'Görme desteği ve erişilebilir eğitim materyalleri'},
 {id:'mobility',name:'Hareket engeli',support:'Hareket desteği ve erişilebilir yaşam alanı'},
 {id:'development',name:'Gelişimsel engellilik',support:'Bireysel gelişim ve eğitim desteği'}
];
function relativeMarriageRole(person){
 const source=person?.from!=null?(S.people||[]).find(p=>p.id===person.from):null;
 return person?.kinshipRole||source?.kinshipRole||source?.role||person?.role||'';
}
function allowedMarriageRelative(person){return /^(Kuzen|Uzak kuzen|Uzak akraba)$/i.test(relativeMarriageRole(person))}
function marriageKinshipAllowed(person){return !relationshipFamily({...person,kinshipRole:relativeMarriageRole(person)})||allowedMarriageRelative(person)}
function romanceKinshipAllowed(person){
 if(!marriageKinshipAllowed(person))return false;
 if(/^Kuzen$/i.test(relativeMarriageRole(person)))return datingAgeAllowed(S.age,relationshipAge(person));
 return !allowedMarriageRelative(person)||(S.age>=18&&relationshipAge(person)>=18);
}
function ensureCousins(){
 if(!S||S.cousinsGenerated)return;
 S.cousinsGenerated=true;
 if((S.people||[]).some(p=>p.role==='Kuzen'))return;
 for(let i=0;i<2;i++){
  const f=rnd(0,1),age=Math.max(0,S.age+rnd(-4,4));
  const q=Pn('Kuzen',FN(f)+' '+SN(),f,age,rnd(40,65));
  q.kinshipRole='Kuzen';q.familyBranch=i?'Baba tarafı':'Anne tarafı';S.people.push(q);
 }
}
function proposeRelativeMarriage(person){
 if(!S||S.dead||S.partner||S.married||S.age<20||person.dead||relationshipAge(person)<18||!allowedMarriageRelative(person)||!okG(person.f)||!S.people.includes(person)||person.marriageProposalYear===S.age)return;
 person.marriageProposalYear=S.age;
 if(S.p<400000)return modal('Evlenme teklifi','Düğün için '+TL(400000)+' gerekiyor.',OK);
 if(person.b<60&&Math.random()>=Math.max(.05,person.b/100)){
  person.b=cl(person.b-3);line(person.n+' evlilik teklifine hazır olmadığını söyledi.','bad');queueLifeSave();pgDraw();return;
 }
 const life=S,age=S.age;
 const finish=protectedAssets=>()=>{
  if(S!==life||S.dead||S.age!==age||S.partner||S.married||S.p<400000||person.dead||!S.people.includes(person))return;
  S.partner={n:person.n,pa:relationshipAge(person),f:person.f,b:person.b,from:person.id,kinshipRole:relativeMarriageRole(person),personalityTraits:ensurePartnerPersonality(person).slice()};
  finishMarriage(S,S.partner,protectedAssets,400000);rememberRelationship(S.partner,'relationship','Evlendiniz.',5);queueLifeSave();
 };
 modal('Evlilik şartları',person.n+' ile evlilik · Akrabalık: '+relativeMarriageRole(person)+'\nDüğün: '+TL(400000),[
  {t:'Evlilik sözleşmesi yap',p:1,f:finish(true)},{t:'Standart paylaşım',f:finish(false)},{t:'Vazgeç'}
 ]);
 queueLifeSave();
}
function birthSupportChance(parent){
 const role=relativeMarriageRole(parent);
 return /^Kuzen$/i.test(role)?BIRTH_SUPPORT_BALANCE.cousin:/^(Uzak kuzen|Uzak akraba)$/i.test(role)?BIRTH_SUPPORT_BALANCE.distant:BIRTH_SUPPORT_BALANCE.ordinary;
}
function assignBirthSupport(child,parent){
 if(child.birthSupportChecked)return;
 child.birthSupportChecked=true;
 if(Math.random()>=birthSupportChance(parent))return;
 child.disability={id:R(BIRTH_SUPPORT_TYPES).id,congenital:true,supportYears:[],lastSupportAge:null};
}
function supportDetails(person){return person.disability&&BIRTH_SUPPORT_TYPES.find(t=>t.id===person.disability.id)}
function childSupportHtml(person){
 const type=supportDetails(person);if(!type)return '';
 return '<section class="partner-personality"><strong>Sağlık ve erişilebilirlik</strong><p>'+esc(type.name)+'</p><small>'+esc(type.support)+'</small></section>';
}
function supportPerson(person){
 const life=S,year=S.age,cost=Math.max(1,Math.round(1500*wm()));
 modal('Destek planı',person.n+' · '+supportDetails(person).support+'\nUzman ve erişilebilirlik desteği: '+TL(cost)+' · Yılda bir kez',[
  {t:'Destek planını uygula',p:1,f:()=>{
   if(S!==life||S.age!==year||S.dead||person.dead||!S.people.includes(person)||person.disability.lastSupportAge===year)return;
   if(S.p<cost)return modal('Destek planı','Yeterli paran yok. Birlikte zaman geçirme seçeneğini kullanabilirsin.',OK);
   S.p-=cost;person.disability.lastSupportAge=year;person.disability.supportYears.push(year);person.disability.supportYears=person.disability.supportYears.slice(-20);
   person.b=cl(person.b+5);rememberRelationship(person,'accessibility','Destek ve erişilebilirlik planını birlikte uyguladınız.',3);
   line(person.n+' için bakım ve erişilebilirlik planını uyguladın. (-'+TL(cost)+')','good');render();pgDraw();queueLifeSave();
  }},{t:'Vazgeç'}
 ]);
}
function kinshipAndSupportRows(person,partner){
 const rows=[];
 if(!partner&&allowedMarriageRelative(person)&&S.age>=18&&relationshipAge(person)>=18)rows.push({ic:'💍',t:'Evlenme teklif et',d:S.partner?'Önce mevcut ilişkin hakkında karar ver':S.age<20?'20 yaşından itibaren':TL(400000)+' · İkinizin de kabul etmesi gerekir',disabled:!!S.partner||person.dead||S.age<20||!okG(person.f)||person.marriageProposalYear===S.age,f:()=>proposeRelativeMarriage(person)});
 if(partner&&S.married&&allowedMarriageRelative(person)&&S.age>=18&&relationshipAge(person)>=18&&(person.f??!S.f)!==S.f)rows.push({ic:'👶',t:'Aile planlaması',d:'Çocuk sahibi olmayı dene · Sonuç kesin değil',disabled:S.kidYear===S.age||S.age>50,f:()=>{
  if(person!==S.partner||!S.married||S.dead||person.dead||S.age<18||relationshipAge(person)<18||S.kidYear===S.age)return;
  modal('Aile planlaması','Çocuk sahibi olmayı denemek ister misiniz? Doğumda engellilik ihtimali bulunur. Akraba ebeveynlerde oyun içi ihtimal daha yüksektir.',[{t:'Dene',p:1,f:()=>{if(person===S.partner&&S.married&&!S.dead&&!person.dead&&S.kidYear!==S.age){haveKid(person,true);queueLifeSave()}}},{t:'Vazgeç'}]);
 }});
 if(supportDetails(person)&&!person.dead&&['Oğul','Kız'].includes(person.role))rows.push({ic:'🤝',t:'Destek ve erişilebilirlik',d:supportDetails(person).support,disabled:person.disability.lastSupportAge===S.age,f:()=>supportPerson(person)});
 return rows;
}
const drawRelBeforeKinship=drawRel;drawRel=function(){ensureCousins();syncFormerPartners();return drawRelBeforeKinship()};
const archiveBeforeKinship=archiveFormerPartner;archiveFormerPartner=function(partner,married){
 const role=partner&&relativeMarriageRole(partner),person=archiveBeforeKinship(partner,married);
 if(person&&/^(Kuzen|Uzak kuzen|Uzak akraba)$/i.test(role))person.kinshipRole=role;return person;
};
const nameKidBeforeSupport=nameKid;nameKid=function(child,biological){
 if(biological&&supportDetails(child))line(child.n+' için doğum değerlendirmesi: '+supportDetails(child).name+'. '+supportDetails(child).support+' ihtiyacı var.','info');
 return nameKidBeforeSupport(child,biological);
};
const continueBeforeSupport=contAs;contAs=function(child){
 const life=S,disability=child.disability?JSON.parse(JSON.stringify(child.disability)):null;
 const result=continueBeforeSupport(child);if(S!==life&&disability){S.disability=disability;line('Destek ihtiyacın: '+supportDetails(S).support+'.','info');render();queueLifeSave()}return result;
};

function murderTargetPool(){
 syncFormerPartners();
 const unique=new Map();
 for(const p of [...(S.people||[]),...(S.cls||[])]){
  if(p.dead||['Oğul','Kız'].includes(p.role)||S.partner?.from===p.id)continue;
  const key=p.historyId!=null?'history:'+p.historyId:p.id!=null?'id:'+p.id:p;
  if(!unique.has(key))unique.set(key,p);
 }
 return [...unique.values()];
}
