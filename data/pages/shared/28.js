

LX(" bir fotoğrafı fark etti, ilişkiniz sarsıldı."," noticed a photo and your relationship was shaken.");
/* --- çevirileri kaydet --- */
Object.entries(TX).forEach(([k,v])=>{if(/^\s|\s$/.test(k)){for(let i=PH.length-1;i>=0;i--)if(PH[i][0]===k)PH.splice(i,1);PH.push([k,v])}else EX[k]=v});
PH.sort((a,b)=>b[0].length-a[0].length);WR=null;

/* ===== v5: devam eden çocuğun eğitimi/mesleği, eş soyadı, çocuk soyadı seçimi ===== */
const TX5=TX,L5=LX;
const fixP=()=>{if(S&&S.partner&&S.partner.n&&S.partner.n.indexOf(" ")<0)S.partner.n+=" "+SN()};
const _r5=render;render=function(){fixP();_r5()};
const _ca=contAs;
contAs=function(kid){
  _ca(kid);
  const a=S.age,st=S.fam;
  if(a>=6&&a<18){S.gpa=rnd(50,80)}
  if(a>=14&&a<18){S.tyt=rnd(10,40);S.ayt=rnd(10,40)}
  if(a>=18&&a<65){
    S.gpa=rnd(55,85);
    const pd=()=>{const ds=DEPTS.filter(d=>d.y<=Math.min(95,S.z+15)&&d.id!=="sanat");return R(ds.length?ds:[DEPTS[DEPTS.length-1]])};
    if(a<=21&&Math.random()<.4+st*.15){
      const d=pd();S.uni=true;S.dept=d.id;S.deptN=d.n;S.uniEnd=a+(4-(a-18));S.yksScore=rnd(d.y,Math.min(100,d.y+15));S.yksYear=18;mkClass();
    }else{
      if(a>=22&&Math.random()<.3+st*.2+S.z/300){const d=pd();S.grad=true;S.dept=d.id;S.deptN=d.n}
      const el=JOBS.filter(j=>ju(j)&&S.z>=j.z-10),pool=S.grad&&el.some(j=>j.u)?el.filter(j=>j.u):el,j0=R(pool.length?pool:[JOBS[0]]);
      S.job={...j0,s:Math.round(j0.s*wm())};S.perf=rnd(40,70);
    }
    const t=S.uni?L5("Okuduğun bölüm: ","Your department: ")+S.deptN:(S.grad?L5("Mezun olduğun bölüm: ","Your degree: ")+S.deptN+" · ":"")+L5("Mesleğin: ","Your job: ")+S.job.n;
    line(L5("Hayat hikâyen devam ediyor. ","Your story continues. ")+t,"gold");
  }
  render();
};
const _nk=nameKid;
nameKid=function(q,opp){
  fixP();const P=S.partner;if(!P)return _nk(q,opp);
  const sp=n=>n.split(" ").slice(1).join(" "),mine=sp(S.name),theirs=sp(P.n);
  if(!theirs||theirs===mine)return _nk(q,opp);
  NOPOP=true;
  const set=sn=>()=>{q.n=q.n.split(" ")[0]+" "+sn;_nk(q,opp)};
  modal(L5("Soyadı seç","Choose a surname"),L5("Çocuğun hangi soyadını taşıyacak?","Which surname will your child carry?"),[
    {t:mine,sub:L5("Senin soyadın","Your surname"),f:set(mine)},
    {t:theirs,sub:S.married?L5("Eşinin soyadı","Your spouse's surname"):L5("Sevgilinin soyadı","Your partner's surname"),f:set(theirs)}]);
};
Object.entries(TX5).forEach(([k,v])=>{if(/^\s|\s$/.test(k)){for(let i=PH.length-1;i>=0;i--)if(PH[i][0]===k)PH.splice(i,1);PH.push([k,v])}else EX[k]=v});
PH.sort((a,b)=>b[0].length-a[0].length);WR=null;

