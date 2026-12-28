
const newAdverseEvents=[["Kırık su borusu","Binanın borusu gece patladı.","Tesisatçı çağır","Vanayı kapatıp bekle","p",-4800,-14500],["Bozulan sipariş dolabı","Soğutucu arızalandı, depodaki ürünler ısındı.","Servis çağır","Ürünleri başka depoya taşı","p",-7500,-22000,"biz"],["Faturaya yanlış sayaç","Komşunun tüketimi senin faturana yazılmış.","İtiraz et","Son ödeme gününü kaçırma","p",-1200,-7000],["Teslim tarihi öne çekildi","Yöneticin teslim tarihini iki gün öne çekti.","Ek süre iste","İşi yetiştirmeye çalış","m",-3,-10,"job"],["Buzlu kaldırım","Kaldırımda yürürken ayağın kaydı.","Olduğun yerde bekle","Yavaşça kalk","h",-2,-9],["Çamaşır makinesi taştı","Makine zemin tamamen ıslanana kadar su kaçırdı.","Servis çağır","Suyu kendi başına temizle","p",-3200,-11500],["Sınav binası karışıklığı","Sınav giriş kartındaki bina numarası son anda değişti.","Görevliye danış","Diğer binaya geç","m",-2,-8,"uni"],["İade edilen toplu sipariş","Bir müşteri toplu siparişini geri gönderdi.","Ürünleri yeniden değerlendir","İadeyi hemen kapat","p",-4200,-18000,"biz"],["Kaybolan dosya","Yarın teslim edeceğin dosya artık açılmıyor.","Yedekten dön","Baştan hazırla","m",-2,-9,"job"],["Yanlış kapıya bırakılan alışveriş","Ücretini ödediğin alışveriş başka bir binaya teslim edildi.","Destekle konuş","Siparişi yenile","p",-700,-3600],["Tavan lekesi","Yağmurdan sonra tavan sızdırmaya başladı.","Hasarı kayda al","Acil tamir ettir","p",-3100,-16000],["Son sefer iptal","Evine giden son sefer iptal edildi.","Başka güzergâh ara","Bir araç çağır","p",-600,-3600],["Mahalle grubu yanlış anlaşılması","Kısa bir mesajın mahalle grubunda ters anlaşıldı.","Yüz yüze açıkla","Mesajı düzelt","m",-2,-7],["Çatlak gözlük camı","Gözlüğün çantanda kırıldı.","Tamir ettir","Yeni gözlük bak","p",-850,-4800],["Fırtına sonrası enkaz","Fırtına önündeki yolu dallarla kapattı.","Komşulardan yardım iste","Temizliği üstlen","m",-2,-8],["Yanlış teslimat partisi","Tedarikçiden gelen ürünler sipariş fişiyle uyuşmuyor.","Tutanağı gönder","Geçici stok al","p",-3300,-15000,"biz"]];
EV.push(...newAdverseEvents.map(([t,d,x,y,k,small,big,gate])=>({
 t,d,a:[18,99],hideOdds:true,f:()=>!gate||Boolean(S[gate]),
 c:[
  {t:x,m:"Erken müdahale zararı azalttı.",fx:{[k]:small},w:[.25,"Sorun beklediğinden daha ağır çıktı.",{[k]:big}]},
  {t:y,m:"Bu kez ciddi bir kayıp yaşamadın.",fx:{},w:[.48,"Beklediğin çözüm işe yaramadı.",{[k]:Math.round((small+big)/2)}]}
 ]
})));
EV.push(...[{"a":[18,99],"t":"Mahalle panosu","d":"Mahalle panosuna asılan toplu şikâyetin altında yanlışlıkla senin adın var.","hideOdds":true,"c":[{"t":"Toplantıya git","m":"Yanlış anlaşılma tatlıya bağlandı.","fx":{"m":3},"w":[0.48,"Toplantı uzadı, kimse sorunu çözmedi.",{"m":-3}]},{"t":"İmzayı kontrol ettir","m":"İmzanın sana ait olmadığı ortaya çıktı.","fx":{"m":1},"w":[0.34,"Kayıtların bulunduğu klasör kaybolmuş.",{"m":-1}]},{"t":"Komşuyla konuş","m":"Komşun sana destek oldu.","fx":{"m":1},"w":[0.34,"Komşunun şikâyeti zaten senin hakkındaymış.",{"m":-1}]},{"t":"Bekle","m":"Herkes konuyu unuttu.","fx":{"m":1},"w":[0.34,"Bir hafta boyunca herkes seni sözcü sandı.",{"m":-1}]}]},{"a":[18,99],"t":"Boş sahne","d":"Bir etkinliğin sunucusu gelmedi. Organizatör mikrofonu sana uzatıyor.","hideOdds":true,"c":[{"t":"Sahneye çık","m":"Doğaçlama açılış alkış aldı.","fx":{"m":3},"w":[0.48,"İlk esprinden sonra salonda sessizlik oldu.",{"m":-3}]},{"t":"Bir arkadaşına haber ver","m":"Arkadaşın yetişti ve etkinliği kurtardı.","fx":{"m":1},"w":[0.34,"Arkadaşın daveti yanlış anlayıp seyirci olarak geldi.",{"m":-1}]},{"t":"Organizatöre yardım et","m":"Programı birlikte toparladınız.","fx":{"m":1},"w":[0.34,"Programı toparlarken iki konuşmacıyı aynı anda çağırdınız.",{"m":-1}]}]},{"a":[18,99],"t":"Kayıp kutu","d":"Kapında adres etiketi silinmiş bir paket buldun.","hideOdds":true,"c":[{"t":"Görevliye bırak","m":"Paket sahibine ulaştı.","fx":{"m":3},"w":[0.48,"Görevli paketin kime ait olduğunu bulamadı.",{"m":-3}]},{"t":"Komşulara sor","m":"Üst kattaki komşu paketini tanıdı.","fx":{"m":1},"w":[0.34,"Üç komşu da aynı paketin kendisine ait olduğunu söyledi.",{"m":-1}]},{"t":"Teslimat şirketini ara","m":"Takip numarasından adresi buldular.","fx":{"m":1},"w":[0.34,"Hat seni defalarca başka bir servise aktardı.",{"m":-1}]},{"t":"Kapında kısa bir not bırak","m":"Paketi arayan kişi notunu gördü.","fx":{"m":1},"w":[0.34,"Notun rüzgârla uçtu, paket hâlâ sende.",{"m":-1}]}]},{"a":[18,99],"t":"Tesadüfi davet","d":"Bir tanıdığın seni neyle ilgili olduğunu söylemeden bir kulüp toplantısına çağırdı.","hideOdds":true,"c":[{"t":"Katıl","m":"Yeni bir hobi keşfettin.","fx":{"m":3},"w":[0.48,"Toplantının tamamı geçen ayın tutanağını okumakla geçti.",{"m":-3}]},{"t":"Önce ayrıntıları sor","m":"Toplantının sana uygun olduğunu anladın.","fx":{"m":1},"w":[0.34,"Yanıt olarak sadece bir konum pini geldi.",{"m":-1}]},{"t":"Sonraki buluşmayı seç","m":"Daha rahat bir ortamda tanıştınız.","fx":{"m":1},"w":[0.34,"Sonraki buluşma sessizce iptal edildi.",{"m":-1}]}]}]);

