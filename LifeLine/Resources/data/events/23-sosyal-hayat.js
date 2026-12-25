// Duygusal durumlar oyun değerleridir. Yalnızca eşik geçişlerinde günlük satırı eklenir.
function innerLife(){
 return S.innerLife??={anxiety:12,confidence:cl(Math.round(S.upbringing?.confidence??60)),fatigue:0};
}
function innerLabels(x){
 return [x.fatigue>=55?'Tükenmişlik':'',x.anxiety>=55?'Kaygı':'',x.confidence<35?'Özgüven sorunu':''].filter(Boolean);
}
function emotionalImpact(worry,confidence){
 const x=innerLife();
 x.anxiety=cl(x.anxiety+worry);x.confidence=cl(x.confidence+confidence);
}
function innerYear(p){
 const x=innerLife();
 if(x.age===S.age)return;
 x.age=S.age;
 const rest=p.focus==='rest',busy=hasRegularEmployment()&&p.pace===2;
 x.fatigue=cl(x.fatigue+(p.stress>=75?22:busy?10:p.stress>=55?6:-9)-(rest?18:0));
 const worry=(p.stress>=65?13:-5)+(S.age>=18&&S.p<0?9:0)+(S.m<32?8:0)-(rest?10:0);
 const morale=(S.m<35?-6:S.m>=65?3:1)+(S.job&&S.perf<35?-5:0)+(p.focus==='family'?4:0);
 emotionalImpact(worry,morale);
 if(x.fatigue>=55){
  if(hasRegularEmployment())S.perf=cl((S.perf??50)-6);
  if(S.uni||S.age<18)S.gpa=cl((S.gpa??55)-3);
  S.m=cl(S.m-2);
 }
 if(x.anxiety>=55)S.m=cl(S.m-3);
 if(x.confidence<35&&S.job)S.perf=cl((S.perf??50)-2);
 const now=innerLabels(x).join(', ');
 if(now!==x.last&&(now||x.last))line(now?'Zorlandığın konular · '+now+'. Yıllık planda kendine zaman ayırabilirsin.':'Kendini daha dengeli hissediyorsun.',now?'bad':'good');
 x.last=now;
}
function openInnerLife(){
 pgOpen(()=>{
  const x=innerLife(),age=S.age,p=lifePlan(),used=x.care===age;
  function action(ic,t,d,fn){
   return {ic,t,d:used?'Bu yıl kendine zaman ayırdın.':d,disabled:used,f:()=>{
    if(S.dead||S.jail||S.innerLife!==x||S.age!==age||x.care===age)return;
    x.care=age;fn();line(t+' · '+d,'good');planRefresh();
   }};
  }
  return {title:'RUH HALİ',rows:[
   planRow('🔋','Yorgunluk %'+x.fatigue,x.fatigue>=55?'Tükenmişlik motivasyonunu ve performansını düşürüyor.':'Yoğun tempo ve yüksek stres yorgunluğu artırır.'),
   planRow('🌊','Kaygı %'+x.anxiety,x.anxiety>=55?'Kaygı her yıl mutluluğunu düşürüyor.':'Borç, stres ve zor olaylar kaygını etkiler.'),
   planRow('🌱','Özgüven %'+x.confidence,x.confidence<35?'İş performansın ve ek işlerin zorlaşıyor.':'Yakınlarına zaman ayırmak özgüvenini destekler.'),
   action('🌿','Bir hafta sonunu boş bırak','Yorgunluk −18 · Stres −6',()=>{x.fatigue=cl(x.fatigue-18);p.stress=cl(p.stress-6)}),
   action('📓','Endişelerini yaz','Kaygı −16 · Stres −4',()=>{emotionalImpact(-16,0);p.stress=cl(p.stress-4)}),
   action('🎯','Küçük bir hedefi tamamla','Özgüven +12 · Mutluluk +2',()=>{emotionalImpact(0,12);apply({m:2})})
  ]};
 });
}
function shiftingLoyalties(){
 const mother=S.people.find(q=>q.role==='Anne'&&!q.dead),father=S.people.find(q=>q.role==='Baba'&&!q.dead);
 if(!mother||!father)return null;
 const split=S.parentsSplit;
 if(split){
  if(split.closed||S.age<split.due)return null;
  const hurt=split.side==='Anne'?father:split.side==='Baba'?mother:null;
  const text=hurt?hurt.n+' boşanma sırasında kendisini yalnız bıraktığını söylüyor. Bu yıl seni ayrı bir kutlamaya çağırdı.':'İkisi de aynı gün kutlama düzenledi. Aradan yıllar geçti ama takvim hâlâ ikiye bölünüyor.';
  function respond(t,m,ma,pa,worry){
   return turnChoice(t,m,{},()=>{
    split.closed=true;mother.b=cl(mother.b+ma);father.b=cl(father.b+pa);
    emotionalImpact(worry,2);turningBook().records.push({age:S.age,t:'İki davetiye',d:m});
   });
  }
  return turnEvent('İki davetiye',text,[
   respond('İkisine ayrı zaman ayır','İki ayrı sofrada iki kez pasta kestin.',7,7,3),
   respond(hurt?'Kırgın olanla konuş':'İkisini de ara',hurt?'Yıllardır bekleyen konuşmayı yaptınız.':'İkisiyle de kendi planını konuştun.',hurt===mother?14:3,hurt===father?14:3,-6),
   respond('Bu yıl kendi planını yap','İlk kez programını kimseye göre ayarlamadın.',-2,-2,-10)
  ]);
 }
 if(S.age<7||S.age>22||Math.random()>=.065)return null;
 function side(t,m,role,ma,pa,worry){
  return turnChoice(t,m,{m:-3},()=>{
   S.parentsSplit={age:S.age,side:role,due:S.age+rnd(2,5)};
   mother.b=cl(mother.b+ma);father.b=cl(father.b+pa);
   emotionalImpact(worry,role?-3:2);
   turningBook().records.push({age:S.age,t:'Annen ve baban boşandı',d:t});
  });
 }
 return turnEvent('İki ev, bir hafta sonu','Annen '+mother.n+' ve baban '+father.n+' boşandı. İlk hafta sonunu ikisi de seninle geçirmek istiyor.',[
  side('Annemle kal','Annen rahatladı. Baban o akşam telefonunu kısa tuttu.','Anne',10,-12,10),
  side('Babamla kal','Baban sevindi. Annen senin için hazırladığı odayı gösteremedi.','Baba',-12,10,10),
  side('Hafta sonunu böl','İki eve de uğradın. Pazar akşamı hâlâ çantan sırtındaydı.',null,4,4,15),
  side('Taraf seçmek istemediğini söyle','Birbirlerine söyleyeceklerini sana taşıyamayacaklarını anlattın.',null,-2,-2,4)
 ]);
}
function buriedSecret(){
 if(S.age<18||S.age-(S.lastThreat??-10)<4)return null;
 const labels={sibling:'ailendeki gizli kardeşlik bağı',adopted:'evlat edinildiğini açıklayan mektup',debt:'ailenin sakladığı borç',letters:'ailedeki eski küslüğün mektupları'};
 const cases=(S.familySecrets||[]).filter(r=>labels[r.kind]&&!r.public&&!r.settled&&!r.threatClosed&&S.age-r.age>=3);
 const affair=S.affair;
 if(affair&&!affair.exposed&&!affair.threatClosed&&S.partner&&affair.withPartner===S.partner.n&&S.age-affair.since>=3)cases.push(affair);
 if(!cases.length)return null;
 const record=cases.find(r=>r.retry&&r.retry<=S.age)||R(cases);
 if(record.retry?S.age<record.retry:Math.random()>=.2)return null;
 const label=record===affair?'gizli ilişkinin eski mesajları':labels[record.kind];
 const demand=Math.round(Math.max(2000*wm(),Math.min(80000*wm(),S.p*.035))*(record.retry?1.5:1));
 function expose(voluntary){
  record.public=true;record.threatClosed=true;
  if(record===affair){
   const q=S.partner;
   q.b=cl(q.b-(voluntary?12:28));S.affair=null;
   rememberRelationship(q,'betrayal','Eski mesajlar ortaya çıktı.',voluntary?-8:-20);
   line(q.n+' gerçeği öğrendi. Aranızdaki güven sarsıldı.','bad');
  }else{
   record.private=false;
   for(const q of S.people)if(!q.dead&&['Anne','Baba'].includes(q.role))q.b=cl(q.b-(voluntary?2:8));
   line('Ailen sırrın açığa çıktığını öğrendi.','bad');
  }
  apply({m:voluntary?-3:-7});emotionalImpact(voluntary?3:14,-3);
 }
 function respond(t,m,run){
  return turnChoice(t,m,{},()=>{
   S.lastThreat=S.age;record.threatClosed=true;run();
   turningBook().records.push({age:S.age,t:'Şantaj',d:label+' · '+t});
  });
 }
 const options=[
  respond('Mesajları saklayıp şikâyet et','Şikâyette bulundun.',()=>{
   if(Math.random()<.73){line('Hesap kapatıldı. Sırrın sende kaldı.','good');emotionalImpact(-5,4)}
   else expose(false);
  }),
  respond('Önce kendin anlat','Olanları senden duydular.',()=>expose(true)),
  respond('Engelle','Numarayı engelledin.',()=>{
   if(Math.random()<.45)expose(false);else{line('Yeni bir mesaj gelmedi.');emotionalImpact(4,0)}
  })
 ];
 if(S.p>=demand)options.push(respond('Öde · '+TL(demand),'Parayı gönderdin. Mesajlar kesildi.',()=>{
  S.p-=demand;emotionalImpact(8,-4);
  if(!record.retry&&Math.random()<.55){record.threatClosed=false;record.retry=S.age+4}
 }));
 return turnEvent(record.retry?'Yine aynı numara':'Geçmişten bir mesaj','Birisi '+(record.since??record.age)+' yaşından kalma bir kayıtla seni tehdit ediyor. Elindeki koz, '+label+'. Susmak için '+TL(demand)+' istiyor.',options);
}

