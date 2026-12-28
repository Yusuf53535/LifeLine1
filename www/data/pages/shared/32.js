

bizFin=function(){pgOpen(()=>{const h=(S.biz&&S.biz.hist)||[];
  return{title:L8("FİNANSAL TABLO","FINANCIAL STATEMENT"),intro:chartCard(L8("Gelir, gider ve net kâr","Revenue, expenses and net profit"),bizSeries(h)),
   rows:h.slice().reverse().map(x=>ro8(x.net>=0?"🟢":"🔴",L8("Yaş: ","Age: ")+x.y,L8("Gelir: ","Revenue: ")+TL(x.rev)+" · "+L8("Gider: ","Expenses: ")+TL(x.exp)+(x.tax?" · "+L8("Vergi: ","Tax: ")+TL(x.tax):"")+" · "+L8("Kâr/zarar: ","Profit/loss: ")+(x.net>=0?"+":"")+TL(x.net),()=>{},""))}})};
bizPage=function(){pgOpen(()=>{
  const b=S.biz;if(!b)return{title:"",rows:[]};
  const emp=b.emp||0,br=b.br||1,rep=b.rep==null?50:b.rep,mor=b.mor==null?60:b.mor,loan=b.loan||0,price=b.price==null?1:b.price,wage=b.wage==null?1:b.wage,hist=b.hist||[];
  const ci=Math.round(b.inv*.3),ce=Math.round(30000*wm()),bc=Math.round(b.inv*.6),maxL=Math.max(0,Math.round(b.inv*.8-loan)),v=bizVal(b),sale=Math.round(v*(1-(b.share||0)))-loan;
  const nd=L8("Vazgeç","Cancel"),bad=m=>line(m,"bad"),poor=()=>bad(L8("Yeterli paran yok.","Not enough money.")),conf=(t,txt,fn)=>()=>modal(t,txt,[{t,p:1,f:rp(fn)},{t:nd}]);
  const rows=[
   {ic:"🏢",t:"Aile şirketi",d:"Yönetici · "+(familyDirector(b)?.n||S.name),f:()=>familyBoard(b)},
   ro8("💵",L8("Yatırım yap","Invest more"),TL(ci)+L8(" · Yılda bir · Sermayeyi büyütür"," · Once yearly · Grows capital"),rp(()=>{if(S.biz!==b||b.investmentAge===S.age)return;if(S.p<ci)return poor();S.p-=ci;b.inv+=ci;b.investmentAge=S.age;line(b.n+L8(" işletmene yatırım yaptın. (-"," – you invested in your business. (-")+TL(ci)+")","good");render()})),
   ro8("👷",L8("Eleman al","Hire staff"),TL(ce)+L8(" · Gelir ve maaş gideri artar"," · Raises revenue and payroll"),rp(()=>{if(emp>=10){bad(L8("Daha fazla eleman alamazsın.","You can't hire more staff."));return}if(S.p<ce)return poor();S.p-=ce;b.emp=emp+1;line(L8("Yeni bir eleman aldın. (-","You hired a new employee. (-")+TL(ce)+")","good");render()}))];
  if(emp>0)rows.push({ic:"🧾",t:"İşten çıkar",d:"Çalışan seç",f:()=>chooseDismissal(b)});
  rows.push(
   ro8("🧑‍💼","Maaş politikası",TL(businessWage(b))+" / ay · Moral %"+mor,()=>openBusinessSlider(b,"wage")),
   ro8("🏷️","Fiyat stratejisi","Baz fiyatın %"+Math.round(businessFactor(b,"price")*100)+"’i",()=>openBusinessSlider(b,"price")),
   ro8("📣",L8("Reklam yap","Run an ad campaign"),b.ad?L8("Bu yıl aktif","Active this year"):TL(Math.round(b.inv*.03))+L8(" · Gelir %25 artar, gider yıl sonunda"," · Revenue +25%, paid at year end"),rp(()=>{if(b.ad){bad(L8("Reklam kampanyası zaten aktif.","The ad campaign is already running."));return}b.ad=1;line(L8("Reklam kampanyası başlattın.","You started an ad campaign."),"good");render()})));
  if(br<4)rows.push(ro8("🏬",L8("Yeni şube aç","Open a new branch"),TL(bc)+L8(" · Gelir ve sabit gider artar"," · Raises revenue and fixed costs"),conf(L8("Yeni şube aç","Open a new branch"),L8("Şube maliyeti: ","Branch cost: ")+TL(bc),()=>{if(S.p<bc)return poor();S.p-=bc;b.br=br+1;line(L8("Yeni bir şube açtın. (-","You opened a new branch. (-")+TL(bc)+")","good");render()})));
  if(loan>0)rows.push(ro8("💳",L8("Krediyi öde","Repay the loan"),TL(loan),()=>modal(L8("Krediyi öde","Repay the loan"),L8("Kalan borç: ","Remaining debt: ")+TL(loan),[1,.5].map(f=>{const a=Math.round(loan*f);return{t:f===1?L8("Tamamını öde","Pay in full"):L8("Yarısını öde","Pay half"),sub:TL(a),f:rp(()=>{if(S.p<a)return poor();S.p-=a;b.loan-=a;line(L8("Kredi ödemesi yaptın. (-","You made a loan payment. (-")+TL(a)+")","good");render()})}}).concat(OK))));
  if(b.share){const bb=Math.round((b.pPaid||b.inv*.3)*1.5);rows.push(ro8("🤝",L8("Ortağın payını al","Buy out your partner"),TL(bb)+" · %"+Math.round(b.share*100),conf(L8("Ortağın payını al","Buy out your partner"),L8("Bedel: ","Price: ")+TL(bb),()=>{if(S.p<bb)return poor();S.p-=bb;b.share=0;line(L8("Ortağın payını satın aldın. (-","You bought out your partner. (-")+TL(bb)+")","good");render()})))}
  rows.push(
   ro8("🏷️",L8("İşletmeyi sat","Sell the business"),TL(sale),conf(L8("Sat","Sell"),L8("İşletme değeri: ","Business value: ")+TL(v)+(b.share?"\n"+L8("Ortak payı düşülür: ","Partner's cut: ")+"%"+Math.round(b.share*100):"")+(loan>0?"\n"+L8("Kredi borcu düşülür: ","Loan deducted: ")+TL(loan):"")+"\n"+L8("Eline geçecek: ","You receive: ")+TL(sale),()=>{S.p+=sale;S.biz=null;PG=[];$("pg").classList.remove("on");line(L8("İşletmeni sattın. (+","You sold your business. (+")+TL(sale)+")",sale>=0?"gold":"bad");render()})),
   ro8("🚪",L8("İşletmeyi kapat","Close the business"),"",conf(L8("Kapat","Close"),L8("İşletme kapatılırsa sermaye geri gelmez.","If you close the business the capital is lost.")+(loan>0?"\n"+L8("Kredi borcunun yarısı sana kalır.","Half the loan debt falls on you."):""),()=>{if(loan>0){const lost=Math.round(loan*.5);S.p-=lost;line(L8("Kredi borcunun bir kısmı sana kaldı. (-","Part of the loan debt fell on you. (-")+TL(lost)+")","bad")}S.biz=null;PG=[];$("pg").classList.remove("on");apply({m:-4});line(L8("İşletmeni kapattın.","You closed your business.")+" ("+fxTxt({m:-4})+")","bad");render()})));
  return{title:b.n,
   intro:'<div class="row cur"><span class="ic">🏢</span><span class="tx"><b>'+esc(b.n)+'</b>'
    +'<small>'+L8("Sermaye: ","Capital: ")+TL(b.inv)+' · '+L8("Faaliyet yılı: ","Years running: ")+b.yrs+' · '+L8("Şube: ","Branches: ")+br+'</small>'
    +'<small>'+L8("Çalışan: ","Employees: ")+emp+' · '+L8("İtibar: ","Reputation: ")+rep+'% · '+L8("Moral: ","Morale: ")+mor+'%</small>'
    +'<small>'+L8("Ekonomi: ","Economy: ")+ecoTxt()+' · '+'%'+Math.round(businessFactor(b,'price')*100)+' baz fiyat · '+TL(businessWage(b))+' / ay'+'</small>'
    +(loan>0?'<small>'+L8("Kredi borcu: ","Loan debt: ")+TL(loan)+'</small>':'')
    +(b.share?'<small>'+L8("Ortak payı: ","Partner share: ")+'%'+Math.round(b.share*100)+'</small>':'')
    +(hist.length?'<small>'+L8("Son yıl net: ","Last year net: ")+(b.last>=0?'+':'')+TL(b.last)+' · '+L8("Toplam: ","Total: ")+(b.total>=0?'+':'')+TL(b.total)+'</small>':'')
    +'<small>'+L8("İşletme değeri: ","Business value: ")+TL(v)+'</small></span></div>'
    +chartCard(L8("Gelir, gider ve net kâr","Revenue, expenses and net profit"),bizSeries(hist)),rows}})};
