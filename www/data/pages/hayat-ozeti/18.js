function mkGP(){
  const sn=S.name.split(" ").slice(1).join(" "),L=S.people,bb=L.find(x=>x.role==="Baba"),an=L.find(x=>x.role==="Anne");
  const bp=bb?bb.pa:30,ap=an?an.pa:28,msn=SN();
  const mk=(role,f,a0,su)=>({n:FN(f)+" "+su,f,role,age0:a0,dth:rnd(68,92)});
  return [mk("Büyükbaba",0,bp+rnd(22,32),sn),mk("Büyükanne",1,bp+rnd(20,30),sn),mk("Büyükbaba",0,ap+rnd(22,32),msn),mk("Büyükanne",1,ap+rnd(20,30),msn)];
}

function genRec(){
  const L=S.people,O=r=>L.filter(x=>r.includes(x.role)).map(nodeOf);
  return{gp:gpNodes(),parents:O(["Anne","Baba"]),me:{n:S.name,f:S.f,age:S.age,job:S.job?S.job.n:"",city:S.city,home:S.home||"Türkiye"},
    spouse:S.partner?{n:S.partner.n,f:pfOf(S.partner),married:S.married}:null,sibs:O(["Kız kardeş","Erkek kardeş"]),kids:O(["Oğul","Kız"])};
}

function deathBtns(){
  const b=[];
  (S.people||[]).filter(x=>!x.dead&&(x.role==="Oğul"||x.role==="Kız")).forEach(q=>{
    b.push({t:"Devam et: "+q.n,sub:(q.f?"Kızın":"Oğlun")+" · "+q.pa+" yaşında",p:1,f:()=>contAs(q)})});
  b.push({t:"⏪ Zaman makinesi",sub:"Geri dön ve farklı karar ver",f:timeMachine});
  b.push({t:"Yeni hayata başla",p:b.length?0:1,f:start});
  return b;
}

function splitHomeEstate(live){
 const homes=syncPropertyUnits().map(u=>({...u,layout:propertyLayout(u)}));
 const other=S.assets.filter(n=>!HOMES.includes(n));
 const otherValue=other.reduce((n,name)=>{const a=ALLA.find(x=>x.n===name);return n+(a?sellVal(a):0)},0);
 const shares=live.map(child=>({child,units:[],value:0,cash:0}));
 homes.sort((a,b)=>propertyValue(b)-propertyValue(a));
 for(const u of homes){
  if(!shares.length)break;
  const heir=shares.reduce((a,b)=>a.value<=b.value?a:b);
  heir.units.push(u);heir.value+=propertyValue(u);
 }
 const retainedOther=live.length===1?otherValue:0;
 const total=Math.max(0,Math.round(S.p+otherValue-retainedOther+shares.reduce((n,h)=>n+h.value,0)));
 const allowance=Math.round(1500000*wm());
 const settlement=Math.round(Math.max(0,Math.min(total,allowance*4)-allowance)*.20+Math.max(0,total-allowance*4)*.45);
 const net=total-settlement,baseShare=Math.floor(net/Math.max(1,live.length));
 shares.forEach((h,i)=>{
  h.net=baseShare+(i<net%live.length?1:0);
  h.cash=h.net-h.value;
 });
 return {shares,settlement,baseShare,other,net:net+retainedOther};
}

