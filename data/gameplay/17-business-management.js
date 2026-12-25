// İşletmeye özel kararlar ve kalıcı ama küçük kalite/rekabet etkileri.
function businessManagementState(b){
 return b.management||(b.management={quality:0,competition:1,reviews:[],actions:{}});
}
function businessFactor(b,kind){
 return b[kind+"Percent"]!=null?b[kind+"Percent"]/100:((kind==="wage"?[.8,1,1.3]:[.9,1,1.2])[b[kind]]??1);
}
function businessWage(b){return Math.round(29500*wm()*businessFactor(b,"wage"))}
function openBusinessSlider(b,kind){
 const life=S,wage=kind==="wage",title=wage?"Maaş politikası":"Fiyat stratejisi";
 modal(title,wage?"Çalışan başına brüt aylık maaş.":"Standart satış fiyatına göre fiyatı ayarla.",[
  {t:"Kaydet",p:1,f:()=>{if(S!==life||S.dead||S.biz!==b)return;b[kind+"Percent"]=Number(range.value);render();pgDraw()}},{t:"Vazgeç"}
 ]);
 const sheet=$("sheet"),output=document.createElement("output"),range=document.createElement("input");
 range.type="range";range.min=wage?"80":"85";range.max="130";range.step="1";
 range.value=String(Math.round(businessFactor(b,kind)*100));range.setAttribute("aria-label",title);range.style.width="100%";
 const show=()=>{output.textContent=wage?TL(Math.round(29500*wm()*Number(range.value)/100))+" / ay":"Baz fiyatın %"+range.value+"’i"};
 range.oninput=show;show();sheet.insertBefore(output,sheet.querySelector("button"));sheet.insertBefore(range,sheet.querySelector("button"));
}
const baseSupplier={name:"Mevcut tedarikçi",quality:60,cost:100};
function supplierTerms(deal){return "Kalite "+deal.quality+"/100 · Maliyet %"+deal.cost}
function openBusinessSuppliers(b){
 const life=S,valid=()=>S===life&&!S.dead&&S.biz===b;
 pgOpen(()=>{
  if(!valid())return {title:"TEDARİKÇİ ANLAŞMALARI",rows:[]};
  const current=b.supplier||baseSupplier,offers=b.supplierSearch?.age===S.age?b.supplierSearch.offers:[];
  return {title:"TEDARİKÇİ ANLAŞMALARI",rows:[
   {ic:"📦",t:current.name,d:supplierTerms(current),disabled:true},
   {ic:"🔎",t:"Yeni tedarikçi ara",d:"Yılda bir teklif listesi",disabled:!!offers.length,f:()=>{
    if(!valid()||b.supplierSearch?.age===S.age)return;
    b.supplierSearch={age:S.age,offers:[
     {name:"Yerel Toptan",quality:rnd(45,64),cost:rnd(78,93)},
     {name:"Anadolu Tedarik",quality:rnd(58,78),cost:rnd(91,106)},
     {name:"Usta Seçim",quality:rnd(75,94),cost:rnd(98,120)}
    ]};render();pgDraw();
   }},
   ...offers.map(deal=>({ic:"🚚",t:deal.name,d:supplierTerms(deal),disabled:b.supplier===deal||b.supplierSignedAge===S.age,f:()=>{
    modal(deal.name,supplierTerms(deal)+" · Mevcut anlaşma: "+supplierTerms(current),[
     {t:"Anlaşmayı imzala",p:1,f:()=>{
      if(!valid()||b.supplierSearch?.age!==S.age||b.supplierSignedAge===S.age)return;
      b.supplier=deal;b.supplierSignedAge=S.age;line(deal.name+" ile anlaşma imzaladın.","good");render();pgDraw();
     }},{t:"Vazgeç"}
    ]);
   }}))
  ]};
 });
}
function newStaffMember(){
 const f=Math.random()<.5?1:0;
 return {name:FN(f)+" "+SN(),year:S.age,f,ageAtHire:rnd(20,48)};
}
function staffContact(e){
 return e.contactId==null?null:S.people.find(q=>q.id===e.contactId&&q.n===e.name);
}
function businessStaff(b){
 const count=Math.max(0,Math.trunc(b.emp||0)),staff=b.staff??=[];
 while(staff.length<count)staff.push(newStaffMember());
 if(staff.length>count)for(const e of staff.splice(count))retireStaffContact(e);
 for(const e of staff){const q=staffContact(e);if(q&&q.role==="İş arkadaşı")q.role=q.friend?"Arkadaş":"Çalışan"}
 for(let i=0;i<staff.length;i++)if(staffContact(staff[i])?.dead)staff[i]=newStaffMember();
 return staff;
}
function meetStaff(b,e){
 if(!S||S.dead||S.biz!==b||!businessStaff(b).includes(e))return;
 let q=staffContact(e);
 if(!q){
  const first=e.name.split(" ")[0];
  const pools=Object.values(localNames);
  e.f??=pools.some(p=>p.f.includes(first))?1:pools.some(p=>p.m.includes(first))?0:rnd(0,1);
  const age=(e.ageAtHire??30)+Math.max(0,S.age-e.year);
  PID=Math.max(PID,...[...S.people,...(S.cls||[]),...(S.cw||[])].map(p=>Number(p.id)||0));
  q=Pn("Çalışan",e.name,e.f,age,rnd(35,60));
  e.contactId=q.id;S.people.push(q);queueLifeSave();
 }
 openRelationshipPerson(q);
}
function openBusinessStaff(b){
 const life=S;
 pgOpen(()=>({title:"ELEMANLAR",rows:S!==life||S.biz!==b?[]:businessStaff(b).length?businessStaff(b).map(e=>{
  const q=staffContact(e),person=q&&S.partner?.from===q.id?S.partner:q;
  return {ic:"👤",t:esc(e.name),d:"Brüt aylık maaş "+TL(businessWage(b))+" · Kıdem "+Math.max(0,S.age-e.year)+" yıl"+(person?" · İlişki %"+Math.round(person.b):" · Tanış"),bond:person?Math.round(person.b):undefined,f:()=>meetStaff(b,e)};
 }):[{ic:"👥",t:"Henüz çalışan yok",d:"İşletme ekranından eleman alabilirsin.",disabled:true}]}));
}
function annualBusinessDecision(b){
 const state=businessManagementState(b),stars=Math.max(1,Math.min(5,Math.round((b.rep||50)/25+1+(Math.random()-.5))));
 state.reviews.push({age:S.age,stars,text:stars>=4?'Hizmetten memnun kaldık, tekrar geleceğiz.':stars>=3?'Genel olarak iyi, bazı şeyler geliştirilebilir.':'Hizmet ve iletişim konusunda iyileştirme bekliyoruz.'});if(state.reviews.length>8)state.reviews.shift();
 if(Math.random()>=.35||!annualLifeFlag('business-decision'))return;
 const director=familyDirector(b);
 if(director){
  if(b.training[director.id]>=3||b.rep<65){
   b.rep=cl((b.rep??50)+3);state.competition=Math.min(3,state.competition+.25);
   line(director.n+' rakibe karşı hizmet kalitesini öne çıkardı. İtibar +3.','good');
  }else{
   state.competition=Math.min(3,state.competition+.5);
   line(director.n+' fiyatları değiştirmedi. Rekabet arttı.');
  }
  return;
 }
 const fee=Math.round(b.inv*.006);
 queueLifeChoice('İşletmende yeni bir rakip',b.n+' ile benzer bir işletme müşterilerine tanıtım yapıyor. Nasıl karşılık vereceksin?',[
 {t:'Kalite ve hizmeti öne çıkar',p:1,run:()=>{b.rep=cl((b.rep||50)+3);state.competition=Math.min(3,state.competition+.25);return 'Kaliteni anlatarak sadık müşterilerinle bağını güçlendirdin.'}},
 {t:'Küçük bir kampanya yap',run:()=>{if(S.p<fee)return 'Kampanya bütçen yok; mevcut hizmetine odaklandın.';S.p-=fee;state.competition=Math.max(0,state.competition-.5);return 'Kampanyan ilgi gördü. Maliyet: '+TL(fee)}},
 {t:'Mevcut plana devam et',run:()=>{state.competition=Math.min(3,state.competition+.5);return 'Rakibin bir miktar müşteri kazandı; rekabet baskısı arttı.'}}
 ],()=>S.biz===b);
}
const bizYearBeforeManagement=bizYear;
bizYear=function(b){b.ins=false;const state=businessManagementState(b);if(state.appliedAge!==S.age){state.appliedAge=S.age;b.mod=b.mod||{rev:0,exp:0};b.mod.rev=(b.mod.rev||0)+state.quality*.015-state.competition*.025+(state.nextRevenue||0);
 b.mod.exp=(b.mod.exp||0)+(state.nextCosts||0);state.nextRevenue=0;state.nextCosts=0;
 if(b.supplier){b.mod.rev+=(b.supplier.quality-60)*.002;b.mod.exp+=(b.supplier.cost-100)/100}}
 businessStaff(b);
 const result=bizYearBeforeManagement(b);businessStaff(b);if(S.biz===b&&!S.dead)annualBusinessDecision(b);return result};
