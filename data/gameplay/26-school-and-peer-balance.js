// Tanışılan okul/iş arkadaşlarının çoğu nötr, az bir kısmı iyi veya kötüdür.
function peerStartingBond(){const roll=Math.random();return roll<.15?rnd(5,25):roll<.3?rnd(65,85):rnd(45,65)}

// Kurgusal seçim ve ülke yönetimi simülasyonu.
function presidencyState(){
 return S.presidency??={support:38,economy:55,treasury:55,tax:25,relations:65,policy:"Dengeli",war:false};
}
function presidencyEligible(){
 return !S.dead&&S.age>=35&&!S.uni&&!(S.jail>0)&&!S.job&&!S.biz;
}
const specialCareerRow=ROWS.find(row=>row[1]==="Özel Kariyerler");
spec=function(){
 pgOpen(()=>({title:"ÖZEL KARİYERLER",rows:[
  {ic:"🏛️",t:"Cumhurbaşkanlığı",d:"Aday ol, kampanya yürüt ve seçime gir",f:openPresidency}
 ]}));
};
if(specialCareerRow)specialCareerRow[3]=spec;
function openPresidency(){
 if(S.job?.president)return presidentOffice();
 pgOpen(()=>{
  const state=presidencyState();
  return {title:"CUMHURBAŞKANLIĞI",intro:'<div class="sports-stats"><b>Halk desteği %'+state.support+'</b><p>Adaylık için 35 yaşını doldurmalı, işinden ayrılmış olmalı ve aktif bir işletme yönetmemelisin.</p></div>',rows:[
   {ic:"📣",t:"Meydan buluşması",d:"Yılda bir · Halk desteği +8",f:()=>campaignPresidency(8,"Meydan buluşması")},
   {ic:"🎙️",t:"Açık oturum",d:"Yılda bir · Destek zekâya göre değişir",f:()=>campaignPresidency(S.z>=60?11:4,"Açık oturum")},
   {ic:"🗳️",t:"Seçime gir",d:"Yılda bir · Kazanma ihtimali halk desteğine bağlı",f:runPresidencyElection}
  ]};
 });
}
function campaignPresidency(gain,title){
 const state=presidencyState();
 if(!presidencyEligible()||state.campaignAge===S.age)return modal(title,"Adaylık koşullarını karşılamalısın. Kampanya yılda bir kez yapılabilir.",[{t:"Kapat",p:1}]);
 state.campaignAge=S.age;state.support=cl(state.support+gain);
 render();pgDraw();modal(title,"Halk desteğin %"+state.support+" oldu.",[{t:"Kapat",p:1}]);
}
function runPresidencyElection(){
 const life=S,state=presidencyState();
 if(!presidencyEligible()||state.electionAge===S.age)return modal("Seçim","Adaylık koşullarını karşılamalısın. Seçime yılda bir kez girebilirsin.",[{t:"Kapat",p:1}]);
 modal("Cumhurbaşkanlığı seçimi","Anket desteği %"+state.support+". Adaylığını kesinleştiriyor musun?",[
  {t:"Seçime gir",p:1,f:()=>{
   if(S!==life||!presidencyEligible()||state.electionAge===S.age)return;
   state.electionAge=S.age;
   const vote=Math.min(99,Math.max(1,state.support+rnd(-10,10)));
   if(vote>50){
    S.job={n:"Cumhurbaşkanı",s:Math.round(1800000*wm()),president:true};
    state.termEnd=S.age+5;S.perf=50;
    line("%"+vote+" oyla Cumhurbaşkanı seçildin.","gold");
    PG=[];render();drawOcc();presidentOffice();
   }else{
    line("Seçimde %"+vote+" oy aldın ve seçilemedin.","bad");
    render();pgDraw();
   }
   modal("Seçim sonucu",vote>50?"%"+vote+" oyla Cumhurbaşkanı seçildin.":"Oy oranın %"+vote+". Gelecek yıl tekrar aday olabilirsin.",[{t:"Kapat",p:1}]);
  }},{t:"Vazgeç"}
 ]);
}
const presidencyPolicies={
 "Dengeli":{growth:1,budget:0,support:0},
 "Kamu yatırımı":{growth:4,budget:-5,support:2},
 "Tasarruf":{growth:-2,budget:5,support:-2}
};
function presidentOffice(){
 const life=S,job=S.job;
 const valid=()=>S===life&&!S.dead&&S.job===job&&job?.president;
 const state=presidencyState();
 const decide=(title,description,options)=>modal(title,description,options.map(([t,applyDecision])=>({t,f:()=>{
  if(!valid())return;
  applyDecision();line(title+" · "+t,"gold");render();pgDraw();
 }})).concat([{t:"Vazgeç",p:1}]));
 pgOpen(()=>({title:"CUMHURBAŞKANLIĞI",jobDetails:true,
  intro:'<div class="sports-stats"><b>Görev süresi '+Math.max(0,state.termEnd-S.age)+' yıl</b><p>Destek %'+state.support+' · Ekonomi '+state.economy+'/100 · Hazine '+state.treasury+'/100</p><p>Diplomasi '+state.relations+'/100 · '+(state.war?'Çatışma sürüyor':'Barış dönemi')+'</p></div>',
  rows:[
   {ic:"🧾",t:"Vergi oranı",d:"Şu an %"+state.tax,f:()=>decide("Vergi oranı","Düşük vergi desteği, yüksek vergi hazineyi artırabilir.",[15,25,35,45].map(rate=>["%"+rate,()=>{state.tax=rate}]))},
   {ic:"📊",t:"Ekonomi politikası",d:state.policy,f:()=>decide("Ekonomi politikası","Kararın yıllık büyümeyi, hazineyi ve halk desteğini etkiler.",Object.keys(presidencyPolicies).map(policy=>[policy,()=>{state.policy=policy}]))},
   {ic:"🕊️",t:state.war?"Barış ilan et":"Savaş ilan et",d:state.war?"Çatışmayı sonlandır":"Kurgusal sınır krizi · Hazine ve diplomasiye maliyeti var",f:()=>{
    const wasAtWar=state.war;
    decide(wasAtWar?"Barış ilanı":"Savaş ilanı",wasAtWar?"Diplomatik görüşmeleri yeniden başlat.":"İlan, yıllık bütçe ve diplomasi puanlarını düşürür.",[
     [wasAtWar?"Barışı onayla":"İlanı onayla",()=>{
      if(state.war===wasAtWar)state.war=!wasAtWar;
     }]
    ]);
   }}
  ]}));
}
const jobWorkBeforePresidency=jobWork;
jobWork=function(){if(S.job?.president){PG=[];return presidentOffice()}return jobWorkBeforePresidency()};
const nextYearBeforePresidency=nextYear;
nextYear=function(){
 const life=S,age=S?.age,result=nextYearBeforePresidency();
 if(S!==life||!S||S.dead||S.age<=age||!S.job?.president)return result;
 const state=presidencyState(),policy=presidencyPolicies[state.policy]||presidencyPolicies.Dengeli,tax=(state.tax-25)/5;
 state.economy=cl(state.economy+policy.growth-Math.max(0,tax)-(state.war?3:0));
 state.treasury=cl(state.treasury+policy.budget+tax-(state.war?8:0));
 state.support=cl(state.support+policy.support-tax+(state.economy>=60?2:0)-(state.war?4:0));
 state.relations=cl(state.relations+(state.war?-7:2));
 line("Yönetim yılı · Destek %"+state.support+" · Ekonomi "+state.economy+"/100 · Hazine "+state.treasury+"/100","gold");
 if(S.age>=state.termEnd){
  S.job=null;PG=[];state.war=false;drawOcc();pgDraw();
  queueResultNotice("Görev süresi doldu","Beş yıllık dönemin sona erdi. Özel Kariyerler'den tekrar aday olabilirsin.");
 }
 render();
 return result;
};
$("next").onclick=nextYear;
