

function datingAgeAllowed(age,otherAge){
 return age>12&&otherAge>12&&(age>=18&&otherAge>=18||age<18&&otherAge<18&&Math.abs(age-otherAge)<=2);
}

let SNAP=[];
const _start=start;start=function(o){SNAP=[];LG=0;return _start(o)};
const _ny=nextYear;nextYear=function(){if(S&&!S.dead){SNAP.push({a:S.age,S:JSON.stringify(S),log:$("log").innerHTML});if(SNAP.length>12)SNAP.shift()}return _ny()};
function dm(){modal("Hayatın sona erdi",S.name+", "+S.age+" yaşında vefat etti.",deathBtns())}
$("tm").onclick=timeMachine;
let LANG=META.lang||"tr";
let LG=0;
function timeMachine(){
  if(!S)return;
  const b=[1,5,10].map(n=>{
    const t=S.age-n,sn=t<0?null:SNAP.find(x=>x.a===t);
    return{t:n+" yıl geri",sub:sn?t+" yaşına dön":"Yeterli geçmiş yok",f:()=>{
      if(!sn)return modal("Zaman makinesi","Bu kadar geriye gidecek geçmişin yok. Önce biraz daha yaşa.",[{t:"Tamam",p:1,f:()=>{if(S.dead)dm()}}]);
      S=JSON.parse(sn.S);$("log").innerHTML=sn.log;$("log").scrollTop=1e9;
      SNAP=SNAP.filter(x=>x.a<t);
      PG=[];$("pg").classList.remove("on");
      line("⏪ Zaman makinesiyle "+t+" yaşına döndün.","gold");render();
    }}});
  b.push({t:"Kapat",p:1,f:()=>{if(S.dead)dm()}});
  modal("⏪ Zaman makinesi","Geçmişe dön ve kararlarını değiştir.",b);
}
Object.assign(UPKEEP,{"Köy evi":6000,"Kırsal müstakil ev":9000,"Bahçeli müstakil ev":30000,"Dubleks":40000,"Rezidans dairesi":60000,"Deniz manzaralı yazlık":50000,"Çiftlik evi":90000,"Taş konak":150000,"Penthouse":200000,"Boğaz köşkü":350000});
const fmtU=u=>u.toLocaleString(LANG==="en"?"en-US":"tr-TR",{maximumFractionDigits:u<1?6:u<100?3:0});
const STOCKS=[
 {id:"mrb",ic:"🏦",n:"Lifera Bank",s:"LFB",b:85,d:.10,v:.30},
 {id:"ane",ic:"⚡",n:"Voltora Enerji",s:"VLT",b:120,d:.10,v:.28},
 {id:"egt",ic:"💻",n:"Pixora Teknoloji",s:"PXR",b:60,d:.12,v:.45},
 {id:"bhy",ic:"✈️",n:"Aerovia Havacılık",s:"ARV",b:210,d:.10,v:.38},
 {id:"trg",ic:"🌾",n:"Grainova Gıda",s:"GRN",b:45,d:.09,v:.22},
 {id:"lum",ic:"📡",n:"Lumora İletişim",s:"LMR",b:95,d:.09,v:.27},
 {id:"vel",ic:"🚗",n:"Veltrix Otomotiv",s:"VLX",b:180,d:.11,v:.40},
 {id:"med",ic:"🧬",n:"Medivora Sağlık",s:"MDV",b:135,d:.10,v:.32},
 {id:"har",ic:"🏗️",n:"Harvion Yapı",s:"HRV",b:75,d:.08,v:.34},
 {id:"orb",ic:"🚀",n:"Orbitera Uzay",s:"ORB",b:320,d:.13,v:.55},
 {id:"tek",ic:"🛒",n:"Tekvora Ticaret",s:"TKV",b:110,d:.09,v:.25},
 {id:"aqr",ic:"💧",n:"Aquarion Altyapı",s:"AQR",b:65,d:.07,v:.20}];
const FUNDS=[
 {id:"gold",ic:"🥇",n:"Altın (gram)",s:"XAU",b:6200,d:.08,v:.20},
 {id:"pp",ic:"💵",n:"Lifera Para Piyasası Fonu",s:"LPF",b:100,d:.12,v:.03},
 {id:"usd",ic:"💲",n:"Dolar",s:"USD",b:42,d:.05,v:.12},
 {id:"idx",ic:"📈",n:"Lifera Borsa Endeks Fonu",s:"LEF",b:1000,d:.10,v:.20},
 {id:"eur",ic:"💶",n:"Euro",s:"EUR",b:48,d:.04,v:.10},
 {id:"gbp",ic:"💷",n:"Sterlin",s:"GBP",b:56,d:.04,v:.12},
 {id:"silver",ic:"🥈",n:"Gümüş (gram)",s:"XAG",b:75,d:.07,v:.28},
 {id:"bond",ic:"📄",n:"Velora Tahvil Fonu",s:"VTF",b:100,d:.08,v:.07},
 {id:"techfund",ic:"💻",n:"Pixora Teknoloji Fonu",s:"PTF",b:250,d:.12,v:.35},
 {id:"mixfund",ic:"⚖️",n:"Novira Dengeli Fon",s:"NDF",b:150,d:.09,v:.14}];