/* ===== v6: işletme sayfası, iş arkadaşları, meslekler, sonuç popup'ları ===== */
const TX6=TX,L6=LX;
let WM=false;
const _mo=modal;
modal=function(t,x,b){if(WM&&b)b.forEach(z=>{if(z.f&&!z.w6){const f=z.f;z.w6=1;z.f=()=>{WM=true;try{rp(f)()}finally{WM=false}}}});return _mo(t,x,b)};
ROWS.forEach(r=>{const f=r[3];r[3]=()=>{WM=true;try{f()}finally{WM=false}}});
const _jw3=jobWork;jobWork=function(){WM=true;try{_jw3()}finally{WM=false}};
/* kişilerin meslekleri */
const pjob=q=>{if(q.dead)return"";const a=q.pa!=null?q.pa:S.age;
  if(a<5)return"Bebek";if(a<6)return"Anaokulu";if(a<10)return"İlkokul";if(a<14)return"Ortaokul";if(a<18)return"Lise";if(a>=65)return"Emekli";
  if(a<23){if(q.stu===undefined)q.stu=Math.random()<.4;if(q.stu)return"Üniversite öğrencisi"}
  if(!q.jb)q.jb=R(JOBS.filter(j=>!j.u||Math.random()<.35)).n;
  return q.jb};
const addJob=q=>{const p=$("sheet").querySelector("p");if(p&&q)p.textContent+=" · "+L6("Meslek: ","Job: ")+pjob(q)};
const _pe=person;person=function(q){_pe(q);if(q)addJob(q)};
const _pm2=partnerMenu;partnerMenu=function(){_pm2();if(S.partner)addJob(S.partner)};
const _cm=classmate;classmate=function(q){_cm(q);if(q)addJob(q)};
const _dr=drawRel;drawRel=function(){_dr();$("rls").querySelectorAll("[data-k]").forEach(e=>{const k=e.dataset.k,q=k==="partner"?S.partner:k[0]==="p"?S.people.find(x=>"p"+x.id===k):null;if(!q||q.dead)return;const s=e.querySelector("small");if(s)s.insertAdjacentText("afterbegin",pjob(q)+" · ")})};
/* iş arkadaşları */
const newCw=(role,job)=>{const f=Math.random()<.5,q=Pn(role,FN(f)+" "+SN(),f?1:0,role==="Patron"?rnd(35,62):rnd(22,58),peerStartingBond());q.jb=job;return q};
function ensureCw(){
  if(!S.job){S.cw=[];S.cwJob=null;return}
  const j=rk(S.job);if(S.cwJob===j.b0&&S.cw&&S.cw.length)return;
  S.cwJob=j.b0;S.cw=[newCw("Patron",L6("Müdür","Manager"))];
  for(let i=rnd(4,7);i>0;i--)S.cw.push(newCw("İş arkadaşı",j.b0));
}
const _ny6=nextYear;nextYear=function(){const r=_ny6();
  if(S&&!S.dead){S.cw=S.cw||[];
    S.cw.forEach(q=>{if(!(S.people||[]).includes(q)){q.pa++;q.b=cl(q.b+rnd(-1,1))}});
    S.cw=S.cw.filter(q=>q.role==="Patron"||(S.people||[]).includes(q)||Math.random()>.07);
    ensureCw();if(S.job&&S.cw.length<5)S.cw.push(newCw("İş arkadaşı",S.job.b0))}
  return r};
