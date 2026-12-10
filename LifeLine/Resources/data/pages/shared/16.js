

const slotKey=i=>"hs_slot"+i;

function writeSlot(i){try{localStorage.setItem(slotKey(i),JSON.stringify({S,log:$("log").innerHTML,t:Date.now()}));return true}catch(e){modal("Kayıt başarısız","Tarayıcı depolaması kullanılamıyor.",[{t:"Kapat",p:1}]);return false}}

function buy(id){
  const k=PACKS.find(x=>x.id===id),ok=[{t:"Kapat",p:1}];
  if(META.owned.includes(id))return modal(k.n,"Bu paketi zaten aldın.",ok);
  if(META.gems<k.c)return modal(k.n,"Yeterli elmasın yok. Elmas kazanmak için hayatını tamamla ya da günlük hediyeni al.",ok);
  modal(k.n,k.d,[{t:"Satın al",sub:k.c+" 💎",p:1,f:()=>{META.gems-=k.c;META.owned.push(id);saveMeta();drawMenu()}},{t:"Vazgeç"}]);
}
let NS={g:"",co:"",c:"",n:""};
const chips=(id,L,cur)=>`<div class="chips" id="${id}">${L.map(([v,t,ic])=>`<button type="button" class="chip${cur===v?" on":""}" data-v="${esc(v)}">${ic?`<span>${ic}</span> `:""}${esc(t)}</button>`).join("")}</div>`;
const ddHtml=(id,items,cur)=>{const c=items.find(x=>x[0]===cur)||items[0];return `<div class="dd" id="${id}"><button type="button" class="ddb" id="${id}b"><span>${c[2]} ${esc(c[1])}</span><i>▾</i></button><div class="ddl">${items.map(([v,t,ic])=>`<button type="button" class="ddo${v===c[0]?" on":""}" data-v="${esc(v)}"><span>${ic}</span> ${esc(t)}</button>`).join("")}</div></div>`};
let mv="main";

$("menuBtn").onclick=()=>{mv="main";drawMenu();$("mnu").classList.add("on")};
let PG=[];
function pgOpen(b){PG.push(b);pgDraw()}

function pgDraw(){
  const b=PG[PG.length-1],o=$("pg");
  if(!b){o.classList.remove("on");return}
  const {title,intro,rows:rawRows}=b();
  let propertyCardSeen=false;
  const rows=["VARLIKLAR","ASSETS"].includes(title)?rawRows.filter(row=>{
    if(row.f!==openMyAssets&&!["Mülklerim","My Properties"].includes(row.t))return true;
    if(propertyCardSeen)return false;
    propertyCardSeen=true;return true;
  }):rawRows;
  o.dataset.pageTitle=title;
  if(title==="VARLIKLAR")rows.sort((a,b)=>(b.t==="Finans"?1:0)-(a.t==="Finans"?1:0));
  o.innerHTML=(title==="KİŞİ"?"":whoHtml())+`<div class="oh"><button class="x" id="pgx" aria-label="Geri">${PG.length>1?"‹":"✕"}</button><h2>${title}</h2></div><div class="ol">${intro||""}${rows.map((r,i)=>`<button class="row ${r.cardClass||""}" data-k="${i}" ${r.disabled?'disabled aria-disabled="true"':''}>${r.html||`<span class="ic">${r.ic}</span><span class="tx"><b>${r.t}</b><small>${r.d}</small>${r.bond!==undefined?relationshipListBar(r.bond):""}</span><span class="ch">${r.ch===undefined?"›":r.ch}</span>`}</button>${r.after||""}`).join("")}</div>`;
  $("pgx").onclick=()=>{PG.pop();pgDraw()};
  o.querySelectorAll("[data-k]").forEach(e=>e.onclick=()=>{const r=rows[+e.dataset.k];if(!r.disabled)r.f()});
  o.querySelectorAll("[data-school-club]").forEach(e=>e.onclick=()=>schoolClubRows()[+e.dataset.schoolClub].f());
  o.classList.add("on");
}
const ASSETS=[
{ic:"🏠",t:"Evler",d:"Köy evinden yalıya",items:[{n:"Köy evi",c:900000,fx:{m:3}},{n:"Kırsal müstakil ev",c:1600000,fx:{m:4}},{n:"Stüdyo daire",c:3500000,fx:{m:5}},{n:"Daire",c:6000000,fx:{m:8}},{n:"Bahçeli müstakil ev",c:9000000,fx:{m:10}},{n:"Dubleks",c:12000000,fx:{m:11}},{n:"Rezidans dairesi",c:14000000,fx:{m:12,g:1}},{n:"Deniz manzaralı yazlık",c:18000000,fx:{m:13,g:1}},{n:"Çiftlik evi",c:25000000,fx:{m:13}},{n:"Villa",c:30000000,fx:{m:14,g:2}},{n:"Taş konak",c:45000000,fx:{m:15,g:2}},{n:"Penthouse",c:70000000,fx:{m:16,g:2}},{n:"Boğaz köşkü",c:250000000,fx:{m:18,g:2}},{n:"Yalı",c:600000000,fx:{m:20,g:2}}]},
{ic:"🚗",t:"Arabalar",d:"Araç satın al",items:[{n:"Araba",c:900000,fx:{m:6,g:2}},{n:"Sedan",c:1800000,fx:{m:7,g:2}},{n:"Spor araba",c:7000000,fx:{m:9,g:3}},{n:"Lüks araba",c:18000000,fx:{m:12,g:4}}]},
{ic:"⛵",t:"Tekneler",d:"Denizin tadını çıkar",items:[{n:"Sürat teknesi",c:5000000,fx:{m:8}},{n:"Yelkenli",c:10000000,fx:{m:10,g:1}},{n:"Yat",c:150000000,fx:{m:18,g:3}}]},
{ic:"💎",t:"Lüks Eşyalar",d:"Telefon, saat, mücevher",items:[{n:"Son model telefon",c:70000,fx:{m:4,g:1}},{n:"Kol saati",c:300000,fx:{m:2,g:3}},{n:"Mücevher",c:600000,fx:{m:4,g:4}}]}];
const ALLA=ASSETS.flatMap(c=>c.items);

