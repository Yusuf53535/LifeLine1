// İsimli ortak, sermaye katılımı, rezerv, kâr payı ve ayrılma.
function partnershipContact(b){
 const p=b.partnership;if(!p)return null;
 return S.people.find(q=>q.id===p.personId&&q.n===p.name);
}
function ensureNamedPartnership(b){
 if(!b.share)return null;
 if(!b.partnership){
  const f=rnd(0,1),q=Pn("İş ortağı",FN(f)+" "+SN(),f,rnd(25,60),55);S.people.push(q);
  b.partnership={personId:q.id,name:q.n,investment:b.pPaid||Math.round(bizVal(b)*b.share),joined:S.age,joinedYears:b.yrs||0,f:q.f,pa:q.pa,reserve:0,trust:55};
 }
 const p=b.partnership;
 if(!partnershipContact(b)){
  const q=Pn("İş ortağı",p.name,p.f??0,Math.max(18,(p.pa||35)+Math.max(0,(b.yrs||0)-(p.joinedYears||0))),p.trust??50);
  S.people.push(q);p.personId=q.id;
 }
 return p;
}
function settlePartnershipNet(b,net){
 const share=Math.max(0,Math.min(.49,b.share||0));
 if(net>=0)return Math.round(net*share);
 const p=b.partnership;if(!p)return 0;
 const paid=Math.min(Math.round(-net*share),p.reserve||0);
 p.reserve=(p.reserve||0)-paid;
 if(paid)line(p.name+" zarar payını ortak rezervinden karşıladı. +"+TL(paid),"gold");
 return -paid;
}
function partnershipOffer(b,offer){
 const life=S,age=S.age;
 const amount=Math.round(bizVal(b)*offer.share/(1-offer.share));
 modal("Ortaklık teklifi",offer.n+" (Ortak adayı) işletmeye "+TL(amount)+" getirecek. Payı %"+Math.round(offer.share*100)+". Paranın %80’i işletme sermayesine, %20’si zarar rezervine gider. Banka hesabına ödeme yapılmaz.",[
 {t:"Anlaşmayı imzala",p:1,f:()=>{
  if(S!==life||S.age!==age||S.dead||S.biz!==b||b.share||b.partnershipExitYear>S.age)return;
  let q=offer.personId?S.people.find(p=>p.id===offer.personId&&!p.dead):null;
  if(offer.personId&&!q)return;
  if(!q){q=Pn("İş ortağı",offer.n,offer.f,offer.pa,55);S.people.push(q)}
  const reserve=Math.round(amount*.2);b.inv+=amount-reserve;b.share=offer.share;b.pPaid=amount;
  b.partnership={personId:q.id,name:q.n,investment:amount,joined:S.age,joinedYears:b.yrs||0,f:q.f,pa:q.pa,reserve,trust:cl(q.b??55)};
  delete b.partnershipOffers;
  line(q.n+" işletmenin %"+Math.round(offer.share*100)+" ortağı oldu.","gold");refreshPartnership();
 }},{t:"Vazgeç"}
 ]);
}
function partnershipBuyoutCost(b){
 const p=ensureNamedPartnership(b);if(!p)return 0;
 const floor=p.investment*Math.max(.5,1-Math.max(0,p.joinedYears!=null?(b.yrs||0)-p.joinedYears:S.age-p.joined)*.08);
 return Math.round(Math.max(floor,bizVal(b)*b.share)*1.1);
}
function closePartnership(b){
 const p=b.partnership,q=partnershipContact(b);
 if(q&&q.role==="İş ortağı")q.role=q.friend?"Arkadaş":"Eski iş ortağı";
 b.share=0;b.pPaid=0;
 // Remaining reserve becomes fully owned working capital.
 if(p?.reserve)b.inv+=p.reserve;
 delete b.partnership;b.partnershipExitYear=S.age+2;
}
function refreshPartnership(){render();drawOcc();pgDraw();queueLifeSave()}
function partnershipMenu(b){
 const life=S;
 pgOpen(()=>{
  if(S!==life||S.biz!==b)return {title:"ORTAKLIK",rows:[]};
  const p=ensureNamedPartnership(b);
  if(!p){
   if(b.partnershipExitYear>S.age)return {title:"ORTAKLIK",rows:[{ic:"🕒",t:"Yeni ortak için bekle",d:"Bir sonraki görüşme "+b.partnershipExitYear+" yaşında",disabled:true}]};
   if(!b.partnershipOffers||b.partnershipOffers.age!==S.age){
    const familiar=S.people.find(q=>!q.dead&&q.pa>=18&&q.b>=50&&!q.historyId&&q.role==="Arkadaş");
    const offers=[.15,.3,.45].map((share,i)=>{
     if(i===0&&familiar)return {n:familiar.n,f:familiar.f,pa:familiar.pa,personId:familiar.id,share};
     const f=rnd(0,1);return {n:FN(f)+" "+SN(),f,pa:rnd(25,55),share};
    });
    b.partnershipOffers={age:S.age,offers};
   }
   return {title:"ORTAKLIK",rows:b.partnershipOffers.offers.map(o=>({ic:"🤝",t:esc(o.n),d:"Pay %"+Math.round(o.share*100)+" · Katılım "+TL(Math.round(bizVal(b)*o.share/(1-o.share))),f:()=>partnershipOffer(b,o)}))};
  }
  const buy=partnershipBuyoutCost(b),rows=[
   {ic:"🤝",t:esc(p.name)+" · %"+Math.round(b.share*100),d:"Güven %"+p.trust+" · Zarar rezervi "+TL(p.reserve||0),f:()=>{const q=partnershipContact(b);if(q)openRelationshipPerson(q)}},
   {ic:"💬",t:"Ortakla plan yap",d:p.meetingAge===S.age?"Bu yıl görüştünüz":"Güven ve çalışan morali artar · Yılda bir",disabled:p.meetingAge===S.age,f:()=>{
    if(S.biz!==b||b.partnership!==p||p.meetingAge===S.age)return;
    p.meetingAge=S.age;p.trust=cl(p.trust+5);b.mor=cl((b.mor??60)+2);
    const q=partnershipContact(b);if(q)q.b=cl(q.b+3);refreshPartnership();
   }},
   {ic:"🛟",t:"Ortak rezervi",d:"Zararın ortak payı, bu rezerv bitene kadar karşılanır.",disabled:true},
   {ic:"🏷️",t:"Ortağın payını satın al",d:TL(buy),f:()=>modal("Ortaklıktan çıkar",p.name+" payını "+TL(buy)+" karşılığında alacaksın.",[
    {t:"Payını al",f:()=>{
     if(S.biz!==b||b.partnership!==p)return;
     const price=partnershipBuyoutCost(b);if(S.p<price)return modal("Ortaklık","Bakiyen yeterli değil.",OK);
     S.p-=price;closePartnership(b);line("İşletmenin tamamı yeniden sana ait.","gold");refreshPartnership();
    }},{t:"Vazgeç"}
   ])},
   {ic:"🚪",t:"Kendi payını ortağına sat",d:TL(Math.round(bizVal(b)*(1-b.share))-(b.loan||0))+" net · İşletmeden ayrılırsın",f:()=>modal("Payını sat","İşletmeyi "+p.name+" yönetecek. Borçlar satış bedelinden düşülür.",[
    {t:"Payımı sat",f:()=>{
     if(S.biz!==b||b.partnership!==p)return;
     const value=Math.round(bizVal(b)*(1-b.share))-(b.loan||0);
     S.p+=value;const q=partnershipContact(b);if(q&&q.role==="İş ortağı")q.role="Eski iş ortağı";
     S.biz=null;PG=[];pgDraw();line("İşletmedeki payını "+TL(value)+" karşılığında devrettin.");render();queueLifeSave();
    }},{t:"Vazgeç"}
   ])}
  ];return {title:"ORTAKLIK",rows};
 });
}
function annualPartnershipDecision(b){
 const p=ensureNamedPartnership(b);if(!p||p.decisionAge===S.age||Math.random()>.24)return;
 p.decisionAge=S.age;
 const q=partnershipContact(b);
 if(q?.dead){line(p.name+" hayatını kaybetti. Hissesi mirasçıları adına ortaklıkta kaldı.");return}
 const life=S,fee=Math.round(b.inv*.015);
 queueLifeChoice("Ortakla anlaşmazlık",p.name+" büyümek istiyor. Sen işletmenin mevcut masraflarından endişelisin.",[
  {t:"Küçük bir deneme yap",run:()=>{
   if(S.p<fee)return "Deneme bütçen yok. Planı ertelediniz.";
   S.p-=fee;p.trust=cl(p.trust+4);businessManagementState(b).nextRevenue=(businessManagementState(b).nextRevenue||0)+.03;
   return "Ölçülü bir denemeye "+TL(fee)+" ayırdınız.";
  }},
  {t:"Riski anlatıp ertele",run:()=>{p.trust=cl(p.trust-3);return "Bu yıl büyümediniz. Ortağın biraz hayal kırıklığına uğradı."}},
  {t:"Kararı tek başıma veririm",run:()=>{p.trust=cl(p.trust-12);b.mor=cl((b.mor??60)-4);if(q)q.b=cl(q.b-7);return "Kararın uygulandı, ortaklıkta güven azaldı."}}
 ],()=>S===life&&S.biz===b&&b.partnership===p);
}
const pgOpenBeforePartnership=pgOpen;
pgOpen=function(builder){return pgOpenBeforePartnership(()=>{
 const page=builder(),b=S?.biz;
 if(b&&page.title===b.n&&page.rows){
  page.rows=page.rows.filter(r=>!/^(?:Ortağın payını (?:al|satın al)|Buy out your partner)$/.test(r.t));
  page.rows.push({ic:"🤝",t:"Ortaklık",d:b.share?"Ortak payı %"+Math.round(b.share*100):"Sermaye ortağı bul",f:()=>partnershipMenu(b)});
 }
 return page;
})};
const bizYearBeforePartnership=bizYear;
bizYear=function(b){
 const settled=b.lastSettlementAge;
 const result=bizYearBeforePartnership(b);
 if(S.biz===b&&b.lastSettlementAge!==settled)annualPartnershipDecision(b);
 return result;
};
