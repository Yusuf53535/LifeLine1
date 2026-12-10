// Ülkelere ait oyun dengeleri. Katsayılar gerçek mevzuat veya canlı veri değildir.
const COUNTRY_LIFE_STYLES={
 public:{n:"Güçlü kamu desteği",patient:.25,tuition:.4,benefit:.36,benefitYears:2,jobs:.78,retireAge:65,minYears:15,pension:.5,w:2.5,cf:2},
 market:{n:"Yüksek özel hizmet gideri",patient:.85,tuition:1.6,benefit:.12,benefitYears:1,jobs:.88,retireAge:65,minYears:15,pension:.42,w:2.8,cf:2.2},
 balanced:{n:"Dengeli hizmet ve giderler",patient:.55,tuition:.75,benefit:.24,benefitYears:1,jobs:.76,retireAge:65,minYears:15,pension:.48,w:1.4,cf:1.3},
 emerging:{n:"Daha sınırlı destek",patient:.7,tuition:.85,benefit:.16,benefitYears:1,jobs:.66,retireAge:65,minYears:18,pension:.42,w:1.1,cf:1},
 basic:{n:"Düşük gider, düşük destek",patient:.9,tuition:.6,benefit:.08,benefitYears:1,jobs:.58,retireAge:65,minYears:20,pension:.38,w:.8,cf:.8}
};
const countryLifeGroups={
 public:"DE FR GB DK NO SE FI AT BE NL CH CA AU NZ IE IS",
 market:"US AE SG HK JP KR TW QA KW SA",
 balanced:"TR ES IT PT CZ SK PL EE HR RS HU RO GR IL MC AD",
 emerging:"BR MX AR CL CO CR PA UY CN MY TH ID PH VN IN KZ GE RU UA BO EC PE PY VE DO PR AW BS",
 basic:"AF AO BD BZ CD DJ DZ EG ET GT GY HT IQ IR JM JO KE LB MA MN NG NI NP PG PK SV SY TN UG WS ZA ZW"
};
const COUNTRY_LIFE={};
for(const [key,codes] of Object.entries(countryLifeGroups))for(const code of codes.split(" ")){
 const name=countryCodes[code];if(name&&CD[name])COUNTRY_LIFE[name]={...COUNTRY_LIFE_STYLES[key],key};
}
for(const country of Object.keys(CD)){
 COUNTRY_LIFE[country]??={...COUNTRY_LIFE_STYLES.balanced,key:"balanced"};
 // The original ten economies retain their existing wage and living cost ratios.
 if(!["Türkiye","ABD","İngiltere","Almanya","Fransa","İtalya","İspanya","Hollanda","Japonya","BAE"].includes(country)){
  CD[country].w=COUNTRY_LIFE[country].w;CD[country].cf=COUNTRY_LIFE[country].cf;
 }
}
function countryLife(country=(S&&S.home)||"Türkiye"){return COUNTRY_LIFE[country]||COUNTRY_LIFE_STYLES.balanced}
function serviceCostIndex(country=(S&&S.home)||"Türkiye"){
 if(!S)return (CD[country]||CD["Türkiye"]).cf;
 const e=countryEconomy(country);return (CD[country]||CD["Türkiye"]).cf*Math.min(e.prices,e.wages*1.3);
}
function healthcareCost(base){return Math.max(1,Math.round(base*serviceCostIndex()*countryLife().patient))}
function educationCost(base){return Math.max(1,Math.round(base*serviceCostIndex()*countryLife().tuition))}
function countryJobListings(){
 const eligible=JOBS.filter(ju),country=(S&&S.home)||"Türkiye",factor=countryLife(country).jobs;
 const offered=eligible.filter(j=>{
  let seed=0;for(const c of country+"|"+S.age+"|"+j.n)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
  return seed%100<factor*100;
 });
 return offered.length?offered:eligible.slice(0,1);
}
function openCountryLife(){
 pgOpen(()=>{
  const p=countryLife(),country=(S&&S.home)||"Türkiye",e=countryEconomy(country);
  return {title:"ÜLKEDE YAŞAM",rows:[
   {ic:FLAG[country]||"🌍",t:country,d:p.n,disabled:true},
   {ic:"🏥",t:"Tedavi giderleri",d:"Örnek yıllık takip: "+TL(healthcareCost(20000))+" · Kamu desteği fiyatlara yansır.",disabled:true},
   {ic:"🎓",t:"Üniversite",d:"Kayıt "+TL(educationCost(5000))+" · Yıllık öğrenim "+TL(educationCost(18000)),disabled:true},
   {ic:"💼",t:"İş fırsatları",d:"İlanlar her yıl yenilenir · İş piyasası katsayısı %"+Math.round(p.jobs*100),disabled:true},
   {ic:"🛟",t:"İşsizlik desteği",d:"Uygun iş kaybında önceki kazancın %"+Math.round(p.benefit*100)+" kadarı · En çok "+p.benefitYears+" yıl",disabled:true},
   {ic:"👵",t:"Emeklilik",d:p.retireAge+" yaş · En az "+p.minYears+" katkı yılı · Çalışılan ülkelere göre hak birikir.",f:openPensionMenu}
  ]};
 });
}
for(const category of ACTS)if(category.t==="Doktor")for(const item of category.items){
 if(!item.c)continue;const base=item.c;
 Object.defineProperty(item,"c",{get:()=>healthcareCost(base),enumerable:true,configurable:true});
}
const pgOpenBeforeCountryLife=pgOpen;
pgOpen=function(builder){return pgOpenBeforeCountryLife(()=>{
 const page=builder();
 if(["AKTİVİTELER","ACTIVITIES","İŞLER"].includes(page.title))page.rows.unshift({ic:"🌍",t:"Ülkede yaşam",d:(S.home||"Türkiye")+" · Hizmetler ve yaşam koşulları",f:openCountryLife});
 return page;
})};