function cwModal(q){
  const a=S.age,b=[],d=(t,sub,f)=>b.push({t,sub,f});
  const ln=(m,fx,c)=>{apply(fx);line(m+" ("+fxTxt(fx)+")",c);render()};
  d("Sohbet et",L6("Bağ artar","Bond grows"),()=>{q.b=cl(q.b+6);ln(q.n+L6(" ile iş yerinde sohbet ettin."," – you chatted at work."),{m:1},"good")});
  d(L6("Öğle yemeğine çık","Go to lunch together"),TL(1500),()=>{if(S.p<1500){line(L6("Yeterli paran yok.","Not enough money."),"bad");render();return}q.b=cl(q.b+9);ln(q.n+L6(" ile öğle yemeğine çıktın."," – you went out for lunch."),{m:3,p:-1500},"good")});
  d(L6("İşte yardım iste","Ask for help at work"),L6("Bağa göre kabul eder","Accepts depending on the bond"),()=>{
    if(Math.random()<.3+q.b/150){S.perf=cl(S.perf+6);q.b=cl(q.b+3);line(q.n+L6(" sana işte yardım etti. (+6% performans)"," helped you at work. (+6% performance)"),"good");render()}
    else{q.b=cl(q.b-5);ln(q.n+L6(" yardım etmeyi reddetti."," refused to help."),{m:-1},"bad")}});
  d(L6("Dedikodu yap","Gossip"),L6("Riskli","Risky"),()=>{q.b=cl(q.b+6);ln(q.n+L6(" ile dedikodu yaptın."," – you gossiped together."),{m:2},"good");
    if(Math.random()<.25){S.perf=cl(S.perf-4);line(L6("Patron dedikoduyu duydu. (-4% performans)","The boss heard the gossip. (-4% performance)"),"bad");render()}});
  if(a>=18&&q.pa>=18&&q.role==="İş arkadaşı")d("Çıkma teklif et","Şans bağa ve görünüme göre",()=>{askOut(q);if(S.partner&&S.partner.from===q.id)S.cw=S.cw.filter(x=>x!==q)});
  if(!q.friend)d("Arkadaş ol","Şansın bağa göre",()=>{
    if(Math.random()<.4+q.b/200){q.friend=true;q.b=cl(q.b+15);if(!S.people.includes(q))S.people.push(q);line(q.n+" ile arkadaş oldun.","gold")}
    else{q.b=cl(q.b-3);line(q.n+" arkadaşlık teklifini kabul etmedi.","bad")}render()});
  if(q.role==="Patron")d("Zam iste","Performansına bağlı",()=>{
    if(!canAskRaise())return;if(Math.random()<S.perf/130+q.b/500){const pc=rnd(2,4);S.job.s=Math.round(S.job.s*(1+pc/100));line(L6("Patron zam isteğini kabul etti: ","The boss approved your raise: ")+"%"+pc+" · "+TL(S.job.s),"gold")}
    else{apply({m:-3});line(L6("Patron zam isteğini reddetti.","The boss rejected your raise.")+" ("+fxTxt({m:-3})+")","bad")}render()});
  d("Kavga et",L6("Bağ düşer, performans düşer","Bond and performance drop"),()=>{q.b=cl(q.b-25);S.perf=cl(S.perf-5);ln(q.n+L6(" ile kavga ettin."," – you got into a fight."),{m:-3,h:-1},"bad")});
  relWrap(b);b.push(...OK);
  modal(q.n+" ("+q.role+")","İlişki: "+q.b+"/100 · "+q.pa+" yaşında · "+L6("Meslek: ","Job: ")+pjob(q)+" · "+(q.tr=q.tr||R(TRAITS)),b);
}
function openCw(){
  ensureCw();
  pgOpen(()=>({title:L6("İŞ ARKADAŞLARI","COWORKERS"),
    intro:'<div class="row cur"><span class="ic">💼</span><span class="tx"><b>'+esc(S.job?S.job.n:"")+'</b><small>'+L6("Performans: ","Performance: ")+S.perf+'%</small></span></div>',
    rows:(S.cw||[]).filter(q=>!q.dead).map(q=>({ic:pface(q),t:q.n,bond:q.b,d:q.role+" · "+pjob(q)+" · "+q.pa+" yaşında",f:()=>cwModal(q)}))}));
}
/* kendi işletmem: sayfa */


ROWS.find(r=>r[1]==="Kendi İşini Kur")[3]=bizOpen;
/* İş sekmesinde işletme ve iş arkadaşları satırları */
const _do=drawOcc;drawOcc=function(){_do();const ol=$("occ").querySelector(".ol");if(!ol)return;
  const nx=[...ol.children].find(e=>!e.classList.contains("cur")),
  mk=(ic,t,d,f)=>{const b=document.createElement("button");b.className="row cur";b.innerHTML='<span class="ic">'+ic+'</span><span class="tx"><b>'+esc(t)+'</b><small>'+esc(d)+'</small></span><span class="ch">›</span>';b.onclick=f;ol.insertBefore(b,nx)};
    if(S.biz)mk("🏢",S.biz.n+L6(" işletmem"," – my business"),L6("Sermaye: ","Capital: ")+TL(S.biz.inv)+(S.biz.last!=null?" · "+L6("Son yıl: ","Last year: ")+(S.biz.last>=0?"+":"")+TL(S.biz.last):""),()=>{PG=[];bizPage()})};
L6("İş arkadaşı","Coworker");L6("Patron","Boss");L6("Sonuç","Result");
Object.entries(TX6).forEach(([k,v])=>{if(/^\s|\s$/.test(k)){for(let i=PH.length-1;i>=0;i--)if(PH[i][0]===k)PH.splice(i,1);PH.push([k,v])}else EX[k]=v});
PH.sort((a,b)=>b[0].length-a[0].length);WR=null;

