// Hobiler, yarışmalar ve kişisel başarılar
const HOBBY_CLUBS={
 chess:['♟️','Satranç','Açılış çalış','Satranç turnuvası','z','Körleme maç','Kulübün şampiyonu tahtaya bakmadan seni yenebileceğini söylüyor.','Meydan okumayı kabul et','Üç hamle sonra kendi atını unuttu.','Birlikte analiz et','Şampiyonun en sevdiği tuzağı öğrendin.','Saat krizi','Finalde saatin durdu. Rakibin fark etmedi.','Hakemi çağır','Maç yeniden başladı, seyirci seni alkışladı.','Beraberlik öner','İkiniz de kupadan vazgeçip dost kaldınız.'],
 photo:['📷','Fotoğrafçılık','Fotoğraf yürüyüşüne çık','Fotoğraf sergisi','g','Kadrajın sahibi','En iyi karenin tam ortasında komşunun kedisi var. Komşun telif olarak mama istiyor.','Mama kampanyası başlat','Mahalledeki kediler serginin açılışına erken geldi.','Yeni açı dene','Kedinin peşinden giderken güzel bir sokak keşfettin.','Boş çerçeve','Sergide baskın kayboldu. Bir eleştirmen boş duvarı övmeye başladı.','Gerçeği anlat','Eleştirmen yazısını sessizce değiştirdi.','Boşluğu sergiye kat','Ziyaretçiler kaybettikleri şeyleri duvara yazdı.'],
 cook:['🍳','Aşçılık','Yeni tarif dene','Lezzet yarışması','m','Tuzlu sürpriz','Birisi şeker kavanozuna tuz doldurmuş. Tatlının hâlâ bir şansı var.','Tuzlu bisküviye çevir','Tarif defterine ilk kazara icadını ekledin.','Baştan yap','İkinci tepsiyi komşular daha soğumadan bitirdi.','Gizemli jüri','Yemek eleştirmeni sandığın kişi aslında yanlış salona girmiş bir tesisatçı.','Fikrini sor','Hayatının en dürüst çorba eleştirisini aldın.','Sofraya davet et','Tatlıya kadar mutfaktaki damlayan musluğu da çözdünüz.'],
 run:['🏃','Koşu','Tempo çalış','Yol koşusu','h','Yanlış rota','Antrenmanda önündeki grubu izledin. Meğer şehir turuna katılmışsın.','Turu tamamla','Koşarken şehrin tarihini de öğrendin.','Parkura dön','Kestirme sandığın yokuş dayanıklılığını artırdı.','Son düzlük','Koşu arkadaşın ilk uzun yarışında geride kaldı.','Yanında bitir','İlk finiş fotoğrafınızda ikiniz de gülüyorsunuz.','Finişte karşıla','Kendi dereceni geliştirdin, sonra arkadaşına tezahürat yaptın.'],
 stage:['🎭','Tiyatro','Sahne provası yap','Doğaçlama festivali','g','Kaybolan replik','Sahne arkadaşın repliği unuttu. İkiniz de elinizde birer boş fincanla bekliyorsunuz.','Çaycı rolüne gir','Seyirciler ikinci perdeye çay sipariş etti.','Repliği fısılda','Arkadaşın toparlandı ve sahneyi birlikte kurtardınız.','Perde açılmadı','Festivalin açılışında perde mekanizması bozuldu.','Seyircilerin arasına in','İlk sıradaki izleyici gecenin yıldızı oldu.','Gölge oyunu yap','Tek bir ışıkla unutulmaz bir gösteri çıkardınız.'],
 garden:['🌱','Bahçecilik','Fide yetiştir','Bahçe festivali','m','Saksıdaki yabancı','Fesleğen diye büyüttüğün bitkiden küçük domatesler çıktı.','Tohumları paylaş','Komşuların balkonlarında minik bir bostan oluştu.','Yetiştirme günlüğü tut','Karışıklığın hangi paketten çıktığını buldun.','Dev kabak','Yetiştirdiğin kabak festival kapısından geçmiyor.','Dışarıda sergile','Festivalin buluşma noktası artık senin kabağın.','Çorba yapıp dağıt','Kabak küçük bir mahalleyi doyurdu.']
};
function hobbyBook(){
 const book=S.hobbyBook??={skills:{},trophies:[]};
 if(book.year!==S.age){book.year=S.age;book.practice=0;book.entered=false}
 return book;
}
function hobbyRank(x){return x>=80?'Usta':x>=50?'İleri':x>=25?'Amatör':'Başlangıç'}
function hobbyAllowed(){return S&&!S.dead&&S.age>=7&&!(S.jail>0)}
function hobbyAction(id,mode){
 if(!hobbyAllowed()||!HOBBY_CLUBS[id])return;
 const book=hobbyBook(),club=HOBBY_CLUBS[id],skill=book.skills[id]||0;
 let message;
 if(mode==='contest'){
  if(skill<25||book.entered)return;
  book.entered=true;
  const tier=skill>=80?2:skill>=50?1:0;
  const place=1+[0,1,2,3,4].filter(()=>rnd(1,100)>Math.min(90,skill+15-tier*16)).length;
  const medal=['🥇','🥈','🥉'][place-1];
  const prize=place===1&&S.age>=18?Math.round([1500,4000,9000][tier]*wm()):0;
  if(medal)book.trophies.unshift({age:S.age,id,tier,place});
  S.p+=prize;apply({m:medal?4:-1});
  book.skills[id]=cl(skill+(medal?2:4));
  message=(medal||'🏁')+' Altı yarışmacı arasında '+place+'. oldun. '+(medal?'Madalya koleksiyonuna eklendi.':'Rakiplerini inceleyip yeni teknikler öğrendin.')+(prize?' Ödülün '+TL(prize)+'.':'');
 }else{
  if(book.practice>=3||skill>=100)return;
  const intense=mode==='intense';
  if(intense&&S.m<=5)return;
  book.practice++;
  const gain=Math.min(100-skill,intense?rnd(7,11):rnd(4,7));
  book.skills[id]=skill+gain;
  apply(intense?{m:-3}:{[club[4]]:1});
  message=club[1]+' becerin '+gain+' puan arttı. '+(hobbyRank(skill)!==hobbyRank(skill+gain)?hobbyRank(skill+gain)+' seviyesine ulaştın! '+(skill<25?'Artık yarışabilirsin.':'Yeni yarışma ligi açıldı.'):'Yeni seviyen %'+book.skills[id]+'.');
 }
 book.active=id;book.lastActive=S.age;
 line(message,'good');render();pgDraw();queueLifeSave();modal(club[0]+' '+club[1],message,OK);
}
function hobbyDetail(id){
 const b=hobbyBook(),c=HOBBY_CLUBS[id],x=b.skills[id]||0,full=b.practice>=3||x>=100;
 return {title:c[1],rows:[
 {ic:c[0],t:hobbyRank(x)+' · %'+x,d:'Bu yıl '+(3-b.practice)+' çalışma hakkın kaldı',bond:x,disabled:true},
 {ic:'🎯',t:c[2],d:'4–7 beceri puanı',disabled:full,f:()=>hobbyAction(id,'practice')},
 {ic:'🔥',t:'Yoğun çalış',d:'7–11 beceri puanı · 3 mutluluk harcar',disabled:full||S.m<=5,f:()=>hobbyAction(id,'intense')},
 {ic:'🏆',t:c[3],d:b.entered?'Bu yıl yarıştın':x<25?'%25 beceride açılır':(x>=80?'Ulusal':x>=50?'Bölgesel':'Yerel')+' · 6 yarışmacı',disabled:b.entered||x<25,f:()=>hobbyAction(id,'contest')}
 ]};
}
function openHobbyClub(){
 if(!hobbyAllowed())return;
 pgOpen(()=>{const b=hobbyBook();return {title:'HOBİLER',rows:[
 {ic:'🏅',t:'Madalyalarım · '+b.trophies.length,d:'Yılda 3 çalışma ve 1 yarışma hakkı',disabled:!b.trophies.length,f:()=>pgOpen(()=>({title:'MADALYALARIM',rows:b.trophies.map(t=>({ic:['🥇','🥈','🥉'][t.place-1],t:HOBBY_CLUBS[t.id][3],d:t.age+' yaş · '+['Yerel','Bölgesel','Ulusal'][t.tier],disabled:true}))}))},
 ...Object.entries(HOBBY_CLUBS).map(([id,c])=>({ic:c[0],t:c[1],d:hobbyRank(b.skills[id]||0)+' · %'+(b.skills[id]||0),f:()=>pgOpen(()=>hobbyDetail(id))}))
 ]}});
}
for(const [id,club] of Object.entries(HOBBY_CLUBS)){
 for(const start of [5,11]){
  const [t,d,a,x,b,y]=club.slice(start);
  EV.push({t,d,a:[7,125],hobbyEvent:true,hideOdds:true,once:true,
   f:()=>hobbyAllowed()&&S.hobbyBook?.active===id&&S.age-S.hobbyBook.lastActive<=2&&S.hobbyBook.skills[id]>=(start===5?1:25),
   c:[{t:a,m:x,fx:{m:3},run:()=>{S.hobbyBook.skills[id]=cl(S.hobbyBook.skills[id]+2)}},
      {t:b,m:y,fx:{z:1},run:()=>{S.hobbyBook.skills[id]=cl(S.hobbyBook.skills[id]+5)}}]});
 }
}