const ACTS=[
{ic:"🧠",t:"Zihin ve Beden",d:"Kendini geliştir",items:[
 {t:"Kitap oku",a:5,fx:{z:3,m:2},msg:"Kitap okudun."},{t:"Spor yap",a:5,fx:{h:4,g:2},msg:"Spor yaptın."},
 {t:"Meditasyon",a:12,fx:{m:5,h:1},msg:"Meditasyon yaptın."},{t:"Yoga",a:12,fx:{h:3,m:3,g:1},c:3000,msg:"Yoga yaptın."},
 {t:"Dil kursu",a:12,fx:{z:5},c:12000,msg:"Dil kursuna gittin."}]},
{ic:"🩺",t:"Doktor",d:"Sağlığını koru",items:[
 {t:"Check-up",a:10,fx:{h:8},c:8000,msg:"Check-up yaptırdın.",popup:true},{t:"Psikolog",a:14,fx:{m:10},c:3500,msg:"Psikologla konuştun."},
 {t:"Diyetisyen",a:14,fx:{h:5,g:3},c:3000,msg:"Diyetisyene gittin."}]},
{ic:"💇",t:"Güzellik ve Bakım",d:"Görünümünü yenile",items:[
 {t:"Kuaför",a:16,fx:{g:6},c:1500,msg:"Kuaföre gittin."},{t:"Cilt bakımı",a:16,fx:{g:4,m:2},c:4500,msg:"Cilt bakımı yaptırdın."}]},
{ic:"💉",t:"Estetik",d:"Görünümünü değiştir",items:[
 {t:"Diş beyazlatma",a:18,fx:{g:4},c:8000,msg:"Dişlerini beyazlattırdın."},{t:"Lazer epilasyon",a:18,fx:{g:3,m:2},c:15000,msg:"Lazer epilasyon yaptırdın."},
 {t:"Dudak dolgusu",a:18,fx:{g:5},c:12000,risk:[.08,{g:-4,m:-4}],msg:"Dudak dolgusu yaptırdın."},{t:"Botoks",a:25,fx:{g:6},c:15000,risk:[.06,{g:-4}],msg:"Botoks yaptırdın."},
 {t:"Cilt gençleştirme",a:30,fx:{g:6},c:25000,msg:"Cilt gençleştirme yaptırdın."},{t:"Saç ekimi",a:18,fx:{g:9},c:90000,risk:[.1,{g:-3,m:-4}],msg:"Saç ekimi yaptırdın."},
 {t:"Gülüş tasarımı",a:18,fx:{g:10,m:3},c:150000,risk:[.08,{g:-5,h:-3}],msg:"Gülüş tasarımı yaptırdın."},{t:"Göz kapağı estetiği",a:25,fx:{g:7},c:120000,risk:[.1,{g:-6,m:-4}],msg:"Göz kapağı ameliyatı oldun."},
 {t:"Liposuction",a:21,fx:{g:10,h:-3},c:180000,risk:[.15,{g:-8,h:-10,m:-6}],msg:"Liposuction oldun."},{t:"Burun estetiği",a:18,fx:{g:14,h:-2},c:200000,risk:[.12,{g:-10,h:-8,m:-8}],msg:"Burun ameliyatı oldun."},
 {t:"Yüz germe",a:40,fx:{g:14,h:-2},c:400000,risk:[.15,{g:-12,h:-8,m:-8}],msg:"Yüz germe ameliyatı oldun."}]},
{ic:"🎉",t:"Eğlence",d:"Biraz rahatla",items:[
 {t:"Arkadaşlarla vakit geçir",a:5,fx:{m:6},c:1000,msg:"Arkadaşlarınla çay içtin."},{t:"Sinemaya git",a:8,fx:{m:4},c:600,msg:"Sinemaya gittin."},
 {t:"Konsere git",a:14,fx:{m:9},c:3000,msg:"Konsere gittin."}]},
{ic:"🧭",t:"Kimlik",d:"Kendini keşfet",items:[{t:"Cinsel yönelimini seç",a:12,special:"orient"}]},
{ic:"✈️",t:"Seyahat",d:"Şehirlere ve ülkelere uç",items:[{t:"Uçak bileti al",a:18,special:"travel"}]},
{ic:"🕶️",t:"İllegal",d:"Suç işle, sonuçlarına katlan",items:[
 {t:"Cep telefonu çal",a:14,crime:{p:.65,g:[10000,30000],j:[1,2]}},{t:"Dükkan soy",a:16,crime:{p:.45,g:[40000,120000],j:[2,4]}},
 {t:"Gasp et",a:16,crime:{p:.5,g:[5000,25000],j:[2,6]}},{t:"Araba çal",a:18,crime:{p:.35,g:[150000,400000],j:[2,5]}},
 {t:"Dolandırıcılık yap",a:18,crime:{p:.4,g:[100000,500000],j:[3,7]}},{t:"Banka soy",a:18,crime:{p:.12,g:[2000000,8000000],j:[8,15]}},
 {t:"Bir kişiyi öldür",a:18,crime:{p:.35,g:[0,0],j:[15,30],m:-12,kill:1}},
 {t:"Tanıdığını öldür",a:18,special:"kill"},{t:"Kiralık katil tut",a:18,special:"hit"}]},
{ic:"🎰",t:"Kumarhane",d:"Şansını dene",items:[
 {t:"Yazı Tura",a:18,cas:"yt"},{t:"Rulet: Renk",a:18,cas:"rk"},{t:"Rulet: Sayı",a:18,cas:"rs"},{t:"Slot makinesi",a:18,cas:"sl"}]}];