/* ===== v7: işletme yönetimi, portföy, ev kiralama/satış, iş sayfası, devam eden hayat ilişkileri ===== */
const L7=LX;
const barSvg=vals=>{const W=300,Hh=100,n=vals.length,mx=Math.max(1,...vals.map(Math.abs)),st=(W-10)/n,bw=Math.min(28,st-3),z=Hh/2+5;
  let s='<svg viewBox="0 0 '+W+' '+(Hh+10)+'" width="100%" role="img"><line x1="0" x2="'+W+'" y1="'+z+'" y2="'+z+'" stroke="rgba(255,255,255,.35)"/>';
  vals.forEach((v,i)=>{const h=Math.max(1,Math.abs(v)/mx*(Hh/2-4)),x=5+i*st+(st-bw)/2;s+='<rect x="'+x+'" y="'+(v>=0?z-h:z)+'" width="'+bw+'" height="'+h+'" rx="3" fill="'+(v>=0?"#27a844":"#d1495b")+'"/>'});
  return s+"</svg>"};
const chartCard=(t,vals,note)=>(vals.length&&(typeof vals[0]!=="object"||vals[0].v.length))?'<div class="tg" style="margin:0 0 8px"><h3>'+t+'</h3>'+lineChart(vals)+(note?'<small style="color:var(--mut)">'+note+'</small>':"")+'</div>':"";
/* işletme: gelir, gider, vergi */



/* portföy ve evler */
function sellAll(){initMkt();const pv=portVal(),c=portCost();
  if(pv<=0)return modal(L7("Portföy","Portfolio"),L7("Satacak yatırımın yok.","You have no investments to sell."),OK);
  modal(L7("Tüm portföyü sat","Sell entire portfolio"),L7("Satış tutarı: ","Proceeds: ")+TL(pv)+"\n"+L7("Kâr/zarar: ","Profit/loss: ")+(pv-c>=0?"+":"")+TL(pv-c),[
   {t:L7("Hepsini sat","Sell all"),p:1,f:rp(()=>{let t=0;MK_ALL.forEach(m=>{const u=S.inv[m.id]||0;if(u>0){t+=Math.round(u*S.px[m.id]);S.inv[m.id]=0;S.cost[m.id]=0}});S.p+=t;const pl=t-c;
     line(L7("Tüm portföyü sattın. (+","You sold your entire portfolio. (+")+TL(t)+", "+(pl>=0?L7("kâr: ","profit: ")+"+":L7("zarar: ","loss: ")+"-")+TL(Math.abs(pl))+")",pl>=0?"gold":"bad");render()})},
   {t:L7("Vazgeç","Cancel")}])}

const _po=pgOpen;pgOpen=function(b){return _po(()=>{const r=b();

  if(r.rows&&r.rows.some(x=>x.ic==="✅"))r.rows.forEach(x=>{if(x.ic==="✅")x.f=()=>openOwned(x.t)});
  return r})};
const _ny7=nextYear;nextYear=function(){const r=_ny7();
  if(S&&!S.dead){
    if(S.rent){let t=0;t=collectPropertyRent();if(t>0){S.p+=t;line(L7("Kira geliri: ","Rental income: ")+"+"+TL(t),"gold")}}
    if(S.px){S.pfh=S.pfh||[];const pv=Math.round(portVal()),c=Math.round(portCost());if(pv>0||c>0||S.pfh.length){S.pfh.push({y:S.age,v:pv,c});if(S.pfh.length>30)S.pfh.shift()}}
    render()}
  return r};