// Niyet kişide kalır. Kart yalnızca yaşanmış davranışları gösterir.
function friendPattern(q){
 if(!q.friendPattern){
  const roll=Math.random();
  q.friendPattern={type:roll<.23?'user':roll<.58?'loyal':'casual',notes:[],start:S.age};
 }
 return q.friendPattern;
}
function friendSignal(q,asked=false){
 const h=friendPattern(q);
 if(h.age===S.age||h.distance)return;
 h.age=S.age;
 const count=h.notes.length;
 const kind=h.type==='user'?0:h.type==='loyal'?1:2;
 const phrases=asked?[
  ['Ricanı duyar duymaz işi çıktığını söyledi.','Sana yardım etmek yerine kendi masraflarını anlattı.','İşi sana düşünce döndü. Senin ricandan hiç söz etmedi.'],
  ['Programını değiştirip yanına geldi.','İş bitince iyi olup olmadığını da sordu.','Bir şey istemeden yükünü paylaştı.'],
  ['Bugün gelemedi ama yardımcı olacak birini buldu.','Bir saatliğine uğradı.','Yapabileceği kadarını üstlendi.']
 ]:[
  ['Seni pahalı bir yere çağırdı. Hesabı bölüşmeyi önerince planı iptal etti.','Bir kutlamayı ancak sen ısmarlayınca hatırladı.','Derdini anlatırken konuyu yine kendi ihtiyaçlarına getirdi.'],
  ['Kötü gününde ilk arayan oydu.','Kalabalıkta sözün kesilince konuyu sana geri verdi.','Adına yayılan bir dedikoduyu düzeltti.'],
  ['Eski bir fotoğrafınızı gönderdi.','Planını iptal etti ama ertesi gün aradı.','Yolunuz bir kafede kesişti, uzun uzun konuştunuz.']
 ];
 const note=phrases[kind][count%3];
 h.notes.unshift(S.age+' yaş · '+note);h.notes.length=Math.min(3,h.notes.length);
 q.b=cl(q.b+[-4,4,1][kind]);
 if(asked)line(q.n+' · '+note,kind===0?'bad':'good');
 if(!h.known&&h.notes.length>=3&&S.age-h.start>=2){
  h.known=true;
  line(q.n+' (arkadaşın) · '+['Seni çoğunlukla işi düştüğünde aradığını fark ettin.','Zor günlerinde yanında olduğunu biliyorsun.','Dostluğunuz daha çok ortak keyiflere dayanıyor.'][kind],kind===0?'bad':'good');
  if(kind===0)emotionalImpact(6,-5);
 }
}
function observeFriend(q){
 const h=friendPattern(q);
 if(h.distance){q.b=cl(q.b-3);return}
 if(!h.known&&S.age>h.start&&Math.random()<.33)friendSignal(q);
}
function friendClues(q){
 if(!lifeFriend(q)||!S.people.includes(q)||q.pa<12||S.age<12)return [];
 const h=friendPattern(q),age=S.age;
 const title=h.distance?'Mesafeli':!h.known?'Arkadaşlığınız':({user:'Çıkarcı arkadaş',loyal:'Vefalı arkadaş',casual:'Gündelik arkadaş'})[h.type];
 const rows=[{ic:'🔎',t:title,d:h.notes.join(' / ')||'Zamanla davranışlarından ipuçları toplayabilirsin.',disabled:true}];
 if(S.jail)return rows;
 function valid(){return !S.dead&&!S.jail&&S.age===age&&S.people.includes(q)&&lifeFriend(q)}
 if(!h.known)rows.push({ic:'🤝',t:'Küçük bir iyilik iste',d:h.age===age?'Bu yıl bir ipucu aldın':'Bir işine yardım etmesini iste',disabled:h.age===age,f:()=>{
  if(!valid()||h.age===age)return;
  friendSignal(q,true);planRefresh();
 }});
 if(h.known&&h.type==='user')rows.push({ic:'🚪',t:h.distance?'Yeniden görüş':'Mesafe koy',d:h.distance?'Yardım taleplerini yeniden kabul et':'Yardım istekleri kesilir, bağınız zamanla zayıflar.',f:()=>{
  if(!valid())return;
  h.distance=!h.distance;
  if(h.distance&&q.friendStoryData)delete q.friendStoryData.request;
  planRefresh();
 }});
 return rows;
}
function socialTurningPoint(gap){
 if(!S||S.dead||S.jail||gap<2)return null;
 return buriedSecret()||shiftingLoyalties();
}