function advancedLevel(id){
 return (S.advancedDegrees||[]).reduce((n,d)=>d.id===id?Math.max(n,d.level):n,0);
}



const ju=j=>!j.u||[...(S.previousDegrees||[]).map(degree=>degree.id),S.grad&&!S.uni?S.dept:null].some(id=>id&&(!j.d||j.d.includes(id)));
const OR={straight:"Heteroseksüel",gay:"Eşcinsel",bi:"Biseksüel"};
const okG=f=>S.orient==="bi"||(S.orient==="gay"?f===(S.f?1:0):f!==(S.f?1:0));
const pickG=()=>S.orient==="bi"?(Math.random()<.5?1:0):S.orient==="gay"?(S.f?1:0):(S.f?0:1);

const FLAG={"Türkiye":"🇹🇷","Almanya":"🇩🇪","ABD":"🇺🇸","İngiltere":"🇬🇧","Japonya":"🇯🇵","BAE":"🇦🇪"};
const DEST=[{c:"İstanbul",k:"Türkiye",f:5000},{c:"Ankara",k:"Türkiye",f:4500},{c:"İzmir",k:"Türkiye",f:4500},{c:"Mardin",k:"Türkiye",f:5500},{c:"Antalya",k:"Türkiye",f:4500},{c:"Trabzon",k:"Türkiye",f:5000},{c:"Berlin",k:"Almanya",f:30000},{c:"Londra",k:"İngiltere",f:35000},{c:"New York",k:"ABD",f:65000},{c:"Tokyo",k:"Japonya",f:75000},{c:"Dubai",k:"BAE",f:25000}];
function travel(){
  const here=LOC();
  const rows=DEST.filter(d=>d.c!==here.city).map(d=>({ic:FLAG[d.k],t:d.c+(d.k==="Türkiye"?"":", "+d.k),d:"Bilet: "+TL(d.f)+(d.k==="Türkiye"?"":" · Para birimi: "+CTR[d.k].c),f:()=>fly(d)}));
  if(here.ctry!=="Türkiye"||here.city!==S.city)rows.push({ic:"🏠",t:"Eve dön ("+S.city+")",d:"Bilet: "+TL(10000),f:()=>fly({c:S.city,k:"Türkiye",f:10000})});
  PG=[];pgOpen(()=>({title:"SEYAHAT",intro:`<div class="row cur"><span class="ic">${FLAG[here.ctry]}</span><span class="tx"><b>${here.city}, ${here.ctry}</b><small>Para birimi: ${CTR[here.ctry].c}</small></span></div>`,rows}));
}
function fly(d){
  if(S.p<d.f){line("Bilet için yeterli paran yok.","bad");return}
  const ct=TL(d.f);S.p-=d.f;S.loc={city:d.c,ctry:d.k};apply({m:8});
  PG=[];$("pg").classList.remove("on");
  line(d.c+(d.k==="Türkiye"?"":", "+d.k)+" şehrine uçtun. (-"+ct+", +8 mutluluk)"+(d.k==="Türkiye"?"":" Artık "+CTR[d.k].c+" kullanıyorsun."),"good");render();
}
const yksCalc=()=>{if(ABR()){const s=cl(Math.round(S.gpa*.45+S.z*.35+S.tyt*.2));return{t:s,a:s,s}}const t=cl(S.z*.6+S.tyt*.6),a=cl(S.z*.5+S.ayt*.8);return{t,a,s:cl(Math.round(t*.3+a*.45+S.gpa*.25))}};
const yks=()=>S.yksScore==null?0:S.yksScore;
const parAvg=()=>{const p=(S.people||[]).filter(x=>!x.dead&&(x.role==="Anne"||x.role==="Baba"));return p.length?p.reduce((t,x)=>t+x.b,0)/p.length:50};
const DEPTS=[
{id:"tip",n:"Tıp",y:85,d:"Doktor"},{id:"dis",n:"Diş Hekimliği",y:80,d:"Diş hekimi"},{id:"eczacilik",n:"Eczacılık",y:78,d:"Eczacı"},{id:"hukuk",n:"Hukuk",y:78,d:"Avukat"},
{id:"bilgisayar",n:"Bilgisayar Mühendisliği",y:75,d:"Yazılımcı, veri analisti, mühendis"},{id:"elektrik",n:"Elektrik-Elektronik Müh.",y:70,d:"Yazılımcı, mühendis"},
{id:"havacilik",n:"Pilotaj",y:70,d:"Pilot"},{id:"mimarlik",n:"Mimarlık",y:68,d:"Mimar"},{id:"makine",n:"Makine Mühendisliği",y:65,d:"Mühendis"},
{id:"insaat",n:"İnşaat Mühendisliği",y:62,d:"Mühendis, mimar"},{id:"psikoloji",n:"Psikoloji",y:60,d:"Psikolog"},{id:"isletme",n:"İşletme",y:55,d:"Bankacı, muhasebeci"},
{id:"egitim",n:"Eğitim Fakültesi",y:50,d:"Öğretmen"},{id:"iletisim",n:"İletişim Fakültesi",y:48,d:"Gazeteci"},{id:"hemsirelik",n:"Hemşirelik",y:45,d:"Hemşire"},
{id:"veteriner",n:"Veterinerlik",y:76,d:"Veteriner"},{id:"ucak",n:"Uçak Mühendisliği",y:74,d:"Uçak mühendisi"},{id:"uluslararasi",n:"Uluslararası İlişkiler",y:66,d:"Diplomat"},
{id:"harp",n:"Harp Okulu",y:66,d:"Subay"},{id:"endustri",n:"Endüstri Mühendisliği",y:64,d:"Mühendis"},{id:"fizyoterapi",n:"Fizyoterapi",y:62,d:"Fizyoterapist"},
{id:"kimya",n:"Kimya",y:58,d:"Kimyager, akademisyen, öğretmen"},{id:"fizik",n:"Fizik",y:58,d:"Akademisyen, öğretmen"},{id:"matematik",n:"Matematik",y:60,d:"Veri analisti, akademisyen, öğretmen"},
{id:"polis",n:"Polis Akademisi",y:58,d:"Polis"},{id:"iktisat",n:"İktisat",y:58,d:"Ekonomist, bankacı, akademisyen"},{id:"biyoloji",n:"Biyoloji",y:55,d:"Biyolog, akademisyen, öğretmen"},
{id:"beslenme",n:"Beslenme ve Diyetetik",y:55,d:"Diyetisyen"},{id:"ziraat",n:"Ziraat Mühendisliği",y:52,d:"Ziraat mühendisi"},{id:"spor",n:"Spor Bilimleri",y:50,d:"Antrenör"},
{id:"ebelik",n:"Ebelik",y:44,d:"Ebe, hemşire"},{id:"turizm",n:"Turizm İşletmeciliği",y:42,d:"Otel müdürü"},{id:"tarih",n:"Tarih",y:40,d:"Müze uzmanı, akademisyen, öğretmen"},
{id:"edebiyat",n:"Türk Dili ve Edebiyatı",y:40,d:"Editör, akademisyen, öğretmen"},{id:"sosyoloji",n:"Sosyoloji",y:40,d:"Sosyolog, akademisyen"},{id:"grafik",n:"Grafik Tasarım",y:40,d:"Grafik tasarımcı"},
{id:"sinema",n:"Sinema ve Televizyon",y:35,d:"Film yönetmeni, grafik tasarımcı"},{id:"muzik",n:"Müzik",y:30,d:"Orkestra sanatçısı"},{id:"moda",n:"Moda Tasarımı",y:30,d:"Moda tasarımcısı"},
{id:"sanat",n:"Güzel Sanatlar",y:0,d:"Rahat bir bölüm, mutluluk artar"}];



