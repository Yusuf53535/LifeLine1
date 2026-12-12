function mkPeople(){
  const sn=S.name.split(" ")[1],L=[];
  L.push(Pn("Anne",FN(1)+" "+sn,1,rnd(22,35),rnd(60,90)));
  L.push(Pn("Baba",FN(0)+" "+sn,0,rnd(24,38),rnd(50,90)));
  for(let i=rnd(0,2);i>0;i--){const f=Math.random()<.5;L.push(Pn(f?"Kız kardeş":"Erkek kardeş",FN(f)+" "+sn,f?1:0,rnd(1,8),rnd(40,80)))}
  return L;
}

function addPerson(role){
  if(role!=="Yeğen"&&S.people.filter(x=>!x.dead&&/arkadaş/i.test(x.role)).length>=6)return;
  const f=Math.random()<.5,sn=role==="Yeğen"?S.name.split(" ")[1]:SN(),a=S.age;
  const n=FN(f)+" "+sn;
  S.people.push(Pn(role,n,f?1:0,role==="Yeğen"?0:Math.max(0,a+rnd(-2,2)),rnd(40,60)));
  line(role==="Yeğen"?"Yeni bir yeğenin oldu: "+n+".":n+" ile arkadaş oldun.","gold");
}

function drawRel(){
  const relationshipAge=k=>{
    const q=k==="partner"?S.partner:S.people.find(x=>(k[0]==="d"?"d":"p")+x.id===k);
    if(!q)return "";
    const source=k==="partner"&&q.from?(S.people.find(x=>x.id===q.from)||(S.cls||[]).find(x=>x.id===q.from)):null;
    const age=Number.isFinite(q.pa)?q.pa:source&&Number.isFinite(source.pa)?source.pa:S.age;
    return " · "+age+" yaş";
  };
  const sec=t=>`<div class="sec">${t}</div>`;
  const row=(k,ic,n,role,sub,b,dead)=>`<button class="row" data-k="${k}"${dead?" disabled":""}><span class="ic">${ic}</span><span class="tx"><b>${esc(n)}</b> <span class="rl">(${esc(role)})${relationshipAge(k)}</span><small>${dead?sub:'İlişki<span class="rb"><i style="width:'+b+'%"></i></span>'}</small></span><span class="ch">${dead?"⋯":"›"}</span></button>`;
  const act=(k,ic,t,d)=>`<button class="row" data-k="${k}"><span class="ic">${ic}</span><span class="tx"><b style="display:block">${t}</b><small>${d}</small></span><span class="ch">›</span></button>`;
  const L=S.people,live=L.filter(x=>!x.dead);
  let h=whoHtml()+'<div class="oh"><button class="x" id="rlsx" aria-label="Kapat">✕</button><h2>İLİŞKİLER</h2></div><div class="ol">';
  if(S.age>12&&!S.partner)h+=act("meet","💘","Biriyle tanış","Görünümün şansını etkiler");
  if(S.age>=5)h+=act("friend","🤝","Arkadaş edin","Yeni insanlarla tanış");
  if(S.partner)h+=sec(S.married?"Eş":"Sevgili")+row("partner",((S.partner.f===undefined?!S.f:S.partner.f)?"👩":"👨"),S.partner.n,S.married?"Eş":"Sevgili","",S.partner.b);
  const fam=live.filter(x=>["Anne","Baba","Kız kardeş","Erkek kardeş","Üvey kardeş"].includes(x.role));
  if(fam.length)h+=sec("Aile")+fam.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const ext=live.filter(x=>["Büyükanne","Büyükbaba","Teyze","Dayı","Hala","Amca","Gelin","Damat"].includes(x.role)&&S.partner?.from!==x.id);
  if(ext.length)h+=sec("Geniş aile")+ext.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const cousins=live.filter(x=>["Kuzen","Uzak kuzen","Uzak akraba"].includes(x.role)&&S.partner?.from!==x.id);
  if(cousins.length)h+=sec("Kuzenler ve uzak akrabalar")+cousins.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const fr=live.filter(x=>/arkadaş/i.test(x.role)&&!/kardeş/.test(x.role));
  if(fr.length)h+=sec("Arkadaşlar")+fr.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const ex=live.filter(x=>/^(Eski eş|Eski sevgili)$/.test(x.role)&&S.partner?.from!==x.id);
  for(const role of ["Eski eş","Eski sevgili"]){const list=ex.filter(x=>x.role===role);if(list.length)h+=sec(role==="Eski eş"?"Eski eşler":"Eski sevgililer")+list.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("")}
  const associates=live.filter(x=>["İş ortağı","Eski iş ortağı"].includes(x.role));
  if(associates.length)h+=sec("İş ortakları")+associates.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const kd=live.filter(x=>x.role==="Oğul"||x.role==="Kız");
  if(kd.length)h+=sec("Çocuklar")+kd.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const ne=live.filter(x=>x.role==="Yeğen");
  if(ne.length)h+=sec("Yeğenler")+ne.map(x=>row("p"+x.id,pface(x),x.n,x.role,"",x.b)).join("");
  const dd=L.filter(x=>x.dead);
  if(dd.length)h+=sec("Rahmetli ilişkiler")+dd.map(x=>row("d"+x.id,"☠️",x.n,x.role,(S.age-x.died)+" yıl önce vefat etti",0,1)).join("");
  $("rls").innerHTML=h+"</div>";
  $("rlsx").onclick=()=>$("rls").classList.remove("on");
  $("rls").querySelectorAll("[data-k]").forEach(e=>{const k=e.dataset.k;e.onclick=()=>{
    if(k==="meet")rp(meet)();else if(k==="friend")rp(makeFriend)();else if(k==="partner")partnerMenu();else person(S.people.find(x=>"p"+x.id===k))}});
}

