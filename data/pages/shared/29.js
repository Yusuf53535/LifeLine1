

/* --- üst bar: konum rozeti --- */
const _r8=render;render=function(){_r8();if(S){const l=LOC(),e=$("locChip");if(e){const t=(FLAG[l.ctry]||"🌍")+" "+l.city;if(e.textContent!==t)e.textContent=t}}};
/* --- çizgi grafik --- */
let _lc=0;
function lineChart(vals){
  const sr=(typeof vals[0]==="object"?vals:[{n:"",c:"#c4b5fd",v:vals}]).map(s=>({...s,v:s.v.slice(-20)}));
  const WW=320,HH=130,pl=10,pr=10,pt=10,pb=12,id="lg"+(++_lc);
  const all=sr.flatMap(s=>s.v),mx0=Math.max(0,...all),mn0=Math.min(0,...all),pad=(mx0-mn0||1)*.08,mx=mx0+pad,mn=mn0-(mn0<0?pad:0);
  const n=Math.max(...sr.map(s=>s.v.length));
  const X=i=>n<2?WW/2:pl+(WW-pl-pr)*i/(n-1),Y=v=>pt+(HH-pt-pb)*(mx-v)/(mx-mn);
  const f1=v=>v.toFixed(1);
  const path=s=>{let d="";s.v.forEach((v,i)=>{const x=X(i),y=Y(v);if(!i)d+="M"+f1(x)+" "+f1(y);else{const px=X(i-1),py=Y(s.v[i-1]),cx=(px+x)/2;d+="C"+f1(cx)+" "+f1(py)+","+f1(cx)+" "+f1(y)+","+f1(x)+" "+f1(y)}});return d};
  let o='<svg viewBox="0 0 '+WW+' '+HH+'" width="100%" role="img" style="display:block;overflow:visible"><defs>';
  sr.forEach((s,i)=>{o+='<linearGradient id="'+id+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s.c+'" stop-opacity=".38"/><stop offset="1" stop-color="'+s.c+'" stop-opacity="0"/></linearGradient>'});
  o+='</defs>';
  for(let g=0;g<4;g++){const y=pt+(HH-pt-pb)*g/3;o+='<line x1="'+pl+'" x2="'+(WW-pr)+'" y1="'+f1(y)+'" y2="'+f1(y)+'" stroke="rgba(255,255,255,.08)"/>'}
  o+='<line x1="'+pl+'" x2="'+(WW-pr)+'" y1="'+f1(Y(0))+'" y2="'+f1(Y(0))+'" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 3"/>';
  sr.forEach((s,i)=>{
    if(!s.v.length)return;const last=s.v.length-1;
    if(last>0&&(sr.length===1||s.area))o+='<path d="'+path(s)+" L"+f1(X(last))+" "+f1(Y(0))+" L"+f1(X(0))+" "+f1(Y(0))+' Z" fill="url(#'+id+i+')"/>';
    if(last>0)o+='<path d="'+path(s)+'" fill="none" stroke="'+s.c+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    s.v.forEach((v,j)=>{o+='<circle cx="'+f1(X(j))+'" cy="'+f1(Y(v))+'" r="'+(j===last?4:2)+'" fill="'+s.c+'"'+(j===last?' stroke="#fff" stroke-width="1.5"':"")+'/>'});
  });
  o+="</svg>";
  if(sr.length>1||sr[0].n)o+='<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;font-size:12px;color:var(--mut)">'+sr.map(s=>'<span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+s.c+';margin-right:5px"></i>'+s.n+'</span>').join("")+'</div>';
  return o;
}
const ro8=(ic,t,d,f,ch)=>({ic,t,d,f,ch});
/* --- mülkler: durum, restore, kiralama, satış --- */
const ICO={home:"🏠",car:"🚗",boat:"⛵",lux:"💎"};
const getA=n=>ALLA.find(z=>z.n===n);
const kindOf=n=>HOMES.includes(n)?"home":CARS.includes(n)?"car":BOATS.includes(n)?"boat":"lux";
const cond=n=>{S.cond=S.cond||{};return S.cond[n]==null?100:S.cond[n]};
const sellVal=x=>Math.round(x.c*(.55+.45*cond(x.n)/100)*.85);
const restCost=x=>Math.max(500,Math.round(x.c*.12*(100-cond(x.n))/100*assetCount(x.n)));
const rentInc=x=>Math.round(x.c*.05*(.5+cond(x.n)/200));


openOwned=function(name){
  const x=getA(name);if(!x)return;
  pgOpen(()=>{
    if(!S.assets.includes(name))return{title:name,rows:[]};
    S.rent=S.rent||{};S.cond=S.cond||{};
    const k=kindOf(name),home=k==="home",rented=!!S.rent[name],c=cond(name),sv=sellVal(x),rc=restCost(x),inc=rentInc(x),rows=[],nd=L8("Vazgeç","Cancel");
    if(home)rows.push(ro8("🔑",rented?L8("Kiracıyı çıkar","Evict tenant"):L8("Kiraya ver","Rent it out"),
      rented?L8("Şu an kirada · yıllık ","Currently rented · yearly ")+TL(inc):L8("Yıllık kira geliri: ","Yearly rent income: ")+TL(inc)+(c<30?L8(" · durum çok kötü"," · condition too poor"):""),
      rp(()=>{
        if(rented){delete S.rent[name];line(name+L8(" için kiracı çıkarıldı."," – tenant removed."),"bad")}
        else{
          if(c<30){line(L8("Durumu çok kötü, kiracı bulunamadı. Önce restore et.","Condition is too poor; no tenant found. Restore it first."),"bad");return}
          S.rent[name]=1;line(name+L8(" kiraya verildi. Yıllık gelir: "," rented out. Yearly income: ")+TL(inc),"gold");
        }
        render()})));
    rows.push(ro8("🛠️",L8("Restore et","Restore"),c>=100?L8("Mükemmel durumda","In perfect condition"):TL(rc)+" · "+L8("durum %","condition %")+c+" → %100",
      c>=100?()=>{}:()=>modal(name,L8("Restore maliyeti: ","Restoration cost: ")+TL(rc)+"\n"+L8("Durum %","Condition %")+c+" → %100",[
        {t:L8("Restore et","Restore"),p:1,f:rp(()=>{
          if(S.p<rc){line(L8("Restore için yeterli paran yok.","You can't afford the restoration."),"bad");return}
          S.p-=rc;S.cond[name]=100;apply({m:2});line(name+L8(" restore edildi. (-"," restored. (-")+TL(rc)+", "+fxTxt({m:2})+")","good");render()})},
        {t:nd}]),
      c>=100?"":undefined));
    rows.push(ro8("🏷️",L8("Sat","Sell"),L8("Satış değeri ","Sell value ")+TL(sv),()=>modal(name,L8("Satış değeri ","Sell value ")+TL(sv)+(c<100?"\n"+L8("Durum %","Condition %")+c+L8(" · önce restore edersen daha çok kazanırsın"," · restoring first would raise the price"):""),[
      {t:L8("Sat","Sell"),p:1,f:rp(()=>{S.p+=sv;removeOneAsset(name);if(!assetCount(name)){delete S.rent[name];delete S.cond[name];}PG.pop();line(name+L8(" satıldı. (+"," sold. (+")+TL(sv)+")","gold");render()})},
      {t:nd}])));
    return{title:name,
     intro:'<div class="row cur"><span class="ic">'+ICO[k]+'</span><span class="tx"><b>'+esc(name)+'</b><small>'+L8("Yeni fiyat: ","List price: ")+TL(x.c)+' · '+L8("Değer: ","Value: ")+TL(sv)+'</small><small>'+L8("Durum %","Condition %")+c+(home?' · '+L8("Kira: ","Rent: ")+(rented?L8("Kirada","Rented"):L8("Boş","Empty")):'')+'</small><div class="pf"><i style="width:'+c+'%;background:'+(c>=60?"#27a844":c>=30?"#e8943a":"#d1495b")+'"></i></div></span></div>'
      +(home&&!rented&&S.assets.filter(n=>HOMES.includes(n)&&!S.rent[n]).length===1?'<div class="row cur"><span class="ic">ℹ️</span><span class="tx"><small>'+L8("Tek evini kiraya verirsen kendi kiranı ödersin.","If you rent out your only home, you will pay rent yourself.")+'</small></span></div>':''),rows};
  });
};
/* --- iş (çalışan) derinliği --- */