bizOpen=function(){
  if(S.age<18||S.uni)return modal(L8("Kendi İşin","Your Business"),L8("İş kurmak için 18 yaşında olmalı ve öğrenci olmamalısın.","You must be 18 and not a student to start a business."),OK);
  PG=[];if(S.biz)return bizPage();
  pgOpen(()=>({title:L8("KENDİ İŞİN","YOUR BUSINESS"),
   rows:BT.map(([n,c,r,v],i)=>ro8("🏢",n,L8("Sermaye: ","Capital: ")+TL(c*wm())+" · "+L8("Risk: ","Risk: ")+riskTxt(v),rp(()=>{
     if(!canStartCareer())return;const cc=Math.round(c*wm());if(S.p<cc){line(L8("Yeterli sermayen yok.","You don't have enough capital."),"bad");return}
     S.p-=cc;S.biz={n,k:i,inv:cc,r,yrs:0,neg:0,emp:0,rep:50,mor:60,br:1,price:1,wage:1,loan:0,share:0,hist:[],total:0};H().biz.push(n);apply({m:6});
     line(n+L8(" işletmesi kurdun! (-"," business founded! (-")+TL(cc)+")","gold");PG=[];bizPage();render()})))}));
};
ROWS.find(r=>r[1]==="Kendi İşini Kur")[3]=bizOpen;
/* --- sayfa eklemeleri (Mülklerim, iş) --- */
const _po8=pgOpen;pgOpen=function(b){return _po8(()=>{const r=b();
  if(r.title==="VARLIKLAR"&&r.rows)r.rows.unshift(ro8("🗝️",L8("Mülklerim","My Properties"),S.assets.length+L8(" mülk · sat, restore et, kiraya ver"," items · sell, restore, rent out"),openMyAssets));
  if(r.title==="İŞİM"&&r.rows)jobExtra(r);
  return r})};
