// Her satır bir plan, iki olası anı ve bir hatıra içerir.
const DAY_TRIPS = [
 ['photo','📸','Fotoğraf kabinine gir','Dört poz boyunca ne zaman flaş patlayacağını çözemedin. Son karede sadece alnın var.','Son karede kabinin önünden geçen köpek bile kameraya gülümsedi.','Dört karelik şerit'],
 ['cook','🥞','Krep çevirme yarışına katıl','Krep tavana yapıştı. Jüri yükseklik dalında ödül vermedi.','Krep havada iki tur attı. Bir çocuk imzanı istedi.','Minik spatula'],
 ['run','🗺️','Şehirde hazine ara','Eski harita seni artık yerinde olmayan bir çeşmeye götürdü.','Çeşmenin arkasındaki gizli kutuya adını yazdın.','Mühürlü harita'],
 ['stage','🎙️','Sokakta muhabirlik yap','Günün sorusunu sorarken mikrofonun kapalı olduğunu fark ettin.','Bir simitçinin hayat hikâyesi için meydandaki herkes sustu.','Basın kartı'],
 ['garden','🌻','Tohum takasına uğra','Etiketler karıştı. Bir süre ne suladığın sürpriz kalacak.','Yıllardır aranan çizgili domatesin son tohumları sana kaldı.','Tohum zarfı'],
 ['chess','♟️','Parkta hızlı satranç oyna','Rakibin üç hamlede mat etti. Dördüncü hamlesi çay söylemek oldu.','Son saniyede kaleni feda ettin. Parkın şampiyonu rövanş istedi.','Tahta kale'],
 ['photo','🌒','Ayı fotoğraflamaya çık','Eve dönünce en net karenin sokak lambası olduğunu gördün.','Bir kuş tam ayın önünden geçerken deklanşöre bastın.','Ay kartpostalı'],
 ['cook','🥣','Kör tadıma katıl','Büyük bir özgüvenle armuda patates dedin.','Reçeldeki gizli malzemeyi buldun. Tarif sahibi fısıldayarak seni tebrik etti.','Tarif kartı'],
 ['run','🪁','Uçurtma uçur','Uçurtma seninle aynı fikirde değildi. Yürüyerek gezdirdin.','Rüzgârı yakaladın. Meydanın üstünde tek bir kırmızı nokta kaldı.','Kırmızı kuyruk'],
 ['stage','🎬','Sessiz filmde figüran ol','Yönetmen sessiz filmde fazla konuştuğunu söyledi.','Bir kaş hareketinle başrolün sahnesini çaldın.','Film şeridi'],
 ['garden','🌿','Teraryum atölyesine git','Minik ormanın camı buğulandı. Artık bir sis ormanın var.','Avuç içi kadar bir vadinin ortasına yosundan ada yaptın.','Cam bahçe'],
 ['chess','🧩','Şifreli sandığı aç','Kilidin şifresini buldun ama sandığı ters tutuyormuşsun.','Son ipucunu kimse görmeden çözdün. İçinden bir sonraki sandığın anahtarı çıktı.','Pirinç anahtar'],
 ['photo','🐾','Sokak kedilerinin portresini çek','Fotoğraf arşivin artık yirmi yedi kuyruktan oluşuyor.','Bir esnemeyi yakaladın. Fotoğrafı görenler minik bir aslan sandı.','Pati baskısı'],
 ['cook','🍦','Yeni dondurma tadı dene','Turşulu dondurmayı ilk ve son deneyen kişi oldun.','Kavrulmuş fındıkla vişneyi karıştırdın. Tezgâhta sıra oluştu.','İmzalı külah'],
 ['run','🛼','Paten pistine çık','Korkulukla ayrılmaz ikili oldunuz.','Müzik biterken tek ayak üzerinde tam tur attın.','Pist bilekliği'],
 ['stage','🪄','Sihirbazın yardımcısı ol','Kaybolması gereken mendil cebinden sarkıyordu.','Sihirbazın unuttuğu numarayı doğaçlama tamamladın.','Mor mendil'],
 ['garden','🌳','Mahallede fidan dik','Tabelayı ters çaktın. Ağacın adını sadece karıncalar okuyabiliyor.','Diktiğin fidanın gölgesi için şimdiden bankın yeri seçildi.','Ahşap isimlik'],
 ['chess','🔍','Dedektiflik oyununa katıl','En çok şüphelendiğin kişi oyunun görevlisi çıktı.','Tanıkların saatlerindeki farkı yakalayıp vakayı çözdün.','Küçük büyüteç'],
 ['photo','🌧️','Yağmurda yansıma avına çık','Tam eğildin, bir otobüs geçti. Yansıma artık üstünde.','Su birikintisinde şehrin baş aşağı bir kopyasını yakaladın.','Gümüş baskı'],
 ['cook','🥟','Mantı kapatma masasına otur','Bir mantıya bütün iç harcı sığdırdın. Masada derin bir sessizlik oldu.','Tepsideki minik mantıların hepsi aynı boyda çıktı.','Desenli önlük'],
 ['run','🏁','Çuval yarışına gir','Çuval bitiş çizgisine senden önce ulaştı.','Son sıçrayışınla iki kişiyi geçtin. Spikerin sesi kısıldı.','Damalı kurdele'],
 ['stage','🎭','Doğaçlama sahnesine çık','Sana ağaç rolü verdiler. Heyecandan yaprak döktün.','Üç kelimeden bir mahkeme komedisi çıkardın. Seyirciler jüri oldu.','Altın maske'],
 ['garden','💐','Kır çiçeklerinden taç ör','Taç dağıldı ama yakan için bir papatya kaldı.','Tacı görenler sıraya girdi. Bir saatliğine festivalin çiçekçisi oldun.','Çiçekli taç'],
 ['chess','🧱','Dev kule oyununu dene','İlk taşı çektin. Kuleyle birlikte seyircinin çayı da sallandı.','Herkesin imkânsız dediği taşı tek parmakla çektin.','Numaralı blok']
];
function tripsAllowed(){return S.age>=7&&!S.dead&&!S.jail}
function tripFriends(){
 return [...new Set([S.partner,...(S.people||[])])].filter(q=>q&&!q.dead&&!q.enemy&&!q.friendPattern?.distance&&q.pa>=6&&Number.isFinite(q.b)&&
  (q===S.partner||lifeFriend(q)||/^(Anne|Baba|Arkadaş|En yakın arkadaş|Kardeş|Ağabey|Abla|Erkek kardeş|Kız kardeş|Oğul|Kız)$/i.test(q.role)));
}
function tripName(q){return q?q.n+' ('+(q===S.partner?(S.married?'Eş':'Sevgili'):q.role)+')':'Tek başına'}
function tripBook(){
 const b=S.tripAlbum??={entries:[],collected:[]};
 if(b.age!==S.age){
  b.age=S.age;
  const last=new Map(b.entries.map(e=>[e.id,e.age]));
  const pool=DAY_TRIPS.map((r,id)=>({id,score:(last.get(id)??-200)+Math.random()})).sort((a,b)=>a.score-b.score);
  b.offers=[];
  for(const {id} of pool){
   if(!b.offers.some(i=>DAY_TRIPS[i][0]===DAY_TRIPS[id][0]))b.offers.push(id);
   if(b.offers.length===3)break;
  }
  queueLifeSave();
 }
 return b;
}
function takeTrip(id,q,age){
 if(!tripsAllowed()||age!==S.age||(q&&!tripFriends().includes(q)))return;
 const b=tripBook();
 if(b.done===age||!b.offers.includes(id))return;
 b.done=age;
 const [skill,ic,title,miss,hit,gift]=DAY_TRIPS[id];
 const win=Math.random() < 0.5 + 0.004*cl(S.hobbyBook?.skills?.[skill]||0);
 const fresh=win&&!b.collected.includes(id);
 if(fresh)b.collected.push(id);
 const before=S.m,bond=q?.b;
 apply({m:win?3:1});
 if(q)q.b=cl(q.b+(win?5:3));
 if(q?.outingDue>=age)finishOuting(q,true);
 const delta='Mutluluk +'+Math.round(S.m-before)+(q?' · İlişki +'+Math.round(q.b-bond):'');
 const entry={id,age,who:tripName(q),story:win?hit:miss,gift:win?gift:'',delta};
 b.entries.push(entry);
 line(ic+' '+entry.who+' · '+entry.story+' '+delta+(fresh?' · Yeni hatıra: '+gift:''),'good');
 render();pgDraw();queueLifeSave();
}
function tripMemory(e){
 return {ic:DAY_TRIPS[e.id][1],t:e.age+' yaş · '+e.who,d:e.story+' '+e.delta+(e.gift?' · 🎁 '+e.gift:''),disabled:true};
}
function openDayTrips(){
 if(!tripsAllowed())return;
 let friend=pendingOuting()||null;
 pgOpen(()=>{
  const b=tripBook(),age=S.age,people=tripFriends(),done=b.done===age;
  if(!people.includes(friend))friend=null;
  const rows=done?[tripMemory(b.entries[b.entries.length-1]),{ic:'📅',t:'Bu yılki plan tamam',d:'Yeni planlar bir yaş büyüdüğünde gelir.',disabled:true}]:[
   {ic:'👥',t:tripName(friend),d:friend?.outingDue?'🤞 Gezi sözü · '+friend.outingDue+' yaşının sonuna kadar':people.length?'Dokunarak yol arkadaşını değiştir · Yılda bir plan':'Yılda bir ücretsiz plan',disabled:!people.length,
    f:()=>{friend=people[people.indexOf(friend)+1]||null;pgDraw()}},
   ...b.offers.map(id=>{
    const [key,ic,t]=DAY_TRIPS[id];
    return {ic,t,d:HOBBY_CLUBS[key][1]+' · '+(b.collected.includes(id)?'✓ '+DAY_TRIPS[id][5]:'🎁 Hatıra kazanabilirsin'),f:()=>takeTrip(id,friend,age)};
   })];
  rows.push({ic:'📖',t:'Anı albümü · '+b.collected.length+'/'+DAY_TRIPS.length,d:b.entries.length?'Geçmiş gezilerini ve hatıralarını gör':'Beceri arttıkça hatıra şansı yükselir.',disabled:!b.entries.length,
   f:()=>pgOpen(()=>({title:'ANI ALBÜMÜ',rows:b.entries.slice().reverse().map(tripMemory)}))});
  return {title:'BUGÜN NE YAPSAK?',rows};
 });
}