function contAs(kid){
  const old=S,rec=lineageRecord(genRec()),anc=[...(old.anc||[]),rec],L=old.people;
  const kids=L.filter(x=>x.role==="Oğul"||x.role==="Kız"),live=kids.filter(x=>!x.dead);
  const multipleHeirs=live.length>1;
  const {shares,settlement,baseShare,other}=splitHomeEstate(live);
  const heir=shares.find(h=>h.child===kid)||shares.find(h=>h.child.id===kid.id);
  if(!heir)return;
  const share=heir.cash;
  const oldPar=L.filter(x=>x.role==="Anne"||x.role==="Baba"),oldSib=L.filter(x=>/kardeş/.test(x.role));
  const home=old.home||"Türkiye",loc=old.loc||{city:old.city,ctry:home},asm=[...(multipleHeirs?[]:other),...heir.units.map(u=>u.name)];
  const oz=old.z,ofam=old.p>3000000?2:old.p>300000?1:0,oname=old.name,oage=old.age,of=old.f;
  const opf=old.partner?pfOf(old.partner):!of,opn=old.partner?old.partner.n:null;
  start({name:kid.n,f:!!kid.f,city:old.city,country:home});
  S.age=kid.pa;S.home=home;S.loc=loc;S.city=old.city;S.anc=anc;passLineage(old);S.gp=[];S.p=share;S.assets=asm;S.propertyUnits=heir.units;S.propertySequence=old.propertySequence||0;S.fam=ofam;
  if(kid.heredity){
   S.z=kid.heredity.z;S.g=kid.heredity.g;S.familyRisks=[...kid.heredity.risks];
  }else{S.z=cl((oz+rnd(25,85))/2+rnd(-6,6));S.g=cl(rnd(35,90))}
  updatePropertyRentFlags();
  const P=[];
  const op=Pn(of?"Anne":"Baba",oname,of?1:0,oage,80);op.dead=true;op.died=S.age;P.push(op);
  const pf=kid.parF!==undefined?kid.parF:opf,pn0=kid.par||opn||FN(pf),pn=pn0.indexOf(" ")<0?pn0+" "+SN():pn0;
  P.push(Pn(pf?"Anne":"Baba",pn,pf?1:0,Math.max(S.age+18,oage+rnd(-4,3)),70));
  kids.filter(x=>x!==kid).forEach(x=>{const q=Pn(x.f?"Kız kardeş":"Erkek kardeş",x.n,x.f,x.pa,60);q.dead=x.dead;q.died=x.died;if(!x.dead){const h=shares.find(y=>y.child===x);q.inheritedFromPreviousLife=h.net;q.inheritedHomes=h.units;q.inheritedCash=h.cash;}P.push(q)});
  oldPar.forEach(x=>{const q=Pn(x.f?"Büyükanne":"Büyükbaba",x.n,x.f,x.pa,50);q.dead=x.dead;q.died=x.died;P.push(q)});
  oldSib.forEach(x=>{const r=of?(x.f?"Teyze":"Dayı"):(x.f?"Hala":"Amca");const q=Pn(r,x.n,x.f,x.pa,45);q.dead=x.dead;q.died=x.died;P.push(q)});
  S.people=P;S.cls=[];
  if(S.age>=6&&S.age<18)mkClass(1);
  $("log").innerHTML="";yr();
  line(oname+" hayatını kaybetti. Artık "+kid.n+" olarak devam ediyorsun.","gold");
  if(settlement)line("Miras kesintisi: -"+TL(settlement),"bad");
  if(multipleHeirs)line("Miras "+live.length+" çocuk arasında paylaştırıldı. Kişi başına yaklaşık "+TL(baseShare)+".","gold");
  for(const h of shares)line(h.child.n+" · "+(h.units.map(u=>u.name+" "+u.layout).join(", ")||"Ev yok")+" · "+(h.cash<0?"Denkleştirme ve kesinti borcu ":"Nakit ")+TL(Math.abs(h.cash)),h.cash<0?"bad":"gold");
  ["mnu","occ","rls"].forEach(i=>$(i).classList.remove("on"));
  render();
}

function treeHtml(){
  const A=S.anc||[];
  const cur={me:{n:S.name,f:S.f,age:S.age,dead:S.dead,job:S.job?S.job.n:""},
    spouse:S.partner?{n:S.partner.n,f:pfOf(S.partner),married:S.married,age:null}:null,
    sibs:S.people.filter(x=>/kardeş/.test(x.role)).map(nodeOf),
    kids:S.people.filter(x=>x.role==="Oğul"||x.role==="Kız").map(nodeOf)};
  const G=[...A,cur];
  const parents=A.length?A[0].parents:S.people.filter(x=>x.role==="Anne"||x.role==="Baba").map(nodeOf);
  const gp=A.length?A[0].gp:gpNodes();
  const pn=(x,tag,cls)=>{const ea=x.age!=null?x.age:30;
    return `<div class="fn ${cls||""}${x.dead?" dead":""}"><span class="e">${pface({dead:x.dead,pa:ea,f:x.f})}</span><span class="tt"><b>${esc(x.n)}</b><small>${esc(tag||x.role||"")}${x.age!=null?" · "+x.age+" yaşında"+(x.dead?" · †":""):""}</small></span></div>`};
  const couple=(a,b,mar)=>`<div class="fc">${a}${b?`<div class="hr">${mar?"💍":"♥"}</div>${b}`:""}</div>`;
  const li=(h,ch)=>`<li>${h}${ch&&ch.length?`<ul>${ch.join("")}</ul>`:""}</li>`;
  const leaf=x=>li(couple(pn(x)));
  const meNode=i=>{
    const g=G[i],isCur=i===A.length,me={...g.me,dead:isCur?g.me.dead:true};
    const tag=(isCur?"Sen":"⭐ Oynadığın karakter")+(g.me.job?" · "+g.me.job:"");
    const sp=g.spouse?pn(g.spouse,g.spouse.married?"Eş":"Sevgili"):"";
    const kids=(g.kids||[]).map(k=>(i+1<G.length&&G[i+1].me.n===k.n)?meNode(i+1):leaf(k));
    return li(couple(pn(me,tag,"me"),sp,g.spouse&&g.spouse.married),kids);
  };
  const g0=G[0];
  const sibs=(g0.sibs||[]).map(leaf);
  const par=parents.length?li(couple(pn(parents[0]),parents[1]?pn(parents[1]):""),[...sibs,meNode(0)])
    :null;
  let root;
  if(par&&gp.length){
    const gc=[];for(let i=0;i<gp.length;i+=2)gc.push(couple(pn(gp[i]),gp[i+1]?pn(gp[i+1]):""));
    root=`<li><div class="fg">${gc.join("")}</div><ul>${par}</ul></li>`;
  }else root=par||meNode(0);
  return `<div class="ft"><ul>${root}</ul></div>`;
}

function openTree(){PG=[];pgOpen(()=>({title:"SOY AĞACI",intro:treeHtml(),rows:[]}))}