const gradeStr=()=>{const a=S.age;if(S.uni&&S.dept)return Math.min(4,Math.max(1,a-(S.uniEnd-4)+1))+". sınıf";if(a>=6&&a<18)return (a-5)+". sınıf";return ""};
const inSch=()=>(S.age>=6&&S.age<18)||(S.uni&&S.dept);
function uniRow(){
  if(!inSch())return "";
  return `<button class="row cur" data-k="u"><span class="ic">🏫</span><span class="tx"><b>${S.uni?S.deptN:stage()}</b><small>${gradeStr()} · Not ortalaması: ${S.gpa}%</small><div class="pf"><i style="width:${S.gpa}%"></i></div></span><span class="ch">›</span></button>`;
}

const SCHA=[{id:"sports",ic:"⚽",t:"Spor takımı",a:8,c:0,fx:{h:4,m:4},msg:"Okulun spor takımına katıldın."},
{id:"theater",ic:"🎭",t:"Tiyatro",a:8,c:0,fx:{m:5,g:2},msg:"Okulun tiyatro grubuna katıldın."},
{id:"trip",ic:"🚌",t:"Okul gezisi",a:7,c:0,fx:{m:7,h:1},msg:"Okul gezisi grubuna katıldın."},
{id:"council",ic:"🗳️",t:"Öğrenci temsilciliği",a:12,c:0,fx:{m:3,z:2},msg:"Öğrenci temsilciliğine katıldın."}];

