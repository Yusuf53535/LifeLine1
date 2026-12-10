// Katkı yılları ve kazanca göre taşınabilir emeklilik.
function pensionLedger(){
 if(S.retirement){S.retirement.credits??=[];return S.retirement}
 const ledger=S.retirement={credits:[],claimed:false};
 // Older saves retained job names but lost their year-by-year contributions after retirement.
 if(S.age>=65&&!S.job&&S.hx?.jobs?.length){
  const country=S.home||"Türkiye";ledger.claimed=true;ledger.claimAge=S.age;ledger.legacyGrant=true;
  ledger.award={[country]:250000*(CD[country]?.w||1)};
 }

 const years=Math.min(Math.max(0,S.age-18),Math.max(0,Math.trunc(S.job?.career?.years||S.job?.ry||0)));
 if(years&&S.job){
  const country=careerCountry(),policy=countryLife(country),e=countryEconomy(country),social=ECON_PROFILES[country]?.social||0;
  if(social>0)for(let i=years;i>0;i--)ledger.credits.push({age:S.age-i,country,base:Math.max(0,Math.min(2000000,S.job.s/((CD[country]?.w||1)*e.wages))),social:0,estimated:true});
  ledger.legacyYears=ledger.credits.length;
 }
 return ledger;
}
function pensionPolicy(){
 const credits=pensionLedger().credits,counts={};
 for(const c of credits)counts[c.country]=(counts[c.country]||0)+1;
 const country=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]||S.home||"Türkiye";
 return {country,...countryLife(country)};
}
function recordEmploymentYear(gross){
 if(S.age<18||S.jail>0)return;
 const ledger=pensionLedger(),country=careerCountry(),e=countryEconomy(country),profile=ECON_PROFILES[country]||ECON_PROFILES["Türkiye"];
 delete S.unemployment;
 if(ledger.lastCreditAge===S.age)return;ledger.lastCreditAge=S.age;
 if(profile.social<=0)return;
 if(!ledger.credits.some(c=>c.age===S.age))ledger.credits.push({age:S.age,country,base:Math.max(0,Math.min(2000000,gross/((CD[country]?.w||1)*e.wages))),social:Math.round(gross*profile.social)});
}
function pensionAward(){
 const ledger=pensionLedger(),credits=ledger.credits,policy=pensionPolicy();
 const selected=credits.slice(-20);
 if(!selected.length)return {annual:0,years:0,policy,components:{}};
 const factor=Math.min(1,credits.length/35),components={};
 for(const c of selected)components[c.country]=(components[c.country]||0)+c.base*(CD[c.country]?.w||1)*countryLife(c.country).pension*factor/selected.length;
 const annual=Math.round(Object.entries(components).reduce((n,[country,base])=>n+base*countryEconomy(country).wages,0));
 return {annual,years:credits.length,policy,components};
}
function indexedPensionAmount(award){return Math.round(Object.entries(award||{}).reduce((n,[country,base])=>n+base*countryEconomy(country).wages,0))}
function pensionExpectedAnnual(){
 const ledger=pensionLedger();
 if(!ledger.claimed||S.job||S.jail>0)return 0;
 return indexedPensionAmount(ledger.award);
}
function claimPension(){
 const ledger=pensionLedger(),award=pensionAward(),policy=award.policy,early=Math.max(0,policy.retireAge-S.age);
 if(S.dead||S.jail>0||ledger.claimed||award.years<policy.minYears||S.age<policy.retireAge-5||early&&award.years<20)return false;
 const cut=1-Math.min(.5,early*.06);
 ledger.claimed=true;ledger.claimAge=S.age;ledger.earlyReduction=1-cut;
 ledger.award=Object.fromEntries(Object.entries(award.components).map(([country,base])=>[country,base*cut]));
 markEmploymentExit("retired");S.job=null;delete S.unemployment;
 line("Emekli oldun. Yıllık aylığın "+TL(pensionExpectedAnnual())+(early?" · Erken emeklilik kesintisi %"+Math.round((1-cut)*100):""),"gold");
 render();drawOcc();queueLifeSave();return true;
}
function markEmploymentExit(reason){
 if(!S.job)return;
 S.employmentExit={age:S.age,reason,country:careerCountry()};
 if(reason!=="dismissed"||pensionLedger().claimed)return;
 const country=careerCountry(),policy=countryLife(country),years=pensionLedger().credits.length;
 if(years<3||S.age-(S.lastUnemploymentStart??-20)<4)return;
 const net=salaryBreakdown(S.job.s,country).net;
 S.unemployment={country,startAge:S.age,annual:Math.round(Math.min(net*policy.benefit,120000*(CD[country]?.w||1)*countryEconomy(country).wages)),years:policy.benefitYears,paidYears:0};
 S.lastUnemploymentStart=S.age;
}
function unemploymentExpectedAnnual(){
 const u=S.unemployment;
 return !(S.jail>0)&&!S.job&&!pensionLedger().claimed&&u&&u.country===S.home&&u.paidYears<u.years&&S.age-u.startAge<u.years?u.annual:0;
}
function payRetirementIncome(){
 const ledger=pensionLedger();
 if(S.job||S.jail>0)return 0;
 if(ledger.paidAge===S.age)return 0;ledger.paidAge=S.age;
 const amount=pensionExpectedAnnual()||unemploymentExpectedAnnual();
 if(amount>0){
  S.p+=amount;
  if(ledger.claimed)line("Çalışma geçmişinden emekli aylığı: +"+TL(amount),"gold");
  else{S.unemployment.paidYears++;line("İşsizlik desteği: +"+TL(amount),"gold")}
 }
 return amount;
}
function resumePension(){
 const ledger=pensionLedger();if(!ledger.claimed||S.dead||S.jail>0)return;
 const recalculated=pensionAward(),factor=1-(ledger.earlyReduction||0);
 const improved=Object.fromEntries(Object.entries(recalculated.components).map(([country,base])=>[country,base*factor]));
 if(indexedPensionAmount(improved)>indexedPensionAmount(ledger.award))ledger.award=improved;
 markEmploymentExit("retired");S.job=null;render();drawOcc();pgDraw();queueLifeSave();
}
function openPensionMenu(){
 pgOpen(()=>{
  const ledger=pensionLedger(),award=pensionAward(),policy=award.policy,early=Math.max(0,policy.retireAge-S.age);
  const eligible=award.years>=policy.minYears&&S.age>=policy.retireAge-5&&(!early||award.years>=20);
  const annual=ledger.claimed?indexedPensionAmount(ledger.award):Math.round(award.annual*(1-Math.min(.5,early*.06)));
  const rows=[
   {ic:"👵",t:ledger.claimed?"Emeklisin":"Emeklilik hakların",d:award.years+" katkı yılı · Hesaba esas ülke "+policy.country,disabled:true},
   {ic:"🧾",t:"Tahmini yıllık aylık · "+TL(annual),d:ledger.claimed?"Çalışmaya dönersen ödeme durur. Hakların korunur.":"Son 20 katkı yılının kazancı esas alınır. Tam kariyer 35 yıldır.",disabled:true},
   {ic:"📅",t:policy.retireAge+" yaş / "+policy.minYears+" katkı yılı",d:"En fazla 5 yıl erken emeklilik · Her erken yıl için kalıcı %6 kesinti · En az 20 katkı yılı",disabled:true}
  ];
  if(ledger.legacyGrant)rows.push({ic:"📁",t:"Önceki emekli aylığın korundu",d:"Eski kayıtta yıl ve maaş ayrıntısı bulunmadığından mevcut aylık aktarıldı.",disabled:true});
  if(ledger.legacyYears)rows.push({ic:"📁",t:"Önceki kayıttan "+ledger.legacyYears+" çalışma yılı",d:"Kayıtlı kariyer süresi ve mevcut maaşla tahmini aktarım.",disabled:true});
  if(!ledger.claimed)rows.push({ic:"✅",t:"Emekli ol",d:eligible?"İşinden ayrılırsın · Yıllık "+TL(annual):"Yaş veya katkı yılı koşulunu tamamlamalısın",disabled:!eligible,f:()=>modal("Emekli ol","İşinden ayrılacak, yıllık "+TL(annual)+" aylık bağlatacaksın. Erken kesinti kalıcıdır.",[{t:"Emekli ol",f:claimPension},{t:"Vazgeç"}])});
  else if(S.job)rows.push({ic:"🔙",t:"Çalışmayı bırak ve aylığa dön",d:"Mevcut işinden ayrılırsın",f:()=>modal("Emekliliğe dön","Mevcut işinden ayrılmak istiyor musun?",[{t:"Ayrıl",f:resumePension},{t:"Vazgeç"}])});
  for(const [country,years] of Object.entries(ledger.credits.reduce((n,c)=>(n[c.country]=(n[c.country]||0)+1,n),{})))rows.push({ic:"🌍",t:country,d:years+" katkı yılı",disabled:true});
  return {title:"EMEKLİLİK",rows};
 });
}
ROWS.push(["👵","Emeklilik","Katkı yılların, aylığın ve erken emeklilik",openPensionMenu]);
const stageBeforePensions=stage;
stage=function(){
 if(S&&S.jail<=0&&!S.job&&!S.uni&&S.age>=18)return S.retirement?.claimed?"Emekli":S.age>=65?"Çalışmıyor":stageBeforePensions();
 return stageBeforePensions();
};