function nextYear(){
  if(!S)return;
  if(S.dead)return;
  S.age++;
  const a=S.age;yr();advanceEconomy();lineageBirthday();
  if(advanceSeriousIllnesses())return;
  if(S.jail>0){S.prisonYear=a;checkOutingYear();for(const q of new Set(S.people||[]))if(!q.dead&&Number.isFinite(q.pa))q.pa++;S.jail--;apply({m:-4,h:-3,g:-1});line("Hapishanede bir yıl geçirdin. (-4 mutluluk, -3 sağlık)"+(S.jail===0?" Tahliye oldun.":""),"bad");render();check();return}
  hardshipFollowUp();planYear();advanceAcademicStudy();
  // yaş etkileri
  if(a<=20){S.z=cl(S.z+rnd(0,2));if(Math.random()<.3)S.h=cl(S.h+1)}
  if(a>35)S.h=cl(S.h-rnd(0,Math.floor((a-30)/9)+1));
  if(a>40&&Math.random()<.5)S.g=cl(S.g-1);
  S.m=cl(S.m+rnd(-3,3));
  S.people.forEach(q=>{if(q.dead)return;q.pa++;q.b=cl(q.b+((S.cls||[]).includes(q)||(S.cw||[]).includes(q)?rnd(-1,1):-rnd(0,4)));
    if(q.pa>=68&&Math.random()<(q.pa-66)*.014){q.dead=true;q.died=a;const par=q.role==="Anne"||q.role==="Baba";S.m=cl(S.m-(par?15:8));line(q.n+" ("+q.role+") vefat etti. ("+(par?"-15":"-8")+" mutluluk)","bad")}});
  checkOutingYear();
  friendYear();
  if(a===5)addPerson("En yakın arkadaş");
  if(a===7||(a>8&&Math.random()<.08))addPerson("Arkadaş");
  if(a>=22&&S.people.some(x=>!x.dead&&/kardeş/.test(x.role))&&Math.random()<.07)addPerson("Yeğen");
  if(S.partner){S.partner.b=cl(S.partner.b-rnd(0,6));
    if(S.partner.b<=8){line(S.partner.n+" ilişkiyi bitirdi. (-10 mutluluk)","bad");S.m=cl(S.m-10);S.partner=null;S.married=false}}
  if(S.job){S.perf=cl(S.perf+rnd(-6,3));
    if(S.perf<=10&&Math.random()<.5){line("Performansın çok düşük olduğu için "+S.job.n+" işinden çıkarıldın.","bad");markEmploymentExit("dismissed");S.job=null;S.m=cl(S.m-8)}
    else if(S.perf>=50){const pc=+(Math.min(3,.5+(S.perf-50)/25+Math.random()*.5)).toFixed(2);S.job.s=Math.round(S.job.s*(1+pc/100));line("%"+pc+" zam aldın. Yeni maaşın "+TL(S.job.s)+".","gold")}}
  S.worked=false;S.gigN=0;S.studied=false;S.tytD=false;S.aytD=false;if((S.age>=6&&S.age<18)||(S.uni&&S.dept))S.gpa=cl(S.gpa+rnd(-5,3)+(S.z>70?1:0));
  if(a>=6&&a<18){
    const av=parAvg();
    if(!S.street){if((av<15&&Math.random()<.5)||(S.fam===0&&Math.random()<.04)){S.street=true;apply({m:-15,h:-8});line(av<15?"Ailenle ilişkin çok kötü olduğu için sokağa atıldın. (-15 mutluluk, -8 sağlık)":"Ailen geçinemediği için sokakta kaldın. (-15 mutluluk, -8 sağlık)","bad")}}
    else if(av>=40&&Math.random()<.5){S.street=false;line("Ailen seni geri aldı.","gold")}
    else{apply({h:-6,m:-8,g:-3});line("Sokakta zor bir yıl geçirdin. (-6 sağlık, -8 mutluluk, -3 görünüm)","bad")}
  }
  if(S.street&&!S.housingRequired&&a>=18&&(S.job||S.p>=300000)){S.street=false;line("Kendine kalacak bir yer buldun.","gold")}
  // gelir/gider
  if(S.job){incomeSalary(S.job.s)}
  else {payRetirementIncome()}
  let cost=0,cdesc="";if(a>=18){const y=yearlyCost();cost=y.t;cdesc=y.d}
  
  if(cost){S.p-=cost;line("Yıllık giderler: -"+TL(cost)+(cdesc?" ("+cdesc+")":""))}
  if(S.p<0&&a>=18){S.m=cl(S.m-6);line("Borca girdin, stres yaptı.","bad")}
  // okul
  if(a===6||a===10||a===14){mkClass(1);line((a===6?"İlkokula":a===10?"Ortaokula":"Liseye")+" başladın. Sınıfında "+S.cls.length+" kişi var.","gold")}
  if(a===18){line("Liseden mezun oldun.","gold");S.cls=[]}
  if(S.uni&&a>=(S.uniEnd||22)&&S.gpa<25){S.uni=false;S.famPays=false;S.cls=[];S.dept=null;line("Notların yetersiz kaldığı için üniversiteden mezun olamadın.","bad");apply({m:-8})}
  else if(S.uni&&a>=(S.uniEnd||22)){recordCompletedDegree(S.dept,S.deptN);S.uni=false;S.famPays=false;S.grad=true;S.cls=[];line("Üniversiteden mezun oldun! Artık iyi işlere başvurabilirsin.","gold");S.z=cl(S.z+8)}
  // rastgele olay
  const pool=EV.filter(e=>eventAllowedForAge(e,a)&&a>=e.a[0]&&a<=e.a[1]&&!S.once.includes(e.t)&&(!TRO.includes(e.t)||!S.home||S.home==="Türkiye")&&(!e.f||e.f()));
  const fresh=pool.filter(e=>!S.seen.includes(e.t)&&a-(S.eventLastAge?.[e.t]??-Infinity)>=15);
  const forced=pool.find(e=>e.a[0]===e.a[1]);
  render();
  if(forced){choose(forced);return}
  const follow=nextStoryReturn();
  if(follow){S.lastRandomEventAge=a;choose(follow);return}
  if(S.partner&&a>=18&&Math.random()<cheatP()){choose(cheatEv());return}
  const yearsSinceEvent=a-(S.lastRandomEventAge??-Infinity);
  const turning=longTermScene(yearsSinceEvent)||socialTurningPoint(yearsSinceEvent);
  if(turning){S.lastRandomEventAge=a;choose(turning);return}
  if(fresh.length&&yearsSinceEvent>=2){
    const diagnosis=fresh.find(e=>e.diagnosisEvent);
    const symptoms=fresh.filter(e=>e.symptomEvent);
    const daily=fresh.filter(e=>e.streetStory);
    const special=diagnosis&&Math.random()<.45?diagnosis:
      symptoms.length&&Math.random()<.28?R(symptoms):
      daily.length&&Math.random()<.21?R(daily):null;
    if(special){S.lastRandomEventAge=a;choose(personalScene(special));return}
    const rare=fresh.filter(event=>event.rareLifeRisk);
    const ordinary=fresh.filter(event=>!event.rareLifeRisk);
    const setbacks=ordinary.filter(e=>e.hardship),regular=ordinary.filter(e=>!e.hardship);
    const candidates=setbacks.length&&(!regular.length||Math.random()<.32)?setbacks:regular;
    const stories=fresh.filter(e=>e.storyStart);
    const event=rare.length&&Math.random()<.006?R(rare):stories.length&&Math.random()<.09?R(stories):candidates.length&&Math.random()<.44?R(candidates):null;
    if(event){S.lastRandomEventAge=a;choose(personalScene(event));return}
  }
  const hobbyEvents=fresh.filter(e=>e.hobbyEvent);
  if(hobbyEvents.length&&Math.random()<.35){S.lastRandomEventAge=a;choose(R(hobbyEvents));return}
  line(R(["Sakin bir yıl geçirdin.","Hayat olağan akışında.","Bu yıl pek bir şey olmadı.","Günler birbirini kovaladı."]));
  check();
}
function check(){
  render();
  const a=S.age;
  if(S.h<=0){die("Sağlığın tükendi.");return}
  if(a>=60){const p=(a-58)*.012+(S.h<30?.08:0);if(Math.random()<p)die(a>=75?"Yaşlılıktan hayata veda ettin.":"Ani bir sağlık sorunu yaşadın.")}
}






const AST=[{n:"Son model telefon",c:40000,fx:{m:4,g:1}},{n:"Kol saati",c:150000,fx:{m:2,g:3}},{n:"Araba",c:600000,fx:{m:6,g:2}},{n:"Daire",c:3000000,fx:{m:10}},{n:"Villa",c:12000000,fx:{m:16,g:2}}];

$("ast").onclick=assetMenu;
const _render=render;render=function(){_render();if($("occ").classList.contains("on"))drawOcc();if($("rls").classList.contains("on"))drawRel();if($("pg").classList.contains("on"))pgDraw()};
const OK=[{t:"Kapat",p:1}];


const GIG=[{n:"Kurye turu",g:[8000,25000],fx:{h:-1}},{n:"Ev temizliği",g:[6000,18000],fx:{h:-1}},{n:"Çeviri işi",g:[15000,45000],z:40,fx:{}},{n:"Taksicilik",g:[10000,30000],fx:{m:-1}}];



