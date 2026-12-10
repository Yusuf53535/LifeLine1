


const ROWS=[["🎓","Eğitim","YKS'ye gir, üniversiteye yerleş",edu],["🧢","Serbest İşler","Hızlı para kazan",gigs],["📞","İş Danışmanı","İş danışmanını ziyaret et",recr],["💵","İşler","Tam zamanlı iş ilanlarına bak",jobsGate],["🛡️","Askerlik","Orduya katıl",milit],["🕐","Yarı Zamanlı İşler","Saatlik iş ilanlarına bak",part],["🏅","Spor kariyeri","Profesyonel sporcu ol",sportsCareer],["🎩","Özel Kariyerler","Özel bir kariyer bul",spec]];


$("jobb").onclick=openOcc;
let PID=0;
function Pn(role,n,f,pa,b){return{id:++PID,role,n,f,pa,b,dead:false,died:0}}


const whoHtml=()=>`<div class="who"><div class="wi"><div style="color:var(--ac);font-weight:800;font-size:19px">${S.name}</div><div style="color:var(--ac);font-size:14px">${stage()}</div></div><div class="mn"><div style="color:${S.p<0?"var(--red)":"var(--gold)"};font-weight:800;font-size:22px">${TL(S.p)}</div><small>Banka Bakiyesi</small></div></div>`;
const pface=q=>q.dead?"☠️":q.pa<4?"👶":q.pa<13?(q.f?"👧":"👦"):q.pa<60?(q.f?"👩":"👨"):(q.f?"👵":"👴");


function meet(){
  if(Math.random()<.25+S.g/200){const pf=pickG(),n=FN(pf).split(" ")[0];S.partner={n,b:rnd(40,60),f:pf,pa:S.age};apply({m:8});line(n+" ile tanıştın ve çıkmaya başladınız. (+8 mutluluk)","good")}
  else{apply({m:-3});line("Kimse ilgilenmedi. (-3 mutluluk)","bad")}
  render();
}



const PACKS=[
{id:"zengin",ic:"🏦",n:"Zengin Aile Paketi",d:"Yeni karakterler zengin bir aileyle, 2.000.000 ₺ ve +10 görünümle başlar.",c:150},
{id:"dahi",ic:"🧠",n:"Dahi Paketi",d:"Yeni karakterlerin zekası 90+ başlar.",c:150},
{id:"sporcu",ic:"🏅",n:"Sporcu Paketi",d:"Sağlık 95+, görünüm +10 ile başlarsın.",c:120},
{id:"macera",ic:"🧭",n:"Macera Eventleri",d:"6 yeni event: dağ, ada, hazine haritası ve daha fazlası.",c:200}];
const mc=()=>META.owned.includes("macera");