const COINS=[
 {id:"btc",ic:"🪙",n:"LifeCoin",s:"LFC",b:4200000,d:.10,v:.75},
 {id:"eth",ic:"🔷",n:"EtherLife",s:"ETL",b:150000,d:.10,v:.85},
 {id:"sol",ic:"☀️",n:"Solarix",s:"SLX",b:7000,d:.10,v:1.0},
 {id:"doge",ic:"🐾",n:"PawCoin",s:"PAW",b:8,d:.05,v:1.3},
 {id:"nova",ic:"🌟",n:"NovaLife",s:"NVL",b:850,d:.09,v:.90},
 {id:"luna",ic:"🌙",n:"Lunora",s:"LNR",b:120,d:.08,v:1.05},
 {id:"pulse",ic:"💜",n:"PulseCoin",s:"PLS",b:35,d:.10,v:.95},
 {id:"orbit",ic:"🪐",n:"OrbitCoin",s:"OBC",b:2400,d:.10,v:.85},
 {id:"pixel",ic:"👾",n:"PixelLife",s:"PXL",b:4,d:.06,v:1.25},
 {id:"tide",ic:"🌊",n:"TideToken",s:"TDT",b:65,d:.08,v:1.10}];
const MK_ALL=[...STOCKS,...FUNDS,...COINS];
function initMkt(){
  if(!S)return;S.px=S.px||{};S.pxPrev=S.pxPrev||{};S.inv=S.inv||{};S.cost=S.cost||{};
  MK_ALL.forEach(m=>{
    if(!Number.isFinite(S.px[m.id])||S.px[m.id]<=0)S.px[m.id]=m.b*(.9+Math.random()*.2);
    if(!Number.isFinite(S.pxPrev[m.id])||S.pxPrev[m.id]<=0)S.pxPrev[m.id]=S.px[m.id];
    if(!Number.isFinite(S.inv[m.id]))S.inv[m.id]=0;
    if(!Number.isFinite(S.cost[m.id]))S.cost[m.id]=0;
  });
}
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
function updMarkets(){
  const ms=[];
  MK_ALL.forEach(m=>{
    const old=S.px[m.id];let r=m.d+m.v*gauss();r=Math.max(-.8,Math.min(3,r));
    S.pxPrev[m.id]=old;S.px[m.id]=Math.max(m.b*.01,old*(1+r));
    if((S.inv[m.id]||0)>0)ms.push(m.n+" "+(r>=0?"+":"")+Math.round(r*100)+"%");
  });
  let div=0;STOCKS.forEach(m=>{const u=S.inv[m.id]||0;if(u>0)div+=u*S.px[m.id]*.02});
  if(div>=1){S.p+=Math.round(div);ms.push("temettü +"+TL(Math.round(div)))}
  if(ms.length)line("Piyasalar: "+ms.join(", ")+".");
  render();
}
const _ny2=nextYear;nextYear=function(){const r=_ny2();if(S&&!S.dead&&S.px)updMarkets();return r};
const portVal=()=>{initMkt();return MK_ALL.reduce((t,m)=>t+(S.inv[m.id]||0)*S.px[m.id],0)};
const portCost=()=>MK_ALL.reduce((t,m)=>t+(S.cost[m.id]||0),0);
function financeCashflow(){
  const salary=S.job?salaryBreakdown(S.job.s).net:0,pension=pensionExpectedAnnual()+unemploymentExpectedAnnual();
  const fans=S.socialMedia&&S.socialMedia.lifefans,social=S.age>=18&&fans?lifeFansAnnualRevenue(fans,fans.followers):0;
  const rental=typeof propertyRent==="function"?(S.propertyUnits||[]).filter(u=>u.rented).reduce((sum,u)=>sum+(typeof tenantRent==="function"?tenantRent(u):propertyRent(u)),0):0;
  const income=Math.round((salary+pension+social+rental)/12),expenses=Math.round((S.age>=18?yearlyCost(true).t:0)/12);return{income,expenses,net:income-expenses,annualIncome:Math.round(salary+pension+social+rental)};
}
function financeDonut(flow){
  const total=flow.income+flow.expenses,share=total?flow.income/total*100:0;
  return '<section class="finance-summary"><div class="finance-summary-heading"><strong>Aylık nakit akışı</strong><small>Tahmini gelir ve gider</small></div><div class="finance-summary-body"><div class="finance-donut" role="img" aria-label="Gelir '+TL(flow.income)+', gider '+TL(flow.expenses)+'" style="background:'+(total?'conic-gradient(#58d4bd 0 '+share+'%,#ff8b9f '+share+'% 100%)':'#38334e')+'"><div><small>Aylık net</small><b class="'+(flow.net<0?'negative':'positive')+'">'+(flow.net>0?'+':'')+TL(flow.net)+'</b></div></div><div class="finance-legend"><div><span class="finance-dot income"></span><span>Gelir<b>'+TL(flow.income)+'</b></span></div><div><span class="finance-dot expense"></span><span>Gider<b>'+TL(flow.expenses)+'</b></span></div></div></div></section>';
}
function sellInvestmentPortfolio(){
  if(typeof sellAll==="function")return sellAll();
  initMkt();if(portVal()<=0)return modal("Portföy","Satacak yatırımın yok.",[{t:"Kapat",p:1}]);
  const life=S;modal("Tüm portföyü sat","Satış tutarı: "+TL(portVal()),[{t:"Hepsini sat",p:1,f:()=>{
    if(S!==life||S.dead)return;let total=0;MK_ALL.forEach(m=>{const units=S.inv[m.id]||0;if(units>0){total+=Math.round(units*S.px[m.id]);S.inv[m.id]=0;S.cost[m.id]=0}});S.p+=total;line("Tüm portföyünü sattın. (+"+TL(total)+")","gold");render();pgDraw();modal("Satış sonucu",TL(total)+" hesabına yatırıldı.",[{t:"Kapat",p:1}]);
  }},{t:"Vazgeç"}]);
}