/* --- yıllık döngü: ekonomi, mülk yıpranması, prim --- */
const _ny8=nextYear;nextYear=function(){const r=_ny8();
  if(S&&!S.dead){
    S.eco=Math.max(.5,Math.min(1.5,(S.eco||1)+((1-(S.eco||1))*.25)+rnd(-7,7)/100));
    S.cond=S.cond||{};
    S.assets.forEach(n=>{const k=kindOf(n),d=k==="home"?rnd(1,4):k==="lux"?rnd(1,3):rnd(3,7);S.cond[n]=Math.max(5,cond(n)-d-(S.rent&&S.rent[n]?rnd(0,2):0))});
    const worn=S.assets.filter(n=>cond(n)<35);
    if(worn.length)line(L8("Bakımsız kalan mülkler: ","Neglected properties: ")+worn.join(", ")+L8(" · restore etmeyi düşün"," · consider restoring them"),"bad");
    if(S.job&&!S.job.mil&&S.perf>=75&&Math.random()<.4){const bn=Math.round(S.job.s*rnd(5,12)/100);S.p+=bn;line(L8("Yıl sonu primi aldın: +","You received a year-end bonus: +")+TL(bn),"gold")}
    render()}
  return r};
PH.sort((a,b)=>b[0].length-a[0].length);WR=null;

