

let S;
const MK="hs_meta";
let META={gems:100,owned:[],gift:""};
try{const m=JSON.parse(localStorage.getItem(MK));if(m)META={...META,...m}}catch(e){}
function saveMeta(){try{localStorage.setItem(MK,JSON.stringify(META))}catch(e){}}
function addGems(n){META.gems+=n;saveMeta()}
const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));


function yr(){const d=document.createElement("div");d.className="yr";dl(d);d.textContent="Yaş: "+S.age;$("log").appendChild(d)}
let _ld=0;const dl=d=>{d.style.animationDelay=(_ld++*.1)+"s";setTimeout(()=>{_ld=0},0)};
function line(t,c){const d=document.createElement("div");d.className="ln "+(c||"");dl(d);d.textContent=t;$("log").appendChild(d);$("log").scrollTop=1e9}
function fxTxt(fx){
  const n={h:"Sağlık",m:"Mutluluk",z:"Zeka",g:"Görünüm"};
  return Object.keys(fx).map(k=>k==="p"?(fx.p>0?"+":"")+TL(fx.p):(fx[k]>0?"+":"")+fx[k]+" "+n[k]).join(", ");
}
function apply(fx){for(const k in fx){if(k==="p")S.p+=fx.p;else S[k]=cl(S[k]+fx[k])}}
function stage(){const a=S.age;if(S.jail>0)return "Hapiste ("+S.jail+" yıl kaldı)";return a<5?"Bebek":a<6?"Anaokulu":a<10?"İlkokul":a<14?"Ortaokul":a<18?"Lise":S.uni?"Üniversite öğrencisi":S.job?S.job.n:a>=65?"Emekli":"İşsiz"}
function render(){
  $("av").textContent=S.f?"👩":"👨";
  $("name").textContent=S.name+" 🌳";
  $("meta").textContent=stage()+" · "+S.age+" yaş · "+LOC().city;
  $("money").textContent=TL(S.p);$("money").style.color=S.p<0?"var(--red)":"var(--gold)";
  const face=v=>v>=80?"😆":v>=60?"🙂":v>=40?"😐":v>=20?"😟":"😵";
  $("bars").innerHTML=[["m","Mutluluk","😊"],["h","Sağlık","❤️"],["z","Zeka","🧠"],["g","Görünüm","✨"]].map(([k,n,ic])=>{const v=S[k];
    return `<div class="sr"><em>${n}</em><u>${ic}</u><div class="sb"><b style="width:${v}%;background:${v>=50?"#27a844":v>=25?"#e8943a":"#d1495b"}"></b><span>${v}%</span></div></div>`}).join("");
}
function modal(title,text,btns){
  const s=$("sheet");s.innerHTML=`<h2></h2><p></p>`;s.style.animation="none";void s.offsetWidth;s.style.animation="";
  s.querySelector("h2").textContent=title;s.querySelector("p").textContent=text;
  btns.forEach(b=>{const e=document.createElement("button");if(b.p)e.className="p";
    e.innerHTML="<span></span>"+(b.sub?"<small></small>":"");e.firstChild.textContent=b.t;if(b.sub)e.querySelector("small").textContent=b.sub;
    e.onclick=()=>{$("modal").classList.remove("on");b.f&&b.f()};s.appendChild(e)});
  $("modal").classList.add("on");
}
function eventAllowedForAge(ev,age){
  const range=ev.a||[18,120];
  if(age<range[0]||age>range[1]||ev.adultOnly&&age<18)return false;
  if(age>=18)return true;
  return !ev.worldEvent&&!ev.costsMoney&&!ev.c.some(c=>(c.fx&&c.fx.p<0)||(c.w&&c.w[2]&&c.w[2].p<0));
}
function choose(ev){
  if(!eventAllowedForAge(ev,S.age))return;
  S.seen.push(ev.t);if(S.seen.length>10)S.seen.shift();
  (S.eventLastAge??={})[ev.t]=S.age;
  if(ev.once)S.once.push(ev.t);
  modal(ev.t,typeof ev.d==="function"?ev.d():ev.d,ev.c.map(c=>({t:c.t,sub:c.w?(ev.hideOdds?"":"Sonuç değişebilir"):(ev.hideOdds?"":(c.fx?fxTxt(c.fx):"")),f:()=>{
    let fx=c.fx||{},m=c.m;
    if(c.w){const p=typeof c.w[0]==="function"?c.w[0]():c.w[0];if(Math.random()<p){m=c.w[1];fx=c.w[2]}}
    apply(fx);
    const tx=fxTxt(fx);
    line(m+(tx?" ("+tx+")":""),(fx.h<0||fx.m<0||fx.p<0)?"bad":"good");
    if(c.uni)S.uni=true;
    if(c.run)c.run();
    render();check();}})));
}