function recordPortfolioPoint(){
  if(!S||!S.px)return;S.pfh=S.pfh||[];const point={y:S.age,v:Math.round(portVal()),c:Math.round(portCost())};
  const index=S.pfh.findIndex(p=>p.y===S.age);if(index>=0)S.pfh[index]=point;else S.pfh.push(point);S.pfh.sort((a,b)=>a.y-b.y);if(S.pfh.length>120)S.pfh=S.pfh.slice(-120);
}





let portfolioChartRange=1;

function updatePortfolioChart(range){
  if(![1,2,5,10].includes(range))return;
  const page=$("pg"),chart=page.querySelector(".portfolio-chart");if(!chart)return;
  const scroller=page.querySelector(".ol"),position=scroller?scroller.scrollTop:0;
  portfolioChartRange=range;chart.outerHTML=portfolioProfitChart(range);
  const selected=page.querySelector('[data-portfolio-range="'+range+'"]');if(selected)selected.focus({preventScroll:true});
  if(scroller)scroller.scrollTop=position;
}
document.addEventListener("click",e=>{const button=e.target.closest("[data-portfolio-range]");if(button)updatePortfolioChart(Number(button.dataset.portfolioRange))});



function trade(id,mode,msg,okc){
  initMkt();
  const m=MK_ALL.find(x=>x.id===id),px=S.px[id],hold=S.inv[id]||0,buy=mode!=="sell";
  const mn=1000,mx=Math.max(mn,Math.min(Math.floor(S.p/1000)*1000,2e9));
  const nice=v=>{if(v>=mx)return mx;const k=Math.pow(10,Math.max(0,String(Math.round(v)).length-2));return Math.min(mx,Math.max(mn,Math.round(v/k)*k))};
  const amtAt=v=>buy?(mx<=mn?mn:nice(mn*Math.pow(mx/mn,v/100))):Math.round(hold*px*v/100);
  const s=$("sheet");s.style.animation="none";void s.offsetWidth;s.style.animation="";
  const can=buy?S.p>=mn:hold>0;
  s.innerHTML=`<h2>${m.ic} ${m.n}</h2><p>Fiyat: ${TL(px)}
${hold>0?"Elinde: "+fmtU(hold)+" adet ("+TL(hold*px)+")":"Elinde yok"}${(S.cost[id]||0)>0?"\nMaliyet: "+TL(S.cost[id]):""}</p><div class="cgrid"><button id="tb" class="${buy?"on":""}">Al</button><button id="ts" class="${buy?"":"on"}">Sat</button></div>${can?`<div class="bet"><div class="bv" id="bv"></div><input type="range" id="br" min="${buy?0:1}" max="100" value="${buy?0:100}" aria-label="Miktar"><div class="bm"><span>${buy?TL(mn):"%1"}</span><span>${buy?TL(mx):"%100"}</span></div></div>`:`<p style="text-align:center;margin-top:10px">${buy?"Almak için en az "+TL(mn)+" gerekir.":"Satacak bir şeyin yok."}</p>`}<div class="cres" id="cres"></div>${can?`<button class="p" id="tok">${buy?"Satın al":"Sat"}</button>`:""}<button id="tx" style="margin-top:8px">Kapat</button>`;
  const br=$("br"),bv=$("bv");
  if(br){const upd=()=>{const v=+br.value,a=amtAt(v),u=buy?a/px:(v>=100?hold:hold*v/100);bv.textContent=TL(a)+" · "+fmtU(u)+" adet"};br.oninput=upd;upd()}
  const cr=$("cres");cr.textContent=msg||"";cr.style.color=okc?"var(--gold)":"var(--red)";
  $("tb").onclick=()=>trade(id,"buy");$("ts").onclick=()=>trade(id,"sell");
  $("tx").onclick=()=>$("modal").classList.remove("on");
  const okb=$("tok");
  if(okb)okb.onclick=()=>{
    const v=+br.value;
    if(buy){
      const a=amtAt(v);
      if(S.p<a||a<=0)return trade(id,mode,"Yeterli paran yok.",false);
      const u=a/px;S.p-=a;S.inv[id]=hold+u;S.cost[id]=(S.cost[id]||0)+a;
      const t=m.n+": "+fmtU(u)+" adet alındı. (-"+TL(a)+")";line(t,"good");render();if(STOCKS.some(stock=>stock.id===id)){pgDraw();modal(m.n,t,[{t:"Kapat",p:1}])}else trade(id,"buy",t,true);
    }else{
      const u=v>=100?hold:hold*v/100,a=Math.round(u*px),left=hold-u,basis=(S.cost[id]||0)*(hold>0?u/hold:0);
      S.p+=a;
      if(left<=1e-9){S.inv[id]=0;S.cost[id]=0}else{S.inv[id]=left;S.cost[id]=(S.cost[id]||0)-basis}
      const pl=a-basis,t=m.n+": "+fmtU(u)+" adet satıldı. (+"+TL(a)+", "+(pl>=0?"kâr +":"zarar -")+TL(Math.abs(pl))+")";
      line(t,pl>=0?"gold":"bad");render();trade(id,"sell",t,pl>=0);
    }};
  $("modal").classList.add("on");
}
ASSETS.unshift({ic:"📊",t:"Finans",d:"Gelir-gider, hisse, fon ve kripto",fin:1,items:[]});
let POP=null,NOPOP=false;
const _ln=line;line=function(t,c){_ln(t,c);if(POP)POP.push(t)};
function rp(f){return()=>{POP=[];try{f()}finally{const m=POP;POP=null;setTimeout(()=>{NOPOP=false},0);if(m.length&&!S.dead&&!NOPOP)setTimeout(()=>modal("Sonuç",m.join("\n"),[{t:"Tamam",p:1}]),0)}}}