function openRel(){if(S.dead)return;drawRel();$("rls").classList.add("on")}

function makeFriend(){if(Math.random()<.7)addPerson("Arkadaş");else line("Yeni bir arkadaş edinemedin.","bad");render()}

function person(q){
  if(!q)return;
  const a=S.age,b=[],par=q.role==="Anne"||q.role==="Baba",kid=q.role==="Yeğen"||((q.role==="Oğul"||q.role==="Kız")&&q.pa<18);
  const d=(t,sub,f)=>b.push({t,sub,f});
  d("Vakit geçir","+3 mutluluk",()=>{q.b=cl(q.b+8);apply({m:3});line(q.n+" ile güzel vakit geçirdin. (+3 mutluluk)","good");render()});
  d("Sohbet et","İlişki artar",()=>{q.b=cl(q.b+4);apply({m:1});line(q.n+" ile sohbet ettin. (+1 mutluluk)","good");render()});
  if(a>=18)d("Hediye al","-2.000 ₺",()=>{if(S.p<2000){line("Yeterli paran yok.","bad");return}S.p-=2000;q.b=cl(q.b+10);apply({m:2});line(q.n+" için hediye aldın. (-2.000 ₺, +2 mutluluk)","good");render()});
  if(datingAgeAllowed(a,q.pa)&&/arkadaş/i.test(q.role)&&!/kardeş/.test(q.role))d("Çıkma teklif et","Şans bağa ve görünüme göre",()=>askOut(q));
  if(!kid&&a>=12)d("Para iste","Bağa göre kabul eder",()=>{
    if(Math.random()<q.b/100*.8){const g=par?rnd(3000,30000):rnd(500,5000);S.p+=g;q.b=cl(q.b-3);line(q.n+" sana "+TL(g)+" verdi.","gold")}
    else{q.b=cl(q.b-6);line(q.n+" para vermeyi reddetti. (ilişki azaldı)","bad")}render()});
  if(!kid)d("Tartış","İlişki azalır, -2 mutluluk",()=>{q.b=cl(q.b-12);apply({m:-2});line(q.n+" ile tartıştın. (-2 mutluluk)","bad");render()});
  b.push(...OK);
  relWrap(b);
  modal(q.n+" ("+q.role+")","İlişki: "+q.b+"/100 · "+q.pa+" yaşında · "+(q.tr=q.tr||R(TRAITS)),b);
}

function partnerMenu(){
  const P=S.partner;if(!P)return;
  const a=S.age,b=[],pay=c=>{if(a>=18){if(S.p<c){line("Yeterli paran yok.","bad");return false}S.p-=c}return true};
  const d=(t,sub,f)=>b.push({t,sub,f});

  d("Randevuya çık",a>=18?"-2.000 ₺ · +8 mutluluk":"+8 mutluluk",()=>{if(!pay(2000))return;P.b=cl(P.b+10);apply({m:8});line(P.n+" ile güzel bir akşam geçirdin. (+8 mutluluk)","good");render()});
  if(a>=18)d("Hediye al","-5.000 ₺",()=>{if(!pay(5000))return;P.b=cl(P.b+12);apply({m:2});line(P.n+" için hediye aldın. (-5.000 ₺, +2 mutluluk)","good");render()});
  d("Para iste","Bağa göre kabul eder",()=>{
    if(P.b>=50&&Math.random()<P.b/130){const g=rnd(3000,25000);S.p+=g;P.b=cl(P.b-4);line(P.n+" sana "+TL(g)+" verdi.","gold")}
    else{P.b=cl(P.b-8);line(P.n+" para vermeyi reddetti. (ilişki azaldı)","bad")}render()});
  if(!S.married&&a>=20&&P.b>=60)d("Evlen","Düğün 400.000 ₺",()=>{if(S.p<400000){line("Düğün için yeterli paran yok.","bad");return}S.p-=400000;S.married=true;P.b=cl(P.b+15);apply({m:12});line(P.n+" ile evlendiniz! (+12 mutluluk)","gold");render()});

  d("Tartış","-12 bağ, -3 mutluluk",()=>{P.b=cl(P.b-12);apply({m:-3});line(P.n+" ile tartıştın. (-3 mutluluk)","bad");render();check()});
  d("İlişkiyi bitir",P.n,()=>{line(P.n+" ile yollarınızı ayırdınız. (-8 mutluluk)","bad");apply({m:-8});S.partner=null;S.married=false;render();check()});
  b.push(...OK);
  relWrap(b);
  modal(P.n+" ("+(S.married?"Eş":"Sevgili")+")","İlişki: "+P.b+"/100 · "+(P.tr=P.tr||R(TRAITS)),b);
}