function currentSchoolClubs(){return inSch()?(S.schoolClubs||[]).filter(c=>c.school===schoolClubKey()):[]}
function joinSchoolClub(it){
  if(!inSch()||S.dead||S.age<it.a)return;
  if(S.jail>0)return modal(it.t,"Hapisteyken bunu yapamazsın.",[{t:"Kapat",p:1}]);
  if(currentSchoolClubs().some(c=>c.id===it.id))return openSchoolClub(it.id);
  const members=(S.cls||[]).filter(q=>!q.dead).slice(0,8).map(q=>({n:q.n,f:q.f,pa:q.pa}));
  if(!members.length)for(let i=0;i<6;i++){const f=Math.random()<.5;members.push({n:FN(f)+" "+SN(),f:f?1:0,pa:S.age})}
  S.schoolClubs=S.schoolClubs||[];
  S.schoolClubs.push({id:it.id,school:schoolClubKey(),joinedAge:S.age,members});
  apply(it.fx);line(it.msg+" ("+fxTxt(it.fx)+")","good");render();pgDraw();
  modal(it.t,it.msg+" ("+fxTxt(it.fx)+")",[{t:"Tamam",p:1}]);
}







function classmate(q){
  const isP=S.partner&&S.partner.from===q.id,b=[],a=S.age;
  b.push({t:"Sohbet et",sub:"Bağ artar · +1 mutluluk",f:()=>{q.b=cl(q.b+6);apply({m:1});line(q.n+" ile sohbet ettin. (+1 mutluluk)","good");render()}});
  if(!q.friend)b.push({t:"Arkadaş ol",sub:"Şansın bağa göre",f:()=>{
    if(Math.random()<.55+q.b/200){q.friend=true;q.b=cl(q.b+15);if(!S.people.includes(q))S.people.push(q);line(q.n+" ile arkadaş oldun.","gold")}
    else{q.b=cl(q.b-3);line(q.n+" arkadaşlık teklifini kabul etmedi.","bad")}render()}});
  if(!isP&&a>=14)b.push({t:"Sevgili ol",sub:S.partner?"Zaten bir ilişkin var":!okG(q.f)?"Yönelimine uygun değil":"Şansın görünüm ve bağa göre",f:()=>{
    if(S.partner)return modal(q.n,"Zaten bir ilişkin var. Önce ilişkiyi bitirmelisin.",OK);
    if(!okG(q.f))return modal(q.n,"Bu kişi cinsel yönelimine uygun değil. Yönelimini Aktiviteler > Kimlik bölümünden değiştirebilirsin.",OK);
    if(Math.random()<.25+S.g/250+q.b/250+(q.friend?.15:0)){S.partner={n:q.n,b:cl(Math.max(50,q.b)),f:q.f,pa:q.pa,from:q.id};apply({m:8});line(q.n+" ile çıkmaya başladınız. (+8 mutluluk)","gold")}
    else{q.b=cl(q.b-6);apply({m:-2});line(q.n+" teklifini reddetti. (-2 mutluluk)","bad")}render()}});
  b.push({t:"Birlikte çalış",sub:"+3 not · bağ artar",f:()=>{q.b=cl(q.b+8);S.gpa=cl(S.gpa+3);apply({m:-1});line(q.n+" ile birlikte ders çalıştın. (+3% not, -1 mutluluk)","good");render()}});
  if(a>=8)b.push({t:"Kopya iste",sub:"Yakalanma riski var",f:()=>{
    if(Math.random()<q.b/100*.8){S.gpa=cl(S.gpa+4);q.b=cl(q.b-2);line(q.n+" sana kopya verdi. (+4% not)","good")}
    else{S.gpa=cl(S.gpa-5);apply({m:-4});q.b=cl(q.b-5);line("Kopya çekerken yakalandın! (-5% not, -4 mutluluk)","bad")}render()}});
  b.push({t:"Kavga et",sub:"Bağ düşer · -3 sağlık, -3 mutluluk",f:()=>{q.b=cl(q.b-25);apply({h:-3,m:-3});line(q.n+" ile kavga ettin. (-3 sağlık, -3 mutluluk)","bad");render();check()}});
  if(a>=18)b.push({t:"Hediye al",sub:"-3.000 ₺",f:()=>{if(S.p<3000){line("Yeterli paran yok.","bad");return}S.p-=3000;q.b=cl(q.b+10);apply({m:2});line(q.n+" için hediye aldın. (-3.000 ₺, +2 mutluluk)","good");render()}});
  b.push(...OK);
  relWrap(b);
  modal(q.n,"Sınıf arkadaşı · "+q.pa+" yaşında · bağ "+q.b+"/100",b);
}
function jailTerm(y,why){
  S.jail=y;S.job=null;apply({m:-10});PG=[];$("pg").classList.remove("on");
  line((why||"Yakalandın")+"! "+y+" yıl hapis cezası aldın. (-10 mutluluk)","bad");
}
function crime(it){
  const c=it.crime;
  if(Math.random()<c.p){
    const g=c.g[1]?rnd(c.g[0],c.g[1]):0;S.p+=g;apply({m:c.m||2});
    line(c.kill?"Bir cinayet işledin ve yakalanmadın. (-12 mutluluk)":it.t+": başardın. (+"+TL(g)+")",c.kill?"bad":"gold");
  }else if(Math.random()<.75)jailTerm(rnd(c.j[0],c.j[1]),it.t+" sırasında yakalandın");
  else line(it.t+" girişimin başarısız oldu ama yakalanmadın.","bad");
  render();check();
}
function killed(q){
  if(q.partner){S.partner=null;S.married=false}
  else{q.dead=true;q.died=S.age}
  (S.people||[]).forEach(x=>{if(!x.dead)x.b=cl(x.b-15)});
}
function doKill(q,hit){
  const fam=q.partner||["Anne","Baba","Kız kardeş","Erkek kardeş"].includes(q.role);
  PG=[];$("pg").classList.remove("on");
  if(hit){
    const cost=rnd(500000,1000000);
    if(S.p<cost){line("Kiralık katil "+TL(cost)+" istedi, yeterli paran yok.","bad");render();return}
    S.p-=cost;
    if(Math.random()<.8){killed(q);apply({m:-10});line("Kiralık katil işini bitirdi, "+q.n+" öldü. (-"+TL(cost)+", -10 mutluluk)","bad");
      if(Math.random()<.18)jailTerm(rnd(6,14),"Azmettirici olarak yakalandın")}
    else line("Kiralık katil işi başaramadı, parayı da geri alamadın. (-"+TL(cost)+")","bad");
  }else{
    killed(q);apply({m:-15});
    if(Math.random()<(fam?.4:.55))line(q.n+" öldü ve hakkında şüphelenilmedin. (-15 mutluluk)","bad");
    else jailTerm(rnd(15,30),q.n+" cinayetinden yakalandın");
  }
  render();check();
}
function pickTarget(hit){
  pgOpen(()=>{
    const pool=[...(S.people||[]).filter(x=>!x.dead&&x.role!=="Oğul"&&x.role!=="Kız"),...S.cls.filter(x=>!x.dead&&!(S.people||[]).includes(x))];
    const rows=pool.map(q=>({ic:pface(q),t:q.n,d:q.role+" · "+q.pa+" yaşında",f:()=>modal(q.n,hit?"Kiralık katil 500.000-1.000.000 ₺ istiyor. Devam edilsin mi?":"Bu geri dönüşü olmayan bir karar. Yakalanırsan uzun yıllar hapis yatarsın.",[{t:hit?"Katil tut":"Devam et",f:()=>doKill(q,hit)},{t:"Vazgeç",p:1}])}));
    if(S.partner)rows.unshift({ic:"💔",t:S.partner.n,d:S.married?"Eşin":"Sevgilin",f:()=>modal(S.partner.n,hit?"Kiralık katil 500.000-1.000.000 ₺ istiyor. Devam edilsin mi?":"Bu geri dönüşü olmayan bir karar.",[{t:hit?"Katil tut":"Devam et",f:()=>doKill({n:S.partner.n,role:S.married?"Eş":"Sevgili",partner:true},hit)},{t:"Vazgeç",p:1}])});
    return {title:hit?"KİRALIK KATİL":"HEDEF SEÇ",intro:'<div class="row cur"><span class="ic">⚠️</span><span class="tx"><b>Ağır sonuçlar</b><small>Hapis, mutluluk kaybı ve aile ilişkilerinde zarar</small></span></div>',rows};
  });
}
const _r2=render;render=function(){
  const ow=[...$("bars").querySelectorAll(".sb b")].map(e=>e.style.width);
  _r2();
  [...$("bars").querySelectorAll(".sb b")].forEach((e,i)=>{const nw=e.style.width;
    if(ow[i]&&ow[i]!==nw){e.style.transition="none";e.style.width=ow[i];void e.offsetWidth;e.style.transition="";e.style.width=nw}})};