/* iş sayfası */
jobWork=function(){
  if(!S.job)return;PG=[];
  pgOpen(()=>{ensureCw();const j=rk(S.job),lad=!(j.part||j.mil),nd=L7("Vazgeç","Cancel");
    const rows=[{ic:"👥",t:L7("İş Arkadaşları","Coworkers"),d:(S.cw||[]).length+L7(" kişi"," people"),f:openCw}];
    if(lad)rows.push({ic:"📈",t:L7("Terfi iste","Ask for a promotion"),d:j.rk<5?L7("Sonraki: ","Next: ")+RK[j.rk+1]+j.b0:L7("Zirvedesin","You're at the top"),f:rp(()=>promote(false))});
    rows.push(
     {ic:"💪",t:"Çok çalış",d:"Performans ve stres artar · -3 mutluluk, -2 sağlık",f:rp(()=>{if(S.worked){line("Bu yıl zaten çok çalıştın.","bad");return}S.worked=true;const g=(S.lifePlan?.stress||0)>=70?rnd(1,4):rnd(6,12);S.perf=cl(S.perf+g);apply({m:-3,h:-2});line("Çok çalıştın, performansın arttı. (+"+g+"% performans, -3 mutluluk, -2 sağlık)","good");render();check()})},
     ...(hasRegularEmployment()?[planRow("💼","Çalışma hayatı","Tempo, terfi ve teklifler",planWork)]:[]),
     {ic:"⏱️",t:"Fazla mesai yap",d:"+"+TL(overtimeNet(j.s))+" · -4 mutluluk, -2 sağlık",f:rp(()=>{if(!canOvertime())return;S.p+=overtimeNet(j.s);apply({m:-4,h:-2});line("Fazla mesai yaptın. (+"+TL(overtimeNet(j.s))+", -4 mutluluk, -2 sağlık)","bad");render();check()})},
     {ic:"💰",t:"Zam iste",d:"Performansına bağlı",f:rp(()=>{if(!canAskRaise())return;if(Math.random()<S.perf/130){const pc=rnd(2,4);S.job.s=Math.round(S.job.s*(1+pc/100));line("Zam isteğin kabul edildi: %"+pc+". Yeni maaş "+TL(S.job.s),"gold")}else{apply({m:-3});line("Zam isteğin reddedildi. (-3 mutluluk)","bad")}render()})},
     {ic:"🚪",t:"İstifa et",d:j.n,f:()=>modal("İstifa et",L7("İşinden ayrılmak istediğine emin misin?","Are you sure you want to quit your job?"),[{t:"İstifa et",f:rp(()=>{line(j.n+" işinden ayrıldın.");S.job=null;PG=[];$("pg").classList.remove("on");render()})},{t:nd,p:1}])});
    return{title:L7("İŞİM","MY JOB"),
     intro:'<div class="row cur"><span class="ic">💼</span><span class="tx"><b>'+esc(j.n)+'</b><small>Performans: '+S.perf+'% · '+TL(j.s)+'/yıl'+(lad?' · '+L7("Basamak ","Level ")+(j.rk+1)+'/6':'')+'</small><div class="pf"><i style="width:'+S.perf+'%"></i></div></span></div>',rows}})};
const _do7=drawOcc;drawOcc=function(){_do7();if((S.biz||inSch())&&!S.job){const ol=$("occ").querySelector(".ol");[...ol.children].forEach(e=>{if(e.tagName==="DIV"&&/Şu an işsizsin/.test(e.textContent))e.remove()})}};
/* devam eden hayatta arkadaş ve ilişkiler */
const _ca2=contAs;
contAs=function(kid){_ca2(kid);
  const a=S.age,mkF=(role,age)=>{const f=Math.random()<.5;return Pn(role,FN(f)+" "+SN(),f?1:0,Math.max(0,age),rnd(30,75))};
  if(a>=5)proposeFriend(mkF("Arkadaş",a+rnd(-2,2)));
  if(a>=18&&!S.partner&&Math.random()<.55){const pf=pickG();S.partner={n:FN(pf)+" "+SN(),b:rnd(50,85),f:pf};if(a>=24&&Math.random()<.5)S.married=true}
  if(a>=5)line(L7("Yeni hayatında insanlarla tanışmaya başlayabilirsin.","You can begin meeting people in your new life.")+(S.partner?" "+S.partner.n+(S.married?L7(" eşin."," is your spouse."):L7(" sevgilin."," is your partner.")):""),"gold");
  render()};
PH.sort((a,b)=>b[0].length-a[0].length);WR=null;

/* ===== v8: çizgi grafik, derin işletme, mülk yönetimi, iş derinliği ===== */
const L8=LX;
/* --- araba yokken araba eventleri çıkmasın --- */
const CARS=["Araba","Sedan","Spor araba","Lüks araba"],BOATS=["Sürat teknesi","Yelkenli","Yat"];
const hasCar=()=>S.assets.some(n=>CARS.includes(n));