/* ===== daha fazla ev ===== */
(()=>{
 const N=[["Kulübe",450000,{m:2},3000],["Karavan",600000,{m:2},4000],["Bungalov",2200000,{m:5},10000],["Bağ evi",3000000,{m:6},15000],["Dağ evi",4500000,{m:7},20000],["Taş yayla evi",5500000,{m:7},18000],["Loft",7500000,{m:9},22000],["Çatı katı",8000000,{m:9,g:1},25000],["Teras katlı daire",11000000,{m:11},35000],["Site içi villa",22000000,{m:13,g:1},90000],["Gökdelen dairesi",40000000,{m:14,g:2},120000],["Kayıkhane",55000000,{m:15,g:2},130000],["Malikâne",120000000,{m:17,g:2},280000],["Özel ada evi",400000000,{m:19,g:3},450000],["Kale",900000000,{m:20,g:3},700000]];
 const ev=ASSETS.find(c=>c.t==="Evler");
 N.forEach(([n,c,fx,u])=>{ev.items.push({n,c,fx});HOMES.push(n);UPKEEP[n]=u});
 ev.items.sort((a,b)=>a.c-b.c);
 ev.d="Kulübeden kaleye";
 ALLA.length=0;ASSETS.flatMap(c=>c.items).forEach(x=>ALLA.push(x));
})();

/* ===== v3: ülkeler, kuşaklar, soy ağacı ===== */
let HOME="Türkiye";
const CD={
 "Türkiye":{cities:CITY,w:1,cf:1,rent:18000,fare:5000,flag:"🇹🇷"},
 "ABD":{cities:["New York","Los Angeles","Chicago","Miami","Houston"],w:3.3,cf:2.6,rent:110000,fare:65000,flag:"🇺🇸"},
 "İngiltere":{cities:["Londra","Manchester","Edinburgh","Liverpool"],w:3.5,cf:2.9,rent:100000,fare:35000,flag:"🇬🇧"},
 "Almanya":{cities:["Berlin","Münih","Hamburg","Köln"],w:3.3,cf:2.6,rent:80000,fare:30000,flag:"🇩🇪"},
 "Fransa":{cities:["Paris","Lyon","Marsilya","Nice"],w:3,cf:2.5,rent:75000,fare:30000,flag:"🇫🇷"},
 "İtalya":{cities:["Roma","Milano","Napoli","Floransa"],w:2.4,cf:2,rent:50000,fare:28000,flag:"🇮🇹"},
 "İspanya":{cities:["Madrid","Barselona","Valensiya","Sevilla"],w:2.2,cf:1.9,rent:48000,fare:30000,flag:"🇪🇸"},
 "Hollanda":{cities:["Amsterdam","Rotterdam","Lahey"],w:3.4,cf:2.7,rent:95000,fare:30000,flag:"🇳🇱"},
 "Japonya":{cities:["Tokyo","Osaka","Kyoto"],w:2,cf:1.7,rent:65000,fare:75000,flag:"🇯🇵"},
 "BAE":{cities:["Dubai","Abu Dabi"],w:2.4,cf:1.6,rent:75000,fare:25000,flag:"🇦🇪"}};