document.addEventListener("touchstart",()=>{},{passive:true});
["gesturestart","gesturechange","gestureend"].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));
const RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const CAS={
 yt:{ic:"🪙",n:"Yazı Tura",d:"Bir yüz seç. Doğru bilirsen bahsin 2 katını alırsın. Kazanma şansı %47.",opts:[{t:"Yazı",a:"Yazı"},{t:"Tura",a:"Tura"}],
  roll:a=>{const o=a==="Yazı"?"Tura":"Yazı",w=Math.random()<.47;return{mult:w?2:0,txt:"Para "+(w?a:o)+" geldi."}}},
 rk:{ic:"🎡",n:"Rulet: Renk",d:"Kırmızı ya da siyahı seç. Tutarsa 2 kat. Sıfır (yeşil) kasaya gider. Şans yaklaşık %49.",opts:[{t:"Kırmızı",a:"Kırmızı"},{t:"Siyah",a:"Siyah"}],
  roll:a=>{const n=rnd(0,36),c=n===0?"Yeşil":RED.includes(n)?"Kırmızı":"Siyah";return{mult:c===a?2:0,txt:"Top "+n+" ("+c+") geldi."}}},
 rs:{ic:"🎯",n:"Rulet: Sayı",d:"0-36 arası bir sayı seç. Tutarsa 36 kat! Şans yaklaşık %2,7.",num:1,opts:[{t:"Oyna"}],
  roll:a=>{const n=rnd(0,36);return{mult:n===a?36:0,txt:"Top "+n+" geldi."}}},
 sl:{ic:"🎰",n:"Slot makinesi",d:"3 sembol aynıysa 10 kat, üç yedi gelirse 20 kat. İki sembol tutarsa bahsin %80'i geri gelir.",opts:[{t:"Çevir"}],
  roll:()=>{const sy=["🍒","🍋","🔔","⭐","7️⃣"],r=[R(sy),R(sy),R(sy)],u=new Set(r).size,t=r.join(" ");
   if(u===1)return{mult:r[0]==="7️⃣"?20:10,txt:t+" — Jackpot!"};
   if(u===2)return{mult:.8,txt:t+" — İki sembol tuttu."};
   return{mult:0,txt:t}}}
};
function casPlay(gid,arg,bet){
  const G=CAS[gid];
  if(S.p<bet){line("Yeterli paran yok.","bad");return casino(gid)}
  S.p-=bet;
  const r=G.roll(arg),back=Math.round(bet*r.mult),net=back-bet;
  S.p+=back;
  let msg;
  if(net>0){apply({m:2});msg=r.txt+" Kazandın! +"+TL(net);line(msg,"gold")}
  else if(net<0&&back>0){apply({m:-1});msg=r.txt+" Bahsin bir kısmını geri aldın. -"+TL(-net);line(msg,"bad")}
  else{apply({m:-3});msg=r.txt+" Kaybettin. -"+TL(bet);line(msg,"bad")}
  render();check();
  if(S.dead)return;
  casino(gid,msg,bet);
}
function casino(gid,msg,prev){
  const G=CAS[gid],mn=1000;
  if(S.p<mn){$("modal").classList.remove("on");line("Kumar oynamak için en az "+TL(mn)+" gerekir.","bad");return}
  const mx=Math.max(mn,Math.min(Math.floor(S.p/1000)*1000,20000000));
  const nice=v=>{if(v>=mx)return mx;const m=Math.pow(10,Math.max(0,String(Math.round(v)).length-2));return Math.min(mx,Math.max(mn,Math.round(v/m)*m))};
  const at=v=>mx<=mn?mn:nice(mn*Math.pow(mx/mn,v/100));
  const pos=prev&&mx>mn?Math.round(Math.max(0,Math.min(100,100*Math.log(Math.min(prev,mx)/mn)/Math.log(mx/mn)))):0;
  const s=$("sheet");s.style.animation="none";void s.offsetWidth;s.style.animation="";
  s.innerHTML=`<h2>${G.ic} ${G.n}</h2><p>${G.d}</p><div class="bet"><div class="bv" id="bv"></div><input type="range" id="br" min="0" max="100" value="${pos}" aria-label="Bahis miktarı"><div class="bm"><span>${TL(mn)}</span><span>${TL(mx)}</span></div></div>${G.num?'<label for="cn" style="color:var(--mut)">Sayın (0-36)</label><input type="number" id="cn" min="0" max="36" value="7">':""}<div class="cres" id="cres"></div><div class="cgrid" id="cg"></div><button class="p" id="cx" style="margin-top:10px">Kapat</button>`;
  const br=$("br"),bv=$("bv"),upd=()=>{bv.textContent=TL(at(+br.value))};
  br.oninput=upd;upd();
  const cr=$("cres");cr.textContent=msg||"";cr.style.color=msg&&/Kazandın/.test(msg)?"var(--gold)":"var(--red)";
  G.opts.forEach(o=>{const e=document.createElement("button");e.textContent=o.t;
    e.onclick=()=>{let a=o.a;if(G.num)a=Math.max(0,Math.min(36,Math.round(+$("cn").value)||0));casPlay(gid,a,at(+br.value))};
    $("cg").appendChild(e)});
  $("cx").onclick=()=>$("modal").classList.remove("on");
  $("modal").classList.add("on");
}