TXREADY=true;
function setLang(l){LANG=l;META.lang=l;saveMeta();applyLang();drawMenu()}
applyLang();
document.querySelector("#app>.who").onclick=openTree;
$("next").onclick=nextYear;$("act").onclick=openActs;$("ast").onclick=openAssets;$("rel").onclick=openRel;
// Football career integrates with the final job and yearly handlers.
const jobWorkBeforeFootball=jobWork;
jobWork=function(){if(S.job&&S.job.teamSport)return teamSportJobPage();if(S.job&&S.job.football)return footballJobPage();return jobWorkBeforeFootball()};
const nextYearBeforeFootball=nextYear;
nextYear=function(){const age=S&&S.age,result=nextYearBeforeFootball();if(S&&!S.dead&&S.age>age&&S.job&&S.job.football){simulateFootballSeason();render()}if(S&&!S.dead&&S.age>age&&S.job&&S.job.teamSport){simulateTeamSportSeason();render()}return result};
$("next").onclick=nextYear;
// Keep each year's history in a card, including restored older saves.
function organizeHistoryCards(){
  const log=document.getElementById("log");let card=null;
  Array.from(log.children).forEach(node=>{
    if(node.classList.contains("year-card")){card=node;return}
    if(node.classList.contains("yr")||!card){card=document.createElement("section");card.className="year-card";log.insertBefore(card,node)}
    card.appendChild(node);
  });
}
organizeHistoryCards();
const historyCardObserver=new MutationObserver(()=>{organizeHistoryCards();$("log").scrollTop=1e9});
historyCardObserver.observe(document.getElementById("log"),{childList:true});
// Show action results and important milestones without replacing active choices.
let resultNotices=[],resultNoticeScheduled=false,resultAction=null,resultModalVersion=0;
function showNextResultNotice(){
  if(resultNoticeScheduled)return;
  resultNoticeScheduled=true;
  queueMicrotask(()=>{
    resultNoticeScheduled=false;
    if(!S||S.dead){resultNotices=[];return}
    if($("modal").classList.contains("on"))return;
    while(resultNotices.length){const notice=resultNotices.shift();if(notice.life!==S)continue;modal(notice.title,notice.text,notice.buttons||[{t:"Kapat",p:1}]);if(notice.contentHtml){const body=$("sheet").querySelector("p");if(body)body.outerHTML=notice.contentHtml}drawResultBars(notice.statChanges);break}
  });
}
function queueResultNotice(title,text,buttons,contentHtml,statChanges){resultNotices.push({life:S,title,text,buttons,contentHtml,statChanges:statChanges||currentResultChanges()});showNextResultNotice()}
const modalBeforeResults=modal;
modal=function(title,text,buttons){
  resultModalVersion++;
  const result=modalBeforeResults(title,text,buttons.map(button=>({...button,f:()=>{try{if(button.f)button.f()}finally{showNextResultNotice()}}})));
  $("sheet").querySelectorAll("button").forEach((element,index)=>{
    const button=buttons[index];
    if(button&&!button.f&&/^(Kapat|Tamam|Close|OK)$/i.test(button.t))element.dataset.dismissOnly="true";
  });
  return result;
};
const lineBeforeResults=line;
line=function(text,color){const result=lineBeforeResults(text,color);if(resultAction)resultAction.messages.push(String(text));return result};
document.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button||button.id==="next"||button.dataset.dismissOnly==="true")return;
  const action={life:S,messages:[],version:resultModalVersion,before:resultStatSnapshot(S),noticeCount:resultNotices.length};resultAction=action;
  // Finish after the click handler, including handlers that redraw the clicked button.
  setTimeout(()=>{
    if(resultAction===action)resultAction=null;
    if(action.life!==S||!S||S.dead)return;
    const changes=resultStatChanges(action.before,S);
    if(!action.messages.length&&!changes.length)return;
    const pending=resultNotices.slice(action.noticeCount).find(n=>n.life===S);
    if(pending){pending.statChanges=changes;return}
    // A newly opened popup already presents the result or the next required choice.
    if(resultModalVersion!==action.version){if(changes.length&&resultPopupHasOnlyCloseButton())drawResultBars(changes);return;}
    queueResultNotice("Hayatından bir an",action.messages.join("\n")||"Günün nasıl geçtiğine bir göz at.",undefined,undefined,changes);
  });
},true);
const resultModalObserver=new MutationObserver(()=>showNextResultNotice());
resultModalObserver.observe($("modal"),{attributes:true,attributeFilter:["class"]});
const nextYearBeforeResults=nextYear;
nextYear=function(){
  if(!S)return;
  const life=S,age=S&&S.age,wasUniversity=S&&S.uni,department=S&&S.deptN;
  const alive= S?(S.people||[]).filter(p=>!p.dead).map(p=>({id:p.id,name:p.n,role:p.role})):[];
  const result=nextYearBeforeResults();
  if(S===life&&!S.dead&&S.age>age){
    const familyRoles=/Anne|Baba|kardeş|Çocuk|Oğul|Kız|Yeğen|Torun|Eş/i;
    const lost=alive.filter(p=>familyRoles.test(p.role)&&(S.people||[]).some(q=>q.id===p.id&&q.dead));
    if(lost.length)queueResultNotice("Ailenden birini kaybettin",lost.map(p=>p.name+" ("+p.role+") vefat etti.").join("\n"));
    [[6,"İlkokula başladın"],[10,"Ortaokula başladın"],[14,"Liseye başladın"]].forEach(([schoolAge,title])=>{if(age<schoolAge&&S.age>=schoolAge)queueResultNotice(title,"Yeni okul hayatın başladı! Eğitim bölümünden okulunu, sınıf arkadaşlarını ve aktivitelerini görebilirsin.")});
    if(wasUniversity&&!S.uni&&S.grad&&S.dept)queueResultNotice("Üniversiteden mezun oldun",(department?department+" bölümünden mezun oldun! ":"Üniversiteden mezun oldun! ")+"Artık diplomanla yeni işlere başvurabilirsin.",[{t:"Meslek seç",p:1,f:()=>{if(S===life&&!S.dead)openOcc()}},{t:"Kapat"}]);
  }
  return result;
};
$("next").onclick=nextYear;
const modalBeforeDepartmentCards=modal;
modal=function(title,text,buttons){
  $("sheet").classList.remove("department-picker");
  const result=modalBeforeDepartmentCards(title,text,buttons);
  if(title!=="Bölüm seç")return result;
  const sheet=$("sheet"),score=yks();sheet.classList.add("department-picker");
  sheet.querySelector("p").textContent="Puanına uygun bir bölüm seç. Bölümün, mezuniyet sonrası başvurabileceğin işleri belirler.";
  const summary=document.createElement("div");summary.className="department-summary";
  const scoreInfo=document.createElement("div"),label=document.createElement("small"),value=document.createElement("strong");
  label.textContent=ABR()?"SINAV PUANIN":"YKS PUANIN";value.textContent=score;scoreInfo.append(label,document.createElement("br"),value);
  const fee=document.createElement("span");fee.textContent="4 yıl eğitim · Kayıt: "+TL(5000);summary.append(scoreInfo,fee);
  const search=document.createElement("input");search.type="search";search.className="department-search";search.placeholder="Bölüm ara…";search.setAttribute("aria-label","Bölüm ara");
  const list=document.createElement("div");list.className="department-list";
  const choices=Array.from(sheet.querySelectorAll("button"));
  choices.slice(0,-1).forEach(button=>{
    const dept=DEPTS.find(d=>d.n===button.querySelector("span").textContent);if(!dept)return;
    button.querySelector("small").textContent=dept.d;
    const badge=document.createElement("div");badge.className="department-score";badge.textContent=dept.y+"+ puan";button.appendChild(badge);
    button.disabled=dept.y>score;if(button.disabled)button.setAttribute("aria-label",dept.n+" · Puanın yetersiz");list.appendChild(button);
  });
  const empty=document.createElement("div");empty.className="department-empty";empty.textContent="Aramana uygun bölüm bulunamadı.";empty.hidden=true;
  search.oninput=()=>{const term=search.value.trim().toLocaleLowerCase("tr" );let shown=0;Array.from(list.children).forEach(button=>{const match=button.textContent.toLocaleLowerCase("tr").includes(term);button.style.display=match?"":"none";if(match)shown++});empty.hidden=shown>0};
  const cancel=choices[choices.length-1];sheet.insertBefore(summary,cancel);sheet.insertBefore(search,cancel);sheet.insertBefore(list,cancel);sheet.insertBefore(empty,cancel);
  return result;
};
function overtimeNet(salary){return Math.max(0,salaryBreakdown(salary*1.1).net-salaryBreakdown(salary).net)}
function canOvertime(){
 if(S.overtimeYear===S.age){line("Bu yıl fazla mesai hakkını kullandın.","bad");return false}
 S.overtimeYear=S.age;return true;
}
function canAskRaise(){
 if(S.raiseYear===S.age){line("Bu yıl zaten zam istedin.","bad");return false}
 S.raiseYear=S.age;return true;
}
// A fictional, persistent economic simulation; not live financial data or tax law.
const ECON_PROFILES={
 "Türkiye":{inflation:.16,tax:[.12,.20,.28,.35],social:.10},
 "ABD":{inflation:.03,tax:[.08,.16,.25,.34],social:.07},
 "İngiltere":{inflation:.03,tax:[.08,.18,.30,.40],social:.06},
 "Almanya":{inflation:.025,tax:[.08,.18,.28,.38],social:.13},
 "Fransa":{inflation:.025,tax:[.06,.16,.27,.38],social:.13},
 "İtalya":{inflation:.025,tax:[.08,.18,.28,.38],social:.10},
 "İspanya":{inflation:.025,tax:[.08,.18,.28,.38],social:.08},
 "Hollanda":{inflation:.03,tax:[.08,.18,.28,.38],social:.10},
 "Japonya":{inflation:.02,tax:[.05,.13,.23,.33],social:.12},
 "BAE":{inflation:.025,tax:[0,0,0,0],social:0}
};
function economyState(){
  if(!S)return{version:1,countries:{}};
  if(!S.economy||S.economy.version!==1)S.economy={version:1,countries:{},history:[]};
  if(!S.economy.countries||typeof S.economy.countries!=="object")S.economy.countries={};
  if(!Array.isArray(S.economy.history))S.economy.history=[];
  return S.economy;
}
function countryEconomy(country){
  const state=economyState(),profile=ECON_PROFILES[country]||ECON_PROFILES["Türkiye"];
  if(!state.countries[country])state.countries[country]={prices:1,wages:1,inflation:profile.inflation,loanRate:profile.inflation+.08};
  return state.countries[country];
}
function housingPriceIndex(country){
  if(!S)return 1;
  const e=countryEconomy(country||(S.home||"Türkiye"));
  if(!Number.isFinite(e.housingPrices)||e.housingPrices<=0)e.housingPrices=Math.max(1,Math.min(1.25,e.prices));
  return e.housingPrices;
}
function priceIndex(){return countryEconomy((S&&S.home)||"Türkiye").prices}