Object.assign(CTR,{"Fransa":{c:"€",r:48},"İtalya":{c:"€",r:48},"İspanya":{c:"€",r:48},"Hollanda":{c:"€",r:48}});
Object.keys(CD).forEach(k=>{FLAG[k]=CD[k].flag});
const cdOf=()=>CD[(S&&S.home)||"Türkiye"]||CD["Türkiye"];
const wm=()=>cdOf().w*countryEconomy((S&&S.home)||"Türkiye").wages,CF=()=>cdOf().cf*priceIndex();
const ABR=()=>!!(S&&S.home&&S.home!=="Türkiye");
const EXAMN={"ABD":"SAT","İngiltere":"A-Level","Almanya":"Abitur","Fransa":"Baccalauréat","İtalya":"Maturità","İspanya":"EBAU","Hollanda":"Eindexamen","Japonya":"Giriş Sınavı","BAE":"EmSAT"};
const NMS={
 en:{m:["James","Oliver","William","Henry","Jack","Liam","Noah","Ethan","Lucas","Daniel","Michael","Thomas"],f:["Emma","Olivia","Sophia","Charlotte","Amelia","Emily","Grace","Chloe","Hannah","Lily","Sarah","Ella"],s:["Smith","Johnson","Brown","Taylor","Wilson","Davies","Miller","Clark","Walker","Hall","Young","Wright"]},
 de:{m:["Lukas","Felix","Jonas","Leon","Paul","Maximilian","Tim","Jan","Moritz","Stefan"],f:["Anna","Lena","Sophie","Laura","Marie","Julia","Hannah","Katharina","Lea","Clara"],s:["Müller","Schmidt","Schneider","Fischer","Weber","Meyer","Wagner","Becker","Hoffmann","Schulz"]},
 fr:{m:["Louis","Gabriel","Hugo","Lucas","Jules","Arthur","Théo","Antoine","Nicolas","Mathieu"],f:["Camille","Léa","Chloé","Manon","Emma","Inès","Julie","Clara","Sarah","Louise"],s:["Martin","Bernard","Dubois","Thomas","Robert","Richard","Petit","Durand","Moreau","Laurent"]},
 it:{m:["Luca","Marco","Matteo","Giuseppe","Alessandro","Francesco","Andrea","Davide","Lorenzo","Paolo"],f:["Giulia","Sofia","Chiara","Martina","Francesca","Valentina","Elena","Sara","Alice","Giorgia"],s:["Rossi","Russo","Ferrari","Esposito","Bianchi","Romano","Colombo","Ricci","Marino","Greco"]},
 es:{m:["Pablo","Carlos","Javier","Alejandro","Miguel","David","Sergio","Diego","Álvaro","Antonio"],f:["Lucía","María","Carmen","Laura","Paula","Sofía","Marta","Elena","Isabel","Ana"],s:["García","Martínez","López","Sánchez","Pérez","Gómez","Fernández","Ruiz","Díaz","Moreno"]},
 nl:{m:["Daan","Sem","Lars","Bram","Thijs","Jesse","Finn","Milan","Ruben","Sven"],f:["Emma","Sanne","Lotte","Fleur","Eva","Julia","Anouk","Noor","Iris","Lieke"],s:["Jansen","Bakker","Visser","Smit","Meijer","Mulder","Bos","Vos","Peters","Hendriks"]},
 jp:{m:["Haruto","Ren","Yuto","Sota","Kaito","Hiroshi","Takumi","Daiki"],f:["Yui","Hina","Sakura","Aoi","Rin","Mio","Yuna","Akari"],s:["Sato","Suzuki","Takahashi","Tanaka","Watanabe","Ito","Yamamoto","Nakamura","Kobayashi","Kato"]},
 ar:{m:["Mohammed","Ahmed","Khalid","Omar","Yusuf","Hamad","Saeed","Rashid","Ali","Zayed"],f:["Fatima","Aisha","Maryam","Noura","Layla","Salma","Hessa","Amal","Mariam","Reem"],s:["Al-Mansoori","Al-Hashimi","Al-Suwaidi","Al-Ketbi","Haddad","Nasser","Al-Falasi","Rahman","Khan","Al-Zaabi"]}};