const RENT={"İstanbul":45510,"Ankara":34440,"İzmir":33369,"Antalya":29306,"Bursa":24207,"Gaziantep":18000,"Konya":18000,"Trabzon":20000,"Mardin":14000};
const HOMES=["Köy evi","Kırsal müstakil ev","Stüdyo daire","Daire","Bahçeli müstakil ev","Dubleks","Rezidans dairesi","Deniz manzaralı yazlık","Çiftlik evi","Villa","Taş konak","Penthouse","Boğaz köşkü","Yalı"];
const UPKEEP={"Stüdyo daire":12000,"Daire":18000,"Villa":120000,"Yalı":500000,"Araba":60000,"Sedan":80000,"Spor araba":150000,"Lüks araba":250000,"Sürat teknesi":80000,"Yelkenli":150000,"Yat":600000};
function yearlyCost(nn){
  if(!S)return{p:[],t:0,d:""};
  const a=S.age,L={ctry:(S.home||"Türkiye"),city:S.city},cf=CF(),ps=[],add=(n,v,nc)=>{if(v>0)ps.push([n,nc?v:v*cf])};
  if(S.street)add("yemek",36000);
  else{
    const own=S.assets.some(n=>HOMES.includes(n)&&!(S.rent&&S.rent[n]));
    const par=(S.people||[]).some(x=>!x.dead&&(x.role==="Anne"||x.role==="Baba"));
    if(a<25&&!S.married&&par&&parAvg()>=40&&!own)add("kişisel harcamalar (ailenle yaşıyorsun)",84000);
    else{
      let food=108000,bills=54000;
      if(S.married){food*=1.5;bills*=1.2}
      if(a>=65)food*=.85;
      if(!own){
        if(S.uni)add("yurt",36000);
        else{
          const avg=L.ctry==="Türkiye"?(RENT[L.city]||18000):(CD[L.ctry]||{rent:90000}).rent,share=(S.job?S.job.s:0)<600000&&!S.married;
          add(share?"kira (ev arkadaşıyla)":"kira",Math.round(avg*(share?.4:.6))*12,true);
        }
      }
      add("yemek",food);add(S.uni&&!own?"ulaşım ve telefon":"faturalar ve ulaşım",S.uni&&!own?30000:bills);
    }
    if(a>=50)add("sağlık",(a-45)*1500);
    add("çocuk masrafı",(S.people||[]).filter(x=>!x.dead&&(x.role==="Oğul"||x.role==="Kız")&&x.pa<18).length*90000);
    add("mülk ve araç masrafları",S.assets.reduce((t,n)=>t+(UPKEEP[n]||0),0));
  }
  const f=nn?1:.95+Math.random()*.1;
  ps.forEach(p=>{p[1]=Math.round(p[1]*f/100)*100});
  return{p:ps,t:ps.reduce((t,p)=>t+p[1],0),d:ps.map(p=>p[0]+" "+TL(p[1])).join(", ")};
}

const kidsU=()=>(S.people||[]).filter(x=>!x.dead&&(x.role==="Oğul"||x.role==="Kız")&&x.pa<18);
