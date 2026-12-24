// Seçimin gerçek sonucunu aynı hayat ve yıl içinde yalnız bir kez göster.
function resolveLifeEvent(ev,c){
 const life=S,age=S.age,before=resultStatSnapshot(S),cash=S.p,oldLine=line,notes=[];
 const stress=S.lifePlan?.stress;
 line=function(msg,...args){if(msg)notes.push(String(msg));return oldLine(msg,...args)};
 try{
  let fx=c.fx||{},m=c.m;
  if(c.w&&Math.random()<(typeof c.w[0]==='function'?c.w[0]():c.w[0])){m=c.w[1];fx=c.w[2]||{}}
  apply(fx);
  const tx=fxTxt(fx);
  if(m&&m!=='Kararını verdin.')line(m+(tx?' ('+tx+')':''),(fx.h<0||fx.m<0||fx.p<0)?'bad':'good');
  if(c.uni)S.uni=true;
  c.run?.();
  if(S!==life||S.dead||S.age!==age)return;
  render();check();
 }finally{line=oldLine}
 if(S!==life||S.dead||S.age!==age)return;
 const changes=resultStatChanges(before,S);
 const body=[...new Set(notes.map(naturalResultText).filter(t=>t&&!['Kararını verdin.','undefined'].includes(t)))];
 if(S.p!==cash&&Number.isFinite(S.p-cash)&&!body.some(t=>t.includes(TL(Math.abs(S.p-cash)))))body.push('Bakiye '+(S.p>cash?'+':'−')+TL(Math.abs(S.p-cash)));
 if(Number.isFinite(stress)&&Number.isFinite(S.lifePlan?.stress)&&stress!==S.lifePlan.stress)body.push('Stres %'+Math.round(S.lifePlan.stress));
 queueResultNotice('Sonuç · '+ev.t,'“'+c.t+'”'+(body.length?'\n\n'+body.join('\n'):'\n\nKararın uygulandı.'),[{t:'Devam et',p:1}],undefined,changes);
 queueLifeSave();
}
// İlk tercihler bir sonraki yıl farklı bir sahneye dönüşebilir.
const LIFE_THREADS=[
 ['Yanlış mikrofon','Mahalle toplantısında mikrofonun açık kaldı. Başkan hakkındaki taklidin alkış aldı.','Gösteriyi sürdür','Mahalle seni sunucu ilan etti.','Başkanı da sahneye çağır','Başkan senin taklidini senden iyi yaptı.','Şenlik sunucusu','Senden bu yılki şenliği sunmanı istiyorlar.','İkili gösteri','Başkan beraber sahneye çıkmayı önerdi.','Doğaçlama yap','Kalabalık son repliği hep bir ağızdan söyledi.','Prova düzenle','Espriler eskidi ama sahne korkun azaldı.'],
 ['Sahipsiz bavul','İkinci el bir bavuldan bir tomar eski mektup çıktı.','Sahibini ara','Bir zarfta okunabilen tek bir adres buldun.','Arşive danış','Arşivci mektupların tarihini çıkardı.','Yarım asırlık cevap','Mektupların sahibi seni çaya çağırdı.','Sergi teklifi','Arşiv sergi için izinleri tamamladı ve sana yer ayırdı.','Hikâyeyi dinle','Bir bavuldan üç nesillik hikâye çıktı.','Anıları yaz','İlk kısa öykünü bitirdin.'],
 ['Bir gecelik aşçı','Komşunun etkinliğinde aşçı gelmedi. Tencereler sana bakıyor.','Çorba yap','Çorba bitti, tarif isteyenler sıraya girdi.','Herkes bir şey getirsin','On yedi tepsi börek geldi.','Gizli tarif','Mahalle lokantası tarifini menüye almak istiyor.','Börek konseyi','Komşular seni yemek kulübüne başkan seçmek istiyor.','Birlikte mutfağa gir','İş bölümü sayesinde akşama enerjin kaldı.','Kendi yöntemimi dene','Bir tepsi yandı ama yeni bir tarif buldun.'],
 ['Çatıdaki yayın','Mahallenin radyosu boş bir saatini sana veriyor.','İtiraf hattı aç','İlk arayan kendi sesini tanıyıp kapattı.','Yerel haberleri sun','Kaybolan bir terliği canlı yayında sahibine kavuşturdun.','Gizemli dinleyici','Geçen yılki dinleyici nihayet konuşmaya hazır.','Terliğin devamı','Bir yapımcı kayıp eşya programına sponsor olmak istiyor.','Canlı yayına dön','Reytingleri ikiye katladın. Artık altı dinleyicin var.','Önce kayıt al','Yanlışlıkla açık kalan mikrofondaki horlamayı kestin.'],
 ['Sokak galerisi','Bir duvarı boyaman için mahalleden izin çıktı.','Dev bir kedi çiz','Kedinin önünde fotoğraf kuyruğu oluştu.','Herkese bir kare ver','Duvar mahalle albümüne dönüştü.','Kedinin telifi','Bir dükkân çizimini tabelasında kullanmak istiyor.','Albümün yeni sayfası','Komşular ikinci duvar için seni çağırdı.','Ortak tasarım yap','Çizimin yeni arkadaşlıklar getirdi.','Atölye düzenle','Ders anlatırken kendin de yeni bir teknik öğrendin.'],
 ['Yanlış paket','Kapına üzerinde adın yazan yüz tane boş kupa geldi.','Firmayı ara','Firma kupaları bağışlamanı istedi.','Dağıtıcıyı bul','Dağıtıcı siparişin bir yarışmaya ait olduğunu buldu.','Kupa dolabı','Gençlik merkezi kupaları nasıl değerlendireceğini soruyor.','Ödülsüz yarışma','Yarışma ekibi bu yıl seni jüriye çağırdı.','En iyi çabayı ödüllendir','İlk kez yarışan biri sahneden gülerek indi.','En komik hatayı seç','Kazanan teşekkür konuşmasında kupayı düşürdü.'],
 ['Kayıp film','Eski bir kameranın içinde çekilmemiş son kare kaldı.','Sokağı çek','Fotoğrafta kapanmak üzere olan eski bir sinema var.','Kendimi çek','Arkadaki aynada bütün mahalle poz vermiş.','Son seans','Sinemanın sahibi son gösterim için fotoğrafını istiyor.','Toplu portre','Fotoğraftakiler aynı pozu yeniden vermek istiyor.','Buluşmayı düzenle','Yıllardır konuşmayan iki komşu barıştı.','Kısa film çek','Filmin ilk gösterimi mutfakta yapıldı.'],
 ['Boş dükkân','Belediye boş bir dükkânı bir günlüğüne ücretsiz açıyor.','Takas masası kur','Bir tost makinesi karşılığında teleskop geldi.','Tamir masası kur','Üç radyodan bir çalışan radyo çıkardın.','Gökyüzü nöbeti','Teleskobu görenler gece gözlemine katılmak istiyor.','Tamir kulübü','Mahalleli tamir masasını kalıcı yapmak istiyor.','Gönüllü ekibi kur','Birlikte çalışacak sağlam bir ekip topladın.','Küçük bir ders ver','Anlatırken eksiklerini fark edip öğrendin.']
];
function threadOption(t,m,fx,next){
 return {t,m,fx,run:()=>{if(next)S.storyReturn={...next,due:S.age+1}}};
}
LIFE_THREADS.forEach(([t,d,a,x,b,y],id)=>{
 EV.push({t,d,a:[18,110],once:true,hideOdds:true,storyStart:true,f:()=>!S.storyReturn&&!S.jail,c:[
 threadOption(a,x,{m:2,h:-1},{id,route:0}),threadOption(b,y,{z:2},{id,route:1}),
 {t:'Bu kez pas geç',m:'Teklifi geri çevirdin. Akşamı kendine ayırdın.',fx:{h:2}}]});
});
function nextStoryReturn(){
 const item=S.storyReturn;
 if(!item||S.jail>0||S.age<item.due)return null;
 const row=LIFE_THREADS[item.id];if(!row){delete S.storyReturn;return null}
 const offset=item.route?8:6;
 return {t:row[offset],d:row[offset+1],a:[18,150],hideOdds:true,c:[0,1].map(i=>({
  t:row[10+i*2],m:row[11+i*2],fx:i?{z:3,h:-1}:{m:4},run:()=>{delete S.storyReturn}
 }))};
}