const pgOpenBeforeBusinessManagement=pgOpen;
pgOpen=function(builder){return pgOpenBeforeBusinessManagement(()=>{
 const page=builder(),b=S.biz;
 if(!b||page.title!==b.n)return page;
 businessStaff(b);
 page.rows.unshift(
  {ic:"📦",t:"Tedarikçi anlaşması",d:supplierTerms(b.supplier||baseSupplier),f:()=>openBusinessSuppliers(b)},
  {ic:"👥",t:"Elemanlar",d:(b.emp||0)+" çalışan",f:()=>openBusinessStaff(b)}
 );
 page.rows.forEach(row=>row.cardClass=(row.cardClass||"")+" business-compact-row");
 return page;
})};

function retireStaffContact(e){
 const q=staffContact(e);
 if(q)q.role=q.friend?"Arkadaş":"Eski çalışan";
}
function chooseDismissal(b){
 pgOpen(()=>({title:"İşten çıkar",rows:S.biz!==b?[]:businessStaff(b).map(e=>({
  ic:"👤",t:esc(e.name),d:Math.max(0,S.age-e.year)+" yıl kıdem · "+TL(businessWage(b))+" / ay",
  f:()=>confirmDismissal(b,e)
 }))}));
}
function confirmDismissal(b,e){
 const life=S;
 modal("İşten çıkar",e.name+" işten çıkarılsın mı? İşletmenin itibarı 3, morali 8 puan düşer.",[
 {t:"İşten çıkar",f:()=>{
  if(S!==life||S.dead||S.biz!==b)return;
  const index=businessStaff(b).indexOf(e);if(index<0)return;
  retireStaffContact(e);b.staff.splice(index,1);b.emp=b.staff.length;
  b.rep=cl((b.rep??50)-3);b.mor=cl((b.mor??60)-8);
  line(e.name+" işten çıkarıldı.","bad");PG.pop();refreshStaffViews();
 }},{t:"Vazgeç"}]);
}
function refreshStaffViews(){
 render();drawOcc();pgDraw();
 if($("rls").classList.contains("on"))drawRel();
 queueLifeSave();
}
function staffRelationshipRows(original){
 const b=S.biz;if(!b)return [];
 const id=original===S.partner?original.from:original.id;
 const e=b.staff?.find(x=>x.contactId!=null&&x.contactId===id);
 if(!e)return [];
 const q=staffContact(e);if(!q||q.dead)return [];
 const rows=[];
 if(!q.friend&&!q.enemy&&original!==S.partner){
  const used=q.staffInviteAge===S.age;
  rows.push({ic:"🤝",t:"Arkadaş ol",d:used?"Bu yıl zaten teklif ettin":"Yakınlığınız arttıkça kabul etmesi kolaylaşır.",disabled:used,f:()=>{
   if(S.biz!==b||!b.staff.includes(e)||q.friend||q.staffInviteAge===S.age)return;
   q.staffInviteAge=S.age;
   if(Math.random()<.35+q.b*.006){q.friend=true;q.role="Arkadaş";q.b=cl(q.b+10);line(q.n+" ile arkadaş oldun.","good")}
   else line(q.n+" ilişkinizin iş sınırlarında kalmasını istedi.");
   refreshStaffViews();
  }});
 }
 rows.push({ic:"🧾",t:"İşten çıkar",d:b.n+" · Çalışanın işine son ver",f:()=>confirmDismissal(b,e)});
 return rows;
}