function salaryBreakdown(gross,country){
  gross=Math.max(0,Number(gross)||0);country=country||careerCountry();
  const profile=ECON_PROFILES[country]||ECON_PROFILES["Türkiye"],e=countryEconomy(country),scale=(CD[country]||CD["Türkiye"]).w*e.wages;
  const social=Math.round(gross*profile.social),taxable=gross-social,limits=[240000,600000,1500000,Infinity];let previous=0,tax=0;
  limits.forEach((limit,i)=>{const cap=limit===Infinity?Infinity:limit*scale;tax+=Math.max(0,Math.min(taxable,cap)-previous)*profile.tax[i];previous=cap});
  // Additional marginal bands follow local wages and preserve tax-free countries.
  const room=Math.max(0,.60-profile.tax[3]);
  if(profile.tax[3]>0){
    tax+=Math.max(0,taxable-900000*scale)*Math.min(room,.06);
    tax+=Math.max(0,taxable-3000000*scale)*Math.min(Math.max(0,room-.06),.08);
  }
  tax=Math.round(tax);return{gross:Math.round(gross),tax,social,net:Math.round(gross)-tax-social};
}
function advanceEconomy(){
  if(S.age<18)return;
  economicShock();
  const cycle=S.eco||1,state=economyState();
  Object.keys(CD).forEach(country=>{
    const e=countryEconomy(country),profile=ECON_PROFILES[country];
    const shock=(Math.random()-.5)*(country==="Türkiye"?.10:.025);
    e.inflation=Math.max(-.01,Math.min(.35,e.inflation*.55+profile.inflation*.45+shock+(cycle-1)*.025));
    housingPriceIndex(country);e.housingPrices*=1+Math.max(0,Math.min(.015,.005+(cycle-1)*.02));
    e.prices*=1+e.inflation;e.wages*=1+Math.max(0,Math.min(.03,e.inflation*.12+(cycle-1)*.01));
    e.loanRate=Math.max(.04,e.inflation+.08+(cycle<.85?.04:0));
  });
  const e=countryEconomy(S.home||"Türkiye");state.history.push({age:S.age,inflation:e.inflation,prices:e.prices});if(state.history.length>40)state.history.shift();
  line("Ekonomi: yıllık enflasyon %"+(e.inflation*100).toFixed(1)+" · "+(cycle>=1.12?"Canlı":cycle>=.92?"Dengeli":cycle>=.75?"Durgun":"Kriz")+".");
}
function incomeSalary(gross){
  recordEmploymentYear(gross);
  const pay=salaryBreakdown(gross);S.p+=pay.net;
  line(S.job.n+" olarak net "+TL(pay.net)+" kazandın. (Brüt "+TL(pay.gross)+", vergi "+TL(pay.tax)+", sigorta "+TL(pay.social)+")","gold");
}
function yearlyCost(nn){
  if(!S)return{p:[],t:0,d:""};
  if(S.age<18)return{p:[],t:0,d:""};
  const country=S.home||"Türkiye",e=countryEconomy(country),parts=[];
  const add=(name,amount)=>{if(amount>0)parts.push([name,Math.round(amount)])};
  const net=S.job?salaryBreakdown(S.job.s).net:pensionExpectedAnnual()+unemploymentExpectedAnnual();
  const scale=(CD[country]||CD["Türkiye"]).cf*Math.min(e.prices,e.wages*1.15);
  add("yüksek servet gideri",Math.max(0,S.p-3000000*scale)*.018+Math.max(0,S.p-12000000*scale)*.018);
  // Everyday spending follows affordable living standards, not full market rent.
  // A cash-rich household still pays ordinary living costs between jobs.
  // Phase the floor in gradually so low savings and student budgets stay viable.
  const reserveFloor=96000*scale+(S.uni?0:Math.min(264000*scale,Math.max(0,S.p-500000*scale)*.07));
  const budget=Math.max(net,reserveFloor);
  const owned=!!availableOwnedHome();
  const parents=(S.people||[]).some(q=>!q.dead&&(q.role==="Anne"||q.role==="Baba"));
  if(S.street)add("temel yaşam",Math.min(budget*.16,36000*scale));
  else if(S.uni&&S.famPays)add("kişisel harcamalar",Math.min(budget*.10,12000*scale));
  else if(!S.housingRequired&&S.age<25&&!S.married&&parents&&parAvg()>=40&&!owned){add("aile bütçesine katkı",budget*GAME_BALANCE.living.family);add("kişisel harcamalar",budget*GAME_BALANCE.living.personal)}
  else if(S.uni){add("öğrenci yurdu",budget*.18);add("yemek ve ulaşım",budget*.17)}
  else{
    if(!owned)add("barınma",budget*(S.married?GAME_BALANCE.living.marriedRent:GAME_BALANCE.living.rent));
    add("yemek",budget*(S.married?GAME_BALANCE.living.marriedFood:GAME_BALANCE.living.food));add("faturalar ve ulaşım",budget*(S.married?GAME_BALANCE.living.marriedBills:GAME_BALANCE.living.bills));
  }
  const children=(S.people||[]).filter(q=>!q.dead&&(q.role==="Oğul"||q.role==="Kız")&&q.pa<18).length;
  add("çocuk giderleri",children*Math.min(budget*.075,72000*scale));
  add("yüksek gelire bağlı kişisel harcamalar",Math.max(0,net-600000*scale)*.06);
  add("ikinci ve sonraki evlerin yıllık gideri",syncPropertyUnits().map(u=>propertyValue(u)).sort((a,b)=>b-a).slice(1).reduce((sum,v)=>sum+v*.006,0));
  if(S.uni&&!S.famPays)add("üniversite öğrenim gideri",educationCost(18000));
  if(S.age>=50)add("sağlık",Math.min(budget*.04,(S.age-45)*600*scale)*countryLife().patient);
  add("mülk ve araç bakımı",(S.assets.reduce((sum,n)=>sum+(HOMES.includes(n)?0:UPKEEP[n]||0),0)+syncPropertyUnits().reduce((sum,unit)=>sum+(UPKEEP[unit.name]||0)*HOME_LAYOUTS[propertyLayout(unit)]/HOME_LAYOUTS[defaultHomeLayout(unit.name)],0))*Math.min(e.prices,e.wages*1.15));
  if(S.p<0)add("borç faizi",Math.min(-S.p*.04,net>0?net*.08:5000*scale));
  return{p:parts,t:parts.reduce((sum,p)=>sum+p[1],0),d:parts.map(p=>p[0]+" "+TL(p[1])).join(", ")};
}
// Prices stay specific to each saved life, rather than changing shared catalog values.
ALLA.forEach(asset=>{if(typeof asset.c!=="number")return;const base=asset.c;Object.defineProperty(asset,"c",{configurable:true,enumerable:true,get:()=>Math.round(base*(HOMES.includes(asset.n)?housingPriceIndex():priceIndex())),set:value=>{throw new Error("Catalog prices are calculated")}})});
updMarkets=function(){
  if(!S||S.dead)return;initMkt();
  const e=countryEconomy(S.home||"Türkiye"),cycle=(S.eco||1)-1,messages=[];
  const bearChance=Math.max(.2,Math.min(.65,.33-cycle*.4)),bearMarket=Math.random()<bearChance;
  MK_ALL.forEach(m=>{
    const old=S.px[m.id],coin=COINS.some(x=>x.id===m.id),stock=STOCKS.some(x=>x.id===m.id);
    const cash=m.id==="pp",bond=m.id==="bond",currency=["usd","eur","gbp"].includes(m.id),metal=["gold","silver"].includes(m.id);
    const risk=cash?.025:bond?.07:currency?.14:metal?.24:coin?Math.min(.85,m.v*.6):stock?Math.min(.45,m.v):Math.min(.35,m.v);
    const lossChance=cash?.04:bond?(bearMarket?.30:.12):Math.min(.8,(bearMarket?.65:.25)+(coin?.06:0));
    const loss=Math.random()<lossChance,size=.25+Math.random()*.75;
    let change=loss?-risk*size:Math.min(cash?.12:coin?1.2:.65,risk*size+Math.max(0,Math.min(.15,e.inflation))*(cash?.45:.15));
    if(stock&&S.stockCrash?.age===S.age)change=-Math.max(.12,(S.stockCrash.drop+rnd(-6,6))/100);
    change=Math.max(-.85,Math.min(1.2,change));S.pxPrev[m.id]=old;S.px[m.id]=Math.max(.0001,old*(1+change));
    if((S.inv[m.id]||0)>0)messages.push(m.n+" "+(change>=0?"+":"")+(change*100).toFixed(1)+"%");
  });
  const dividend=Math.round(STOCKS.reduce((sum,m)=>sum+(S.inv[m.id]||0)*S.px[m.id]*.02,0));
  if(dividend>0){S.p+=dividend;messages.push("temettü +"+TL(dividend))}
  if(messages.length)line("Piyasalar: "+messages.join(" · "),bearMarket?"bad":"good");render();
};
const pgOpenBeforeJobCards=pgOpen;
pgOpen=function(builder){return pgOpenBeforeJobCards(()=>{
  const page=builder();
  if(!S||!S.job||(!["İŞİM","MY JOB","FUTBOL KARİYERİ"].includes(page.title)&&!page.jobDetails))return page;
  const j=S.job,sport=j.football||j.teamSport,icon=j.football?"⚽":j.teamSport?(j.teamSport.sport==="basketball"?"🏀":"🏐"):jobEmoji(j.b0||j.n);
  const name=sport?sport.team:j.n,net=salaryBreakdown(j.s).net;
  page.intro='<div class="job-hero"><div class="job-hero-head"><div class="job-hero-icon">'+icon+'</div><div><div class="job-hero-label">'+(sport?esc(sport.position||"SPOR KARİYERİ"):"MEVCUT MESLEĞİN")+'</div><h3>'+esc(name)+'</h3></div></div><div class="job-hero-facts"><div><small>Yıllık brüt maaş</small><strong>'+TL(j.s)+'</strong></div><div><small>Aylık net maaş</small><strong>'+TL(Math.round(net/12))+'</strong></div></div><div class="job-performance"><span>Performans</span><b>'+S.perf+'%</b></div><div class="pf"><i style="width:'+cl(S.perf)+'%"></i></div></div>'+(page.sportsStatisticsIntro||'')+(page.extraJobIntro||'');
  return page;
})};
// Persistent career seniority and separate military promotion paths.