const NMAP={"ABD":"en","İngiltere":"en","Almanya":"de","Fransa":"fr","İtalya":"it","İspanya":"es","Hollanda":"nl","Japonya":"jp","BAE":"ar"};
const countryCodes={"AF":"Afganistan","DZ":"Cezayir","AD":"Andorra","AO":"Angola","AR":"Arjantin","AW":"Aruba","AU":"Avustralya","AT":"Avusturya","BS":"Bahamalar","BD":"Bangladeş","BE":"Belçika","BZ":"Belize","BO":"Bolivya","BR":"Brezilya","CA":"Kanada","CL":"Şili","CN":"Çin","CO":"Kolombiya","CR":"Kosta Rika","HR":"Hırvatistan","CU":"Küba","CZ":"Çekya","DK":"Danimarka","DJ":"Cibuti","DO":"Dominik Cumhuriyeti","CD":"Demokratik Kongo Cumhuriyeti","EC":"Ekvador","EG":"Mısır","SV":"El Salvador","EE":"Estonya","ET":"Etiyopya","FI":"Finlandiya","GE":"Gürcistan","GR":"Yunanistan","GT":"Guatemala","GY":"Guyana","HT":"Haiti","HK":"Hong Kong","HU":"Macaristan","IN":"Hindistan","ID":"Endonezya","IR":"İran","IQ":"Irak","IE":"İrlanda","IL":"İsrail","JM":"Jamaika","JO":"Ürdün","KZ":"Kazakistan","KE":"Kenya","KW":"Kuveyt","LB":"Lübnan","MY":"Malezya","MX":"Meksika","MC":"Monako","MN":"Moğolistan","MA":"Fas","NP":"Nepal","NZ":"Yeni Zelanda","NI":"Nikaragua","NG":"Nijerya","NO":"Norveç","PK":"Pakistan","PA":"Panama","PG":"Papua Yeni Gine","PY":"Paraguay","PE":"Peru","PH":"Filipinler","PL":"Polonya","PT":"Portekiz","PR":"Porto Riko","QA":"Katar","RO":"Romanya","RU":"Rusya","WS":"Samoa","SA":"Suudi Arabistan","RS":"Sırbistan","SG":"Singapur","SK":"Slovakya","ZA":"Güney Afrika","KR":"Güney Kore","SE":"İsveç","CH":"İsviçre","SY":"Suriye","TW":"Tayvan","TH":"Tayland","TN":"Tunus","UG":"Uganda","UA":"Ukrayna","UY":"Uruguay","VE":"Venezuela","VN":"Vietnam","ZW":"Zimbabve","TR":"Türkiye","US":"ABD","GB":"İngiltere","DE":"Almanya","FR":"Fransa","IT":"İtalya","ES":"İspanya","NL":"Hollanda","JP":"Japonya","AE":"BAE"};
const localNames={"Türkiye":{m:MALE,f:FEM,s:SUR}};
for(const [country,key] of Object.entries(NMAP))localNames[country]={...NMS[key]};
for(const row of `TR|Alaz Ayaz Pars Tibet Bartu Ilgaz Sarp Dorukan Tamer Kıvanç Yaman Cihan Atlas Mertcan|İdil İpek Beste Gökçe Nehir İnci İklim Serra Melis Asel Aden Lidya|Ergin Yalçınkaya Sarıbaş Gökmen Işıksoy Korkut Türel Özgüven Bayındır Atalay Karahan Aksu Bozkurt Yücel Ural
US GB AU CA NZ BS JM GY BZ|Ethan Liam Mason Dylan Caleb Aaron Isaac Lucas Noah Owen Miles Julian Nathan Elliot Connor Wesley|Amelia Hazel Harper Grace Evelyn Chloe Maya Zoe Audrey Eleanor Violet Paige Lucy Isla Ruby Claire|Brooks Hayes Parker Reed Cooper Bennett Foster Morgan Collins Walker Mitchell Turner Bailey Carter Murphy Lewis
DE AT CH|Jonas Felix Moritz Lukas Tobias Florian Leon Elias|Leonie Hannah Greta Lena Johanna Klara Emilia Marie|Wagner Hoffmann Berger Baumann Weber Schmid Fischer Koch
FR MC BE|Hugo Jules Louis Théo Gabriel Arthur Raphaël Étienne|Camille Manon Zoé Léa Inès Juliette Amélie Margot|Moreau Petit Bernard Garnier Laurent Girard Fontaine Dubois
IT|Lorenzo Matteo Edoardo Federico Davide Tommaso Alessio Riccardo|Ginevra Chiara Aurora Vittoria Elisa Martina Bianca Arianna|Marino Greco Gallo Conti Costa Giordano Mancini Lombardi
ES AD AR BO CL CO CR CU DO EC SV GT MX NI PA PY PE PR UY VE|Mateo Andrés Diego Nicolás Javier Santiago Daniel Martín Tomás Felipe Rafael Pablo Sebastián Alejandro Emilio|Valentina Lucía Sofía Camila Martina Isabel Daniela Elena Gabriela Julia Clara Natalia Victoria Paula Adriana|García Fernández López Pérez Díaz Torres Romero Ruiz Navarro Rojas Morales Castro Vargas Gómez Molina Reyes Ortiz Herrera Mendoza Flores
NL AW|Bram Daan Thijs Sem Joris Luuk Sander Pieter|Sanne Lieke Femke Floor Lotte Noor Marit Eva|Bakker Visser Smit Meijer Bos Vos Mulder Dekker
JP|Itsuki Riku Minato Shota Yuki Naoki Takeru Hayato|Koharu Mei Hana Airi Nanami Saki Ayaka Kaori|Sasaki Matsumoto Inoue Kimura Shimizu Mori Abe Ikeda Fujita
AE QA KW SA JO IQ LB SY EG DZ MA TN|Omar Ali Sami Youssef Khaled Karim Hamza Hassan Ahmad Zaid Amin Faris|Lina Noor Amal Rana Salma Huda Farah Dalia Mariam Yasmin Rania Sara|Hassan Mansour Salem Nasser Khalil Abbas Hamdan Saleh Said Mahmoud
AO PT BR|João Paulo André Miguel Bruno Pedro Lucas Tiago Rafael Gabriel|Ana Júlia Sofia Mariana Beatriz Isabel Carolina Clara Luísa Helena|Silva Santos Ferreira Pereira Costa Rodrigues Oliveira Martins Sousa Almeida Gomes
CN HK TW SG|Wei Jun Hao Ming Jie Tao Jian Bo Chen Lei|Mei Fang Jing Yan Ling Xue Min Hui Lan Xin|Wang Li Zhang Chen Lin Huang Wu Liu Yang Zhou Xu Zhao
AF|Farid Ahmad Hamid Zahir Wahid Najib Jawad Latif|Laila Shabnam Soraya Maryam Zarmina Farzana Nasrin Mina|Ahmadi Rahimi Safi Noori Wardak Azizi Karimi Mohammadi
BD PK|Imran Hasan Arif Faisal Salman Adnan Bilal Tariq|Ayesha Fatima Sana Mariam Nadia Samina Sadia Zara|Khan Ahmed Rahman Ali Iqbal Hasan Malik Karim
HR RS|Marko Luka Ivan Nikola Filip Petar Stefan Milan|Ana Ivana Milica Sara Jelena Petra Nina Marija|Jovanović Petrović Kovačević Nikolić Marić Tomić Pavlović Ilić
CZ SK|Martin Adam Jakub Marek Tomáš Lukáš Michal Pavel|Eva Jana Anna Petra Lucia Martina Zuzana Veronika|Novák Kováč Horák Urban Polák Dvořák Král Černý
DK NO SE|Erik Emil Oscar Viktor Axel Oliver Elias Magnus|Ida Emma Nora Astrid Ingrid Alma Freja Ella|Berg Lind Dahl Lund Holm Strand Sand Vik
DJ|Hassan Abdi Ismail Aden Moussa Ali Omar Idris|Amina Safia Fadumo Hawa Fatouma Zahra Hibo Asma|Hassan Omar Ali Ahmed Aden Osman Mohamed Ibrahim
CD|Patrick Jean Christian Didier Alain Joseph Emmanuel Junior|Grâce Chantal Esther Mireille Ruth Nadine Marie Carine|Mbala Kabongo Tshibanda Ilunga Mbuyi Mutombo Kasongo Kalala
EE|Jaan Mart Tõnu Rasmus Karl Andres Siim Priit|Liis Maarja Kadi Annika Kadri Triin Laura Kaisa|Tamm Saar Sepp Kask Mägi Ilves Oja Rebane
ET|Abel Dawit Tesfaye Samuel Daniel Bereket Yared Henok|Hana Selam Tigist Meron Helen Eden Almaz Bethlehem|Bekele Alemu Tesfaye Tadesse Abebe Kebede Girma Desta
FI|Eero Juhani Onni Mikko Lauri Aapo Olli Antti|Aino Salla Helmi Elina Kaisa Venla Saara Emilia|Korhonen Virtanen Nieminen Mäkinen Laine Koskinen Salonen Heikkinen
GE|Giorgi Luka Nika Davit Levan Irakli Sandro Zurab|Nino Mariam Tamar Ana Ketevan Salome Natia Eka|Beridze Kapanadze Gelashvili Maisuradze Tsiklauri Lomidze Abashidze Kvaratskhelia
GR|Nikos Giorgos Kostas Dimitris Andreas Petros Yannis Stavros|Eleni Maria Sofia Katerina Georgia Anna Dimitra Ioanna|Pappas Papadopoulos Nikolaou Georgiou Antoniou Ioannou Dimitriou Christou
HT|Jean Pierre Junior Emmanuel Yves Michel Frantz Samuel|Marie Nadège Rose Esther Manoucheka Judith Ruth Fabienne|Joseph Pierre Charles Baptiste Louis Jean Étienne Paul
HU|Bence Ádám Gábor Máté Dániel Levente Balázs Márk|Anna Réka Eszter Zsófia Lili Luca Hanna Nóra|Nagy Kovács Tóth Szabó Horváth Varga Kiss Molnár
IN|Arjun Rahul Rohan Aditya Vikram Amit Dev Karan Ravi|Priya Ananya Kavya Neha Meera Aditi Pooja Isha Riya|Sharma Patel Singh Gupta Rao Mehta Das Joshi Kumar
ID MY|Adam Amir Rizal Farhan Adi Hakim Irfan Hafiz|Siti Nur Aisyah Nadia Putri Dewi Alya Intan|Rahman Ismail Yusuf Ibrahim Hasan Aziz Ahmad Zain
IR|Reza Arash Amir Kian Ali Omid Navid Dariush|Shirin Neda Leila Zahra Mahsa Sara Laleh Parisa|Mohammadi Hosseini Ahmadi Karimi Moradi Jafari Rahimi Ebrahimi
IE|Seán Cian Liam Oisín Finn Conor Patrick Ronan|Aoife Niamh Saoirse Maeve Orla Ciara Fiona Aisling|Murphy Kelly Byrne Walsh Ryan Doyle O’Brien O’Connor
IL|Noam Eitan Itai Daniel Amit Yonatan David Uri|Noa Yael Tamar Shira Maya Talia Michal Lior|Cohen Levi Mizrahi Peretz Biton Shapiro Katz Golan
KZ|Alikhan Dias Arman Timur Askar Nurlan Daniyar Azamat|Aigerim Amina Dana Madina Aizhan Aliya Kamila Dinara|Sadykov Omarov Akhmetov Nuriev Karimov Abayev Isayev Bekov
KE UG|David Samuel Isaac Moses Joseph Daniel Peter Brian|Grace Faith Esther Mercy Sarah Lydia Ruth Rebecca|Okello Ochieng Otieno Odongo Wanyama Okoth Onyango Ouma
MN|Bat Bold Temuulen Ganbold Erdene Bilguun Munkh Bayar|Anu Nomin Bolor Saruul Enkhjin Solongo Tuya Oyun|Batbayar Ganbaatar Enkhbat Dorj Bold Batsaikhan Purev Erdenebat
NP|Sagar Bikash Raj Prakash Suman Ramesh Nabin Anil|Sita Anjali Maya Sunita Sabina Anita Asha Nisha|Shrestha Thapa Gurung Rai Sharma Tamang Karki Adhikari
NG|Chinedu Emeka Tunde Adewale Ibrahim Samuel David Chidi|Ngozi Adaeze Aisha Funke Chioma Grace Amaka Fatima|Okafor Adeyemi Ibrahim Okeke Bello Balogun Eze Musa
PG|John Peter Michael Jacob Samuel Simon David Joseph|Mary Anna Esther Grace Lucy Margaret Ruth Lydia|Kila Wari Kora Duma Kaupa Marape Somare O’Neill
PH|Jose Carlo Miguel Paolo Angelo Mark Joshua Luis|Maria Angelica Bea Nicole Jasmine Mariel Camille Andrea|Santos Reyes Cruz Garcia Ramos Mendoza Aquino Bautista
PL|Jan Piotr Adam Jakub Filip Tomasz Kamil Mateusz|Zofia Anna Julia Alicja Maja Natalia Lena Emilia|Nowak Wójcik Kaczmarek Mazur Krawczyk Zając Król Dudek
RO|Andrei Mihai Alexandru Radu Vlad Ștefan Daniel Ionuț|Ioana Elena Ana Andreea Maria Irina Daria Teodora|Popescu Ionescu Dumitrescu Stan Radu Marin Stoica Dobre
RU|Ivan Dmitri Nikolai Alexei Pavel Maxim Ilya Sergei|Anastasia Olga Irina Natalia Daria Svetlana Ekaterina Alina|Ivanov Petrov Smirnov Sokolov Kuznetsov Volkov Orlov Morozov
WS|Tavita Ioane Mika Sione Manu Tui Pita Laki|Sina Luisa Mele Malia Ana Losa Lina Salote|Tuilagi Fale Sefo Tupu Samoa Leota Faumuina Tuala
ZA|Sipho Thabo Lunga Themba Johan Kabelo Sizwe Pieter|Nomsa Lerato Zanele Naledi Anika Thandi Ayanda Lindiwe|Dlamini Mokoena Nkosi Botha Naidoo Ndlovu Jacobs Khumalo
KR|Minjun Jiho Seojoon Hyunwoo Junseo Dohyun Jisung Taemin|Seoyeon Jiwoo Minji Yuna Haeun Jiyoung Sujin Nayeon|Kim Lee Park Choi Jung Kang Cho Yoon Jang Han
TH|Somchai Niran Anan Kittisak Chai Arun Prasit Saran|Malee Siriporn Pimchanok Araya Mali Kanya Anong Suda|Saetang Wongchai Chaisiri Srisuk Thongdee Boonmee Saelee Rattanakul
UA|Oleksandr Andrii Taras Bohdan Maksym Dmytro Oleh Mykola|Oksana Iryna Olena Kateryna Yuliia Sofiia Lesia Mariia|Shevchenko Kovalenko Bondarenko Tkachenko Melnyk Kovalchuk Boyko Moroz
VN|Minh Huy Nam Anh Duy Quang Bao Long|Linh Mai Lan Thao Trang Huong Nhi Ngoc|Nguyen Tran Le Pham Hoang Phan Vu Dang
ZW|Tendai Tawanda Simba Farai Tafadzwa Kudakwashe Blessing Tatenda|Nyasha Rudo Tariro Chipo Rutendo Tsitsi Vimbai Shingai|Moyo Ncube Dube Sibanda Mlambo Chikomba Mutasa Mpofu
CA|Olivier Félix|Élodie Amélie|Tremblay Gagnon
DK|Mikkel Søren|Mette Sofie|Jensen Nielsen
NO|Håkon Lars|Solveig Sigrid|Hansen Johansen
SE|Gustav Nils|Maja Linnea|Andersson Johansson
MX|Emiliano Gael|Ximena Guadalupe|Hernández Ramírez
BR|Caio Vinícius|Vitória Letícia|Nascimento Carvalho
AR|Facundo Lautaro|Milagros Agustina|Acosta Giménez
HK|Ka-Wai Chi-Ho|Wing-Yan Hoi-Lam|Chan Wong Leung
MA|Mehdi Yassine|Imane Kenza|Bennani El-Idrissi
KE|Kamau Kiptoo|Wanjiku Akinyi|Mwangi Kimani
UG|Kato Mugisha|Namukasa Nakato|Kintu Ssemakula
ID|Budi Agus|Ayu Kartika|Santoso Wijaya
BE|Wout Jeroen|Wendy Elise|Peeters Janssens
AD|Jordi Marc|Laia Núria|Pujol Serra
SA|Fahad Saud|Noura Hessa|Al-Qahtani Al-Otaibi
BD|Tanvir Rahim|Nusrat Jannat|Hossain Islam`.split("\n")){
 const [codes,...groups]=row.split("|");
 for(const code of codes.split(" ")){
  const pool=localNames[countryCodes[code]]??={};
  ["m","f","s"].forEach((k,i)=>pool[k]=[...new Set([...(pool[k]||[]),...groups[i].split(" ")])]);
 }
}
const cult=()=>S?(S.home||"Türkiye"):HOME;
const nameBags=new Map();
function localPick(country,key){
 const id=country+"/"+key;
 let bag=nameBags.get(id);
 if(!bag?.length){bag=[...(localNames[country]||localNames["Türkiye"])[key]];nameBags.set(id,bag)}
 return bag.splice(Math.floor(Math.random()*bag.length),1)[0];
}
const FN=(f,country=cult())=>localPick(country,f?"f":"m");
const SN=(country=cult())=>localPick(country,"s");
