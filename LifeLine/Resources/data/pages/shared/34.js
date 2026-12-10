
// Automatically resume the latest life independently of manual save slots.
const AUTO_KEY="hs_autosave";
let autoSaveQueued=false;
function saveCurrentLife(){
  if(!S)return;
  try{localStorage.setItem(AUTO_KEY,JSON.stringify({version:1,S,log:$("log").innerHTML,home:HOME,snap:SNAP,lg:LG,t:Date.now()}))}catch(e){}
}
function queueLifeSave(){
  if(autoSaveQueued)return;
  autoSaveQueued=true;
  queueMicrotask(()=>{autoSaveQueued=false;saveCurrentLife()});
}
function resumeCurrentLife(){
  let d;
  try{d=JSON.parse(localStorage.getItem(AUTO_KEY))}catch(e){return false}
  if(!d||d.version!==1||!d.S||typeof d.S.name!=="string"||!Number.isFinite(d.S.age)||!Array.isArray(d.S.people)||!Array.isArray(d.S.assets)||typeof d.log!=="string"||!CD[d.S.home])return false;
  S=d.S;HOME=CD[d.home]?d.home:S.home;
  SNAP=Array.isArray(d.snap)?d.snap:[];LG=Number.isFinite(d.lg)?d.lg:0;
  $("log").innerHTML=d.log;render();$("log").scrollTop=1e9;
  if(S.dead)dm();
  return true;
}
const renderBeforeAutoSave=render;
render=function(){const result=renderBeforeAutoSave();queueLifeSave();return result};
document.addEventListener("click",queueLifeSave,true);
document.addEventListener("change",queueLifeSave,true);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveCurrentLife()});
window.addEventListener("pagehide",saveCurrentLife);
window.addEventListener("beforeunload",saveCurrentLife);
const ADOPTION_COST=200000;




// Annual choices live on the character. No compulsory dialogs on birthdays.
const lifeTracks=[
 ["🎸","Müzik","Sahne","Düğün grubu","Stüdyo kaydı"],
 ["📷","Fotoğrafçılık","Portre çekimi","Düğün çekimi","Marka kampanyası"],
 ["💻","Yazılım","Site bakımı","Mağaza sitesi","Uygulama projesi"],
 ["✍️","Yazarlık","Yerel gazete","Editörlük","Kitap sözleşmesi"]
];







function resolveOutsideOffer(move){
 const j=S.job,o=j?.outsideOffer;if(!o||o.age!==S.age)return;
 delete j.outsideOffer;
 if(move){const c=ensureCareerProgress();if(c)c.rankYears=0;j.ry=0;j.s=Math.max(j.s,o.pay);S.perf=50;line("Yeni şirkete geçtin. Yıllık brüt maaşın "+TL(j.s)+".","gold")}
 else if(Math.random()<(S.perf||0)/150){j.s=Math.max(j.s,o.pay);line("Patronun seni tutmak için teklifi eşitledi.","gold")}
 else{S.perf=cl(S.perf-6);line("Patronun sana başarılar diledi. Diğer şirket bu sırada başkasını aldı.","bad")}
 planRefresh();
}






const pgOpenBeforeAdoption=pgOpen;
pgOpen=function(builder){return pgOpenBeforeAdoption(()=>{
 const page=builder();
 if(S&&!S.dead&&!(S.jail>0)&&S.age>=8&&["AKTİVİTELER","ACTIVITIES"].includes(page.title))page.rows.unshift(planRow("📅","Yıllık plan","Beceriler, boş zaman ve stres %"+lifePlan().stress,planMenu));
 if(S&&!S.dead&&S.age>=18&&["VARLIKLAR","ASSETS"].includes(page.title))page.rows.unshift(planRow("📊","Yıllık bütçe","Gelir, gider ve nakit geçmişi",planBudget));
 if(S.age>=18&&S.jail<=0&&["AKTİVİTELER","ACTIVITIES"].includes(page.title))page.rows.push({ic:"👶",t:"Evlat edinme",d:"Çocuk profillerini incele",f:openAdoption});
 return page;
})};
// Resolve the current education handler after all school scripts load.
ROWS[0][3]=()=>edu();
// Decisions carry state across saves. Follow-ups share the annual log, not a second modal.
const hardshipRules={
 school:[7,17,()=>!S.uni],uni:[18,120,()=>!!S.uni],work:[18,120,()=>hasRegularEmployment()],
 business:[18,120,()=>!!S.biz],partner:[18,120,()=>!!S.partner],
 child:[18,120,()=>!!hardshipChild()],home:[18,120,()=>S.assets.some(n=>HOMES.includes(n))],
 debt:[18,120,()=>S.p<0],adult:[18,120,()=>true],senior:[62,120,()=>true]
};
function hardshipChild(){return S.people.find(q=>!q.dead&&["Kız","Oğul"].includes(q.role)&&q.pa>=6&&q.pa<18)}
function hardshipTarget(group){
 return ({work:S.job,business:S.biz,partner:S.partner,child:hardshipChild()})[group];
}
function hardshipEffects(spec,target,unit){
 const labels={p:"Para",m:"Mutluluk",h:"Sağlık",z:"Zekâ",o:"Onur",s:"Stres",a:"Not",w:"Performans",r:"İtibar",b:"Moral",l:"İlişki",k:"İlişki"};
 const changes=[];
 for(const [,key,num] of spec.matchAll(/([a-z])(-?\d+)/g)){
  let d=Number(num),obj=S,field=({a:"gpa",w:"perf",o:"honor"})[key]||key;
  if(key==="p"){d=Math.round(unit*d);S.p+=d}
  else{
   if(key==="s"){obj=lifePlan();field="stress"}
   if("lkbr".includes(key)){obj=target;field=key==="r"?"rep":key==="b"?"mor":"b"}
   if(!obj)continue;
   const before=Number(obj[field]??50);obj[field]=cl(before+d);d=obj[field]-before;
  }
  if(d)changes.push(labels[key]+" "+(d>0?"+":"")+(key==="p"?TL(d):Math.round(d)));
 }
 return changes.join(" · ");
}
function hardshipFollowUp(){
 const pending=S.hardshipDue;if(!pending||pending.age>S.age)return;
 delete S.hardshipDue;
 const target=pending.group==="child"?S.people.find(q=>!q.dead&&q.hardshipId===pending.id):hardshipTarget(pending.group);
 if(pending.id&&target?.hardshipId!==pending.id)return;
 if(pending.group==="uni"&&(!S.uni||S.dept!==pending.dept))return;
 if(pending.group==="school"&&S.age>=18)return;
 if(pending.group==="home"&&!syncPropertyUnits().some(u=>u.id===pending.homeId))return;
 const result=hardshipEffects(pending.spec,target,pending.unit);
 line(pending.title+" · "+pending.message+" "+result,pending.spec==="m1"?"good":"bad");
}
function registerHardships(source){
 const endings=["Okul cevap kâğıtlarını ayrı değerlendirdi.","Gezi parası başka bir zarftan çıktı.","Öğretmen herkese kendi slaydını anlattırdı. Üç kişi başlıktan ileri gidemedi.","Orijinal konuşma ortaya çıktı.","Cihazın geçen yıldan beri bozuk olduğu anlaşıldı.","Okul ikinci bir seçme günü açtı.","Nöbetçi öğretmen kantinde görünmeye başladı.","Yoklama yanlış sınıfa işlenmiş.","Jüri proje teslim tarihlerini karşılaştırıp emeğini tanıdı.","Okul servis gecikmesini mazeret saydı.","Danışmanın dosyayı kendi gönderilen kutusunda buldu.","Mezunlar acil kitap desteği sağladı.","Staj yerin sonunda sana gerçek bir görev verdi.","Bölüm katkı listesini yeniden düzenledi.","Çakışan derslerden birine ikinci grup açıldı.","Matbaa aynı siparişi iki kere yazmış.","Bölüm hatalı soruları değerlendirmeden çıkardı.","Kalan anketler rapor için yeterli bulundu.","Program ek ücret şartını kaldırdı.","Arkadaşın o geceyi atlattı ve seni aradı.","Bordro servisi gönüllülük tanımını gözden geçirdi.","Müşteri hatanın kendi tarafında olduğunu kabul etti.","Boş masalardan birine sonunda biri oturdu.","Patron hediyeyi değiştirirken fiyatını öğrendi. Gelenek sona erdi.","Aday işi kendi başına götürdü.","Bir sonraki izin takvimi yazılı güvenceye bağlandı.","Depo teslim öncesi fotoğrafları buldu.","Müşteri fikrin sahibini toplantıya çağırdı.","Ekip dönüşümlü bir çizelgeye geçti.","Muhasebe hesapları kapattı.","Anket sonuçları toplu açıklandı.","Servis güzergâhına yeni bir durak eklendi.","Eğitim ekibi bu kez müşterinin davranışını tartıştı.","Eski sürüm kayıtları seni doğruladı.","Yeni görevlerin sınırı yazılı hale geldi.","Tedarikçi sonraki teslimatı eksiksiz yaptı.","Platform kopya yorumları kaldırdı.","Açık iki kez girilmiş bir giderden kaynaklanıyormuş.","Yeni mülk sahibi uzun vadeli kiracı istediğine karar verdi.","İlan düzeltildi ve siparişler normale döndü.","Eksik belgelerin kopyaları bulundu.","Rakibin açılış indirimi ilk faturasına kadar sürdü.","Yeni iade koşulları kabul gördü.","Bekleyen hesaplar kapandı.","Boşalan takvime küçük siparişler geldi.","Akraba başka bir çözüm buldu.","Aile bir sonraki daveti doğrudan sana gönderdi.","Taşınma kararını birlikte ele almaya başladınız.","Partnerin özel hayatın sınırlarını kabul etti.","Borcun tamamını ilk kez aynı tabloda gördünüz.","Ziyaretlerden önce telefon çalmaya başladı.","Bu kez planı partnerin yaptı ve zamanında geldi.","Telefonun tekrar yalnızca telefon oldu.","Sonraki yemekte konu havadan açıldı. Çok memnun kaldın.","Aile hatıranın hikâyesini yeniden anlatmaya başladı.","Okul daha uygun fiyatlı ikinci bir gezi düzenledi.","Bir tanık ekranın önceden kırık olduğunu söyledi.","Okul bildirimleri doğrudan sana göndermeye başladı.","Kulüp seçmeleri bağımsız bir antrenöre verdi.","Öğretmen sınıfta duruma müdahale etti.","Atölye ortak malzeme dolabı açtı.","Veli çocuğundan özür diledi.","Harcama sınırı sonunda işe yaradı.","Öğretmen harçlık meselesini çözdü.","Çocuğun sonraki gösteride kendi rolünü seçti.","İncelemede çatlağın yüzeysel olduğu anlaşıldı.","Komşular sonunda ortak bütçeyi onayladı.","Yeni ölçüm eski haritadaki kaymayı gösterdi.","Bina yönetimi ortak tesisatı yeniledi.","Dosya ek masraf çıkmadan kapandı.","Nem kaynağı üst kattaki gider çıktı.","Yönetim yeni harcamaları oylamaya açtı.","Başka bir ekip kalan işi toparladı.","Yan daireye uzun süreli bir kiracı taşındı.","Altyapı projesi yeni ödeme çıkmadan bitti.","Alacaklı yazılı görüşmeyi kabul etti.","Hesap dökümü nihayet anlaşılır hale geldi.","Bu kez borca yeni masraf eklenmedi.","Aile bir sonraki tartışmasında başka bir konu buldu.","Ödeme takvimi biraz daha esnek hale geldi.","Banka hesabına gelen bir havale olmadığını doğruladı.","İmzanın sana ait olmadığı doğrulandı.","Dişin sonunda rahat etti.","Valizin başka bir şehirden geri geldi.","Üyeliğin gerçekten kapandığını gösteren ilk belge geldi.","Mutfakta hayat normale döndü.","İsim benzerliği resmen düzeltildi.","Reklam yayından kaldırıldı.","Tam kayıt yayımlandı.","Gözlüğün sahibi konuyu kapattı.","Çekiliş hesabı kapatıldı.","Sayaç numaralarının karıştığı anlaşıldı.","Zarf bir dosyanın arasında bulundu.","Sonunda eve döndün.","Kampanya incelemeye alındı.","Aynı masadaki herkes toparlandı.","Mağaza açık bağlantıyı kaldırdı.","Kargo şirketi teslim sürecini değiştirdi.","Aile kalan masrafları üstlendi.","Bileğin toparlandı.","Eski kayıtların taranmış kopyası bulundu.","Bir yakınından gecikmiş bir ziyaret geldi.","Akrabalarında birkaç fotoğrafın kopyası çıktı.","Aile içinde acil aramalar için bir parola belirlediniz.","Şirketin ısrarcı aramaları kesildi."];
 let group,index=0;
 for(const row of source.split("\n")){
  if(!row.includes("|")){group=row;continue}
  const [t,d,one,two,three,later,four]=row.split("|"),[min,max,f]=hardshipRules[group],category=group;
  const [message,loss]=later.split(":"),resolution=endings[index++];
  const c=[one,two,three,four].filter(Boolean).map(choice=>{
   const [label,spec]=choice.split(":");
   const risk=spec.includes("o-") ? .68:/p-[4-9]|o[3456]|z[23]/.test(spec) ? .14:/s[456789]|p-/.test(spec) ? .26:.43;
   return {t:label,m:"Kararın · "+label,fx:{},run:()=>{
    const target=hardshipTarget(category);
    const unit=Math.round(Math.max(.05,wm())*6500+Math.min(40000*wm(),Math.max(0,S.p)*.00045));
    const result=hardshipEffects(spec,target,unit);
    if(result)line(result);
    const stats=S.decisionHistory??={};
    const style=spec.includes("o-")?"selfish":spec.includes("o")?"fair":/[lk][1-9]/.test(spec)?"caring":spec.includes("z")?"analytical":spec.includes("p-")?"spender":"practical";
    stats[style]=(stats[style]||0)+1;
    const setback=Math.random()<risk;
    {
     if(target&&!target.hardshipId)target.hardshipId=S.hardshipSequence=(S.hardshipSequence||0)+1;
     S.hardshipDue={age:S.age+1,title:t,group:category,homeId:category==="home"?syncPropertyUnits()[0]?.id:null,id:target?.hardshipId,dept:S.dept,unit,message:setback?message:resolution,spec:setback?loss:"m1"};
    }
   }};
  });
  EV.push({t,d,a:[min,max],f,c,hardship:true,hideOdds:true});
 }
}
registerHardships(`school
Kopyanın aslı|Yanındaki öğrenci yanlış cevaplarını bile kopyaladı. Müdür ikinizi çağırdı.|Taslaklarımı göster:z2s3|Arkadaşımı koru:o-4a-6|Ayrı sınav iste:s6a3|İnceleme uzadı, sözlü notun düştü.:a-7|Sözlü değerlendirme öner:z2s4
Sınıf kasası|Gezi parası sen nöbetçiyken kayboldu.|Sayımı tekrarla:s4z1|Açığı sakla:o-6|Öğretmene bildir:m-3o3|Gezi iptal edildi, sınıf seni suçladı.:m-7
Grup ödevi|Dört kişilik sunumda diğer üç kişi yalnızca adını yazdı.|Gece tamamla:h-3a5|İsimleri sil:o2m-3|Kendi kısmımı sun:a-2s-3|Grup sana düşük değerlendirme verdi.:a-6|Görev geçmişini teslim et:o3s3
Sahte ekran görüntüsü|Sınıf grubunda senin ağzından yazılmış hakaretler dolaşıyor.|Mesaj geçmişini göster:s4|Gruptan çık:m-4|Rehberliğe git:o2s2|Söylenti başka sınıflara yayıldı.:m-6s6
Bozuk deney|Laboratuvarda emanet aldığın ölçüm cihazı çalışmıyor.|Arızayı bildir:o3a-2|Başka masaya bırak:o-6|Deneyi elle hesapla:z3s5|Raporun geç teslim edildi.:a-6
Seçmeler|Okul takımı seçmeleriyle telafi sınavın çakıştı.|Sınava gir:a4m-4|Seçmelere git:h3a-7|Saat değişikliği iste:s4|İki liste de sensiz kapandı.:m-5
Kantin sırası|Bir öğrenci küçüklerin yemeklerini alıyor. Nöbetçi öğretmen ortada yok.|Yardım çağır:o4s2|Yemeğimi paylaş:o3h-1|Uzaklaş:o-3|Sıradaki tartışmada sen de hedef oldun.:m-5
Kayıp yoklama|Sistem seni bir haftadır okulda görmemiş. Sıran aynı fikirde değil.|İmzaları topla:z2s4|İtiraz etme:a-5|Ailemi çağır:m-2o1|Devamsızlık yüzünden ek ödev aldın.:s7|Sınıftan tanık bul:o2s2
Yarışma itirazı|Okul birincisi senin projenin fotoğraflarını kullanmış.|Jüriye başvur:s5o2|Ortaklık öner:m-2z1|Yeni proje hazırla:a4h-3|Jüri ödülü tamamen kaldırdı.:m-7
Sınav sabahı|Servis seni unuttu. Şoför yokluğunu fark edip yok yazmış.|Koşarak yetiş:h-3a2|Mazeret iste:s4|Sınavı kaçır:a-8|Telafi haftası bütün planlarını bozdu.:m-4s3
uni
Tez dosyası|Danışmanın dönem projenin son sürümünü bulamıyor.|Yedekten toparla:s5z2|Eski sürümü ver:a-6|Ek süre iste:m-2|Teslim komisyonu puan kırdı.:a-8
Burs kesintisi|Başvurduğun bursun bütçesi tanıtım törenine harcandı.|Hafta sonu çalış:p2a-4|İtiraz dosyası hazırla:s5|Masrafları kıs:m-5|Kitap masrafı cebine kaldı.:p-2|Ücretli ders ver:p1s6
Hayalet staj|Staj yerindeki tek görev fotokopi. Makine senden kıdemli.|Bölüm değişikliği iste:s4|İmzayı alıp çık:o-4|Yeni staj ara:p-1z3|Staj raporun geri döndü.:a-7
Makale ortaklığı|Asistan adını çalışmandan silmiş.|Etik kurula git:o4s6|Referans karşılığı sus:o-5|Veriyi yeniden işle:z4h-4|Yayın gecikti, dönem puanın düştü.:a-5
Çakışan dersler|İki zorunlu ders aynı salonda aynı saatte görünüyor.|Dilekçe ver:s3|Zor dersi bırak:a-5|Özel ders al:p-2a4|Program yine değişti.:s6
Fotokopi borcu|Bölüm notlarının toplu baskısı senin adına yazılmış.|Hesabı kapat:p-3|Fişleri paylaş:o2s4|Borcu reddet:m-3|Arkadaşların ödeme grubundan çıktı.:p-2
Sözlü itirazı|Sözlüde sana başka bölümün soruları soruldu.|Tutanağı iste:s5|Notu kabul et:a-6|Yeni jüri talep et:z2s6|Yeni değerlendirme beklediğinden sertti.:a-7
Saha çalışması|Araştırma için topladığın anketlerin yarısı aynı kişiye ait.|Veriyi temizle:z3a-2|Görmezden gel:o-8|Tekrar sahaya çık:p-2a4|Örneklem yetersiz bulundu.:a-6
Değişim krizi|Değişim programı kabul mektubundan sonra ek ücret istedi.|Kaydı iptal et:m-5|Ücreti yatır:p-5z3|Muafiyet iste:s5|Başvuru evrakına yeniden para ödedin.:p-1
Final nöbeti|Yakın arkadaşın finalden önce bütün gece yanında kalmanı istedi.|Yanında kal:o5a-5|Bir saat ayır:s4|Sınava çalış:a4m-3|Arkadaş grubunda mesele büyüdü.:m-5
work
Eksik bordro|Bordroda fazla mesain gönüllülük faaliyeti görünüyor.|Kayıtları sun:s4w2|Konuyu kapat:m-4|Toplu itiraz et:o4w-3|Yönetici vardiyanı değiştirdi.:s8|Vardiya dökümünü karşılaştır:z2s3
Günah keçisi|Müşteri hatasının sorumluluğu sana yazıldı.|Yazışmaları aç:s4|Üstlen:w-7|Ekiple itiraz et:o3s5|Performans dosyana uyarı eklendi.:w-9
Boşalan masa|Ayrılan iki kişinin işi sana kaldı. Maaşları anı olarak yaşıyor.|Geçici kabul et:w5s9|Görev sınırı çiz:w-4s-4|Öncelik listesi iste:z2s3|Geçici düzen kalıcı oldu.:s10|Ek ücret karşılığı üstlen:p2s12
Zorunlu bağış|Patronun hediyesi için maaşına göre pay biçtiler.|Payımı ver:p-1|Katılma:w-3|Ortak kart öner:m-2o2|Toplantı davetlerinden çıkarıldın.:w-5
Referans tuzağı|Tanımadığın bir aday için kefil olman isteniyor.|Reddet:w-3o3|Kefil ol:o-5w3|Deneme görevi öner:s4z1|Adayın hatası senin dosyana girdi.:w-8
İzin iptali|İznin yola çıkmadan bir saat önce iptal edildi.|Rezervasyonu yak:p-3w3|İzne çık:w-8m3|Uzaktan yetiştir:h-3s6|Masraf talebin reddedildi.:p-2|Masrafı belgeleyip itiraz et:o2s4
Kırık ekipman|Teslim aldığın cihazın ekranı çatlak. Teslim formu kusursuz.|Servis raporu al:p-1o2|Masrafı üstlen:p-4|Formu geri gönder:s5|Zimmet kesintisi geldi.:p-3
Sunum hırsızı|Yöneticin fikrini kendi adıyla sundu.|Toplantıda düzelt:w-4o3|Sonra konuş:s4|Yeni örnek hazırla:w4h-3|Projen başka birine verildi.:w-7
Vardiya takası|Bir çalışma arkadaşın sürekli acil durum yaşıyor. Hepsi cuma akşamı.|Son kez kabul et:s7w3|Reddet:m-2|Yazılı takvim iste:o2s3|Hafta sonu yine sana kaldı.:h-3s5
Hatalı prim|Muhasebe hak etmediğin bir prim yatırmak üzere.|Bildir:o6|Sessiz kal:p4o-9|Hesabı denetlet:z2s4|Geçmiş bordrolarda da açık çıktı.:p-4w-5
Gizli değerlendirme|İş arkadaşlarını en kötüden en iyiye sıralaman istendi.|Anketi boş bırak:w-5|Dürüstçe yaz:o2s4|Herkese aynı puanı ver:m-2|Anonim anket isimlerle paylaşıldı.:w-6m-5
Taşınan ofis|Yeni ofis iki aktarma uzakta.|Erken kalk:h-3s4|Servise yazıl:p-2|Esnek mesai iste:w-3|Geç kalmalar değerlendirmene yansıdı.:w-8
Şikâyet hattı|Bir müşterinin hakaret kaydı performans örneği seçildi.|İtiraz et:s5o2|Eğitime katıl:w4m-4|Kaydı sildirmeyi iste:w-2|Kayıt şirket içinde yayıldı.:m-8
Denetim haftası|Eski raporların altında imzan var, içerik sonradan değişmiş.|Sürümleri karşılaştır:z3s6|İmzayı geri çek:w-5o3|Hukuki görüş al:p-3|İnceleme aylar sürdü.:s9
Terfi vitrini|Yeni unvan teklif edildi. Ücret artışı kartvizitte geçerli.|Görevi üstlen:w6s9|Eski görevde kal:m-3|Deneme süresi iste:s4|Ekip senden yönetici gibi hesap sordu.:w-6
business
Bozuk parti|Tedarikçi kusurlu gönderiyi indirim diye savunuyor.|İade et:r-3|Yenisini al:p-6r3|Müşterilere açıkla:o3r-1|Siparişler iptal oldu.:p-5r-5
Sahte yorum dalgası|Bir gecede aynı yazım hatalı otuz şikâyet geldi.|Platforma başvur:s5|Bağımsız denetim al:p-4r4|Yanıt verme:r-6|Puan düşüşü satışları vurdu.:p-6
Kasa açığı|Gün sonu hesabı tutmuyor. Kamera tam o sırada güncellenmiş.|Denetçi tut:p-4|Açığı üstlen:p-3b3|Ekibe ortak sayım yaptır:b-3s4|Başka kayıtlar da eksik çıktı.:p-6|Bağımsız sayım iste:p-2b2
Kira pazarlığı|İşletme adresinin yeni sahibi peşin ödeme istiyor.|Peşin anlaş:p-7|Arabulucu tut:p-2s3|Taşınmayı göze al:r-5|Tabela ve adres masrafı çıktı.:p-4
Yanlış fiyat|İlanda bir sıfır eksik. Telefon ilk kez susmuyor.|Fiyata sadık kal:p-7r6|İlanı geri çek:r-7|Kısmi indirim yap:p-3r-2|Şikâyetler yerel basına çıktı.:r-8|Sipariş başına sınır koy:r-1s4
Vergi dosyası|Muhasebecin bazı belgeleri eski bilgisayarda unutmuş.|Dosyaları kurtart:p-4|Elle yeniden hazırla:s9z2|Eksikleri bildir:o4p-2|Gecikme cezası geldi.:p-5
Rakip kapıda|Rakibin aynı sokakta açılışa özel zararına satış yapıyor.|Fiyat kır:p-6|Sadakat indirimi ver:p-3r2|Fiyatı koru:r-3|Düzenli müşterilerden bazılarını kaybettin.:p-6r-4
İade zinciri|Bir müşteriye yaptığın istisna internette garanti sanıldı.|Koşulları yayımla:s3|İadeleri karşıla:p-8r5|İstisnayı kaldır:r-5|Tüketici uyuşmazlığı masraf çıkardı.:p-3
Kesilen bağlantı|Ödeme sistemi en yoğun günde çöktü.|Yedek hizmet al:p-4|Satışı durdur:p-3r-2|Vadeli ödeme kabul et:s6|Tahsil edemediğin faturalar kaldı.:p-7
Sözleşme boşluğu|Büyük müşteri sözleşmedeki tek taraflı iptal maddesini kullandı.|Uzlaş:p-4|İtiraz et:p-2s6|Küçük müşterilere dön:r-2z2|Boş kapasite masraf yazdı.:p-6|Yeni müşteri için tanıtım yap:p-3r2
partner
Ortak hesap sürprizi|Partnerin bir akrabasına danışmadan para sözü verdi.|Ödemeye yardım et:p-4l4|Reddet:l-6|Taksit konuş:s4l1|Akraba tekrar para istedi.:l-5s4|Akrabayla doğrudan konuş:o2s5
Unutulan davet|Partnerin seni aile yemeğine çağırmayı unutmuş. Fotoğrafta eski sevgilisi var.|Açıklama iste:s4|Masaya sonradan katıl:m-3l2|Mesafe koy:l-7|Aile grubunda tartışma çıktı.:l-6
Taşınma resti|Partnerin başka şehirde yaşamayı düşünüyor. Sen bunu emlakçıdan öğrendin.|Bütçe konuş:z2s4|Karşı çık:l-8|Keşif gezisi yap:p-3l3|Planlarınızın uyuşmadığı ortaya çıktı.:l-7
Özel günlük|Partnerin günlüğünden bir sayfayı arkadaşlarına okumuş.|Sınır koy:l-3o2|Özür bekle:m-4|Danışmana gidin:p-2l4|Sayfanın fotoğrafı da paylaşılmış.:l-9m-5
Eski borç itirafı|Partnerinin sakladığı borç bir tatil bütçesi kadar.|Bir kısmını kapat:p-5l4|Ayrı bütçe öner:l-5|Ödeme planı çıkar:s5z2|Yeni bir alacaklı ortaya çıktı.:l-6s6
Aile anahtarı|Partnerin yakınlarına haber vermeden yedek anahtar dağıtmış.|Kilidi değiştir:p-2l-3|Anahtarları geri iste:s4|Ziyaret saati belirle:l2m-2|Gece yarısı yine kapı açıldı.:l-5h-2|Anahtarları sayıp listele:z2s3
İptal edilen kutlama|Partnerin ortak planınızı arkadaşları için iptal etti.|Tek başıma git:p-1m2l-3|Evde kal:m-4|Yeni tarih iste:s3l2|Yeni plan da iptal oldu.:l-8
Kıskançlık faturası|Partnerin her bildirimi sorgulamaya başladı.|Sınır konuş:s5o2|Bildirimleri kapat:m-3|Birlikte destek al:p-3l4|Güven tartışması büyüdü.:l-9
Aile arasında|Partnerin ailesi gelirini sofrada tartışmaya açtı.|Masadan kalk:l-4|Konuyu değiştir:m-3|Partnerimden destek iste:s3l2|Sözlerin aileye farklı aktarıldı.:l-7
Bozulan hatıra|Partnerinin aile yadigârını yanlışlıkla kırdın.|Hemen anlat:o4l-3|Tamir ettir:p-3l2|Sakla:o-6|Kırık parçalar beklenmedik anda bulundu.:l-8|Birlikte yenisini seç:p-1l1
child
Okul gezisi baskısı|Çocuğun pahalı geziye katılamayan tek öğrenci olmaktan korkuyor.|Ücreti öde:p-3k5|Alternatif gün planla:p-1k2|Bütçeyi açıkla:k-3o2|Sınıfta dışlanmış hissetti.:k-5m-3|Sınıf için destek fonu öner:o4s5
Kırılan ekran|Çocuğun arkadaşının tabletini kırmakla suçlanıyor.|Önce dinle:s4k3|Masrafı öde:p-4|Kanıt iste:o2s3|Diğer aile okul yönetimine gitti.:s6
Sahte imza|Çocuğun veli imzanı senden iyi atıyor.|Öğretmenle görüş:o3k-2|Birlikte ders çalış:k4s5|Cezalandır:k-7|Yeni bir gizli not ortaya çıktı.:k-4
Takım yedeği|Antrenör özel ders almazsa çocuğunu oynatmayacağını söyledi.|Ders aldır:p-3k3|Kulübe bildir:o5s4|Takım değiştir:k-3|Sezonu kenarda geçirdi.:k-5m-2
Zorbalık mesajları|Çocuğun sınıf grubunda hedef olmuş.|Okulla görüş:s6k4|Danışman bul:p-3k3|Gruptan çıkar:k-3|Sorun teneffüse taşındı.:s7k-3
Pahalı yetenek|Çocuğun yetenek sınavını geçti ama malzemeler burs dışında.|Malzemeleri al:p-5k5|İkinci el ara:p-2s3|Bir yıl ertele:k-8|Kontenjan doldu.:k-5
Veli kavgası|Başka bir veli çocuğunu herkesin önünde azarladı.|Müdüre git:s5k2|Özel görüş:o2s3|Çocuğumu uzaklaştır:m-3|Olay veli grubuna taşındı.:s6
Gizli alışveriş|Çocuğun oyun içi alışveriş yapmış.|İade iste:s4|Masrafı karşıla:p-3k2|Harçlıktan kes:k-5|Başka ödemeler de çıktı.:p-2
Kaybolan harçlık|Çocuğun parasını her hafta kaybettiğini söylüyor.|Sessizce araştır:s5k3|Yeniden para ver:p-1|Harçlığı durdur:k-6|Okulda para isteyen bir grup çıktı.:m-5s5
Sahne korkusu|Çocuğun gösteriye çıkmamak için ağlıyor.|Eve götür:k4m-2|Birlikte prova yap:s4k3|Israr et:k-6|Gösteriden sonra içine kapandı.:k-5
home
Çatlayan temel|Sahip olduğun evde kapılar artık kapanmıyor. Usta binanın oturduğunu söylüyor.|Uzman çağır:p-5|Güçlendirme başlat:p-9|İkinci görüş bekle:s5|Onarım kapsamı genişledi.:p-10|Geçici olarak taşın:p-4m-2
Ortak çatı|Çatı masrafında komşuların hepsi bir anda giriş katta oturduğunu hatırladı.|Payımı öde:p-4|Toplantı çağır:s5|İtiraz et:o2m-3|Su hasarı büyüdü.:p-6
Tapu sınırı|Ölçümde evin bir bölümü komşu parsele taşmış görünüyor.|Ölçümü yenilet:p-3|Uzlaş:p-5s-2|İnceleme iste:s6|Dosya için ek bilirkişi gerekti.:p-4
Eski tesisat|Evin elektrik tesisatı denetimden geçemedi.|Yenilet:p-7|Kısmi tadilat yap:p-3s3|Geçici konaklama ayarla:p-2m-3|Duvarların da açılması gerekti.:p-6
Sigorta istisnası|Poliçen evdeki hasarın tam da bu türünü kapsamıyormuş.|Hasarı öde:p-6|Eksper çağır:p-2|İtiraz yaz:s6z2|Başvuru masrafları sana kaldı.:p-3
Rutubet izi|Yeni boyanın altından eski nem lekeleri çıktı.|Yalıtım yaptır:p-7|Kaynağı araştır:p-2s3|Odayı boşalt:m-4|Eşyaların bir kısmı kullanılamaz oldu.:p-4
Aidat darbesi|Site yönetimi kullanmadığın bir tesis için ek aidat çıkardı.|Peşin öde:p-4|Hesapları incele:z2s5|Ortak itiraz topla:o2s4|Gecikme bedeli eklendi.:p-2
Tadilat yarıda|Usta işi yarım bırakıp telefonunu değiştirdi.|Yeni ekip tut:p-6|Sözleşmeyle itiraz et:s6|İşi küçült:p-2m-3|Eksik malzemeleri tekrar aldın.:p-4
Gürültülü komşu|Evin yanındaki daire günlük kiraya dönmüş.|Yalıtım yaptır:p-4|Yönetimle görüş:s4|Kayıt tut:m-3z1|Uykusuz geceler uzadı.:h-4
Kanalizasyon payı|Sokaktaki altyapı yenilemesinin bir kısmı mülk sahiplerine kaldı.|Payımı yatır:p-5|Taksit iste:s3p-1|Metrajı kontrol ettir:p-2z2|İkinci etap faturası geldi.:p-3
debt
Arayan numara|Alacaklı artık doğum gününü ailenden önce hatırlıyor.|Ödeme planı iste:s4z2|Ek vardiya ara:p2h-4|Aramaları sessize al:o-3|Takip masrafı eklendi.:p-2
Kapanmayan hesap|Borç dökümünde anlamadığın işlem ücretleri var.|Kalem kalem itiraz et:s5|Danışmana git:p-1z2|Ek gelir ara:p1m-4|Faiz farkı yansıtıldı.:p-2
Borç kapatma vaadi|Bir şirket peşin ücretle borcunu hafifleteceğini söylüyor.|Teklifi araştır:z2s3|Ön ücret ver:p-2|Kendim pazarlık et:m-3|Görüşmeler uzarken masraf arttı.:p-2
Aileye ulaşan mektup|Borç bildirimin aile sohbetinin ana gündemi oldu.|Açıkça anlat:o4m-3|Konuyu kapat:s4|Bütçe çıkar:z3m-2|Mesele uzak akrabalara yayıldı.:m-6
Son ödeme günü|Bir ödeme ile temel ihtiyaçların aynı güne denk geldi.|Ek iş yap:p2h-4|Ötelemeyi iste:s4|Harcamayı kıs:h-2m-2|Gecikme ücreti kesildi.:p-1
adult
Yanlış havale iddiası|Bir yabancı sana yanlış para gönderdiğini söylüyor. Hesapta hareket yok.|Bankaya bildir:o3s2|İyi niyetle öde:p-3|İletişimi kes:m-1|Numaran başka dolandırıcılara dağıtıldı.:s5
Sahte kefillik|Hiç görmediğin bir sözleşmede kefil olarak adın geçiyor.|İmzaya itiraz et:s6|Avukat tut:p-4|Belge topla:z2m-3|Dosya masrafı sana kaldı.:p-3|Ortak mağdurları bul:o3s5
Diş faturası|Sert bir çekirdek akşam yemeğini taksitlendirdi.|Kalıcı tedavi seç:p-4|Geçici işlem yaptır:p-1h-2|Başka klinik ara:s4|Ek müdahale gerekti.:p-2h-2
Kaybolan valiz|Otobüsten senin valizin yerine düğün süsleri çıktı.|Tutanak tut:s4|Temel eşya al:p-2|Sahibini ara:o2m-2|Eksik eşyalar için ödeme yapılmadı.:p-2
Abonelik labirenti|İptal ettiğin üyelik üçüncü kez yenilenmiş.|İade talep et:s4|Çıkış bedeli öde:p-1|Tüketici başvurusu yap:z2m-2|Bir yıllık bedel daha çekildi.:p-2
Bozuk soğutucu|Dolap durmuş. İçerideki yemekler senden önce emekli olmuş.|Yeni dolap al:p-4|Servis çağır:p-1|Geçici çözüm ara:s5|Bozulan erzak bütçeni sarstı.:p-1
Kimlik karışıklığı|Adaşının borcu yüzünden hesabın inceleniyor.|Belgeleri topla:s5|Uzman tut:p-3|Kuruma şahsen git:m-3z1|İşlemler için tekrar yol parası verdin.:p-2
Sahte ilan|Fotoğrafın izinsiz bir reklamda kullanılıyor.|Kaldırılmasını iste:s4|Hukuki destek al:p-3|Açıklama yayımla:o2m-3|Reklam başka hesaplara sıçradı.:m-5
Sokak röportajı|Cümlenin ortasını kesmişler. Artık savunduğun şeyin karşıtısın.|Tam kaydı iste:s4|Düzeltme yayımla:o3m-2|Gündemden düşmesini bekle:m-3|Kesit yeniden dolaşıma girdi.:s6
Bozulan gözlük|Ödünç aldığın pahalı gözlük çantanda kırıldı.|Yenisini al:p-3o3|Tamir ettir:p-1|Durumu anlat:o2s3|Sahibi değer kaybı istedi.:p-2
Sahte çekiliş|Kazandığın söylenen ödül için teslimat ücreti istendi.|Mesajı bildir:o2s2|Ücreti gönder:p-1|Hesabı engelle:m-1|Bilgilerin reklam listesine düştü.:s4
Hatalı sayaç|Faturaya göre evinde küçük bir fabrika çalışıyor.|Sayacı incelet:p-1z1|Faturayı öde:p-5|İtiraz et:s5|İnceleme bedeli eklendi.:p-2|Komşularla sayaçları karşılaştır:o2s3
Kayıp emanet|Bir tanıdığının bıraktığı zarf ortada yok.|Zararı karşıla:p-4|Birlikte ara:s5|Kaybı hemen bildir:o3m-2|Aranızdaki güven sarsıldı.:m-6
İptal edilen sefer|Son sefer iptal oldu. Firma anlayışın için teşekkür ediyor.|Otelde kal:p-2|Terminalde bekle:h-3|Ortak araç bul:p-1s2|Ertesi gün de dönüş uzadı.:m-4|İade kuyruğuna gir:s5
Sahte yardım kampanyası|Paylaştığın kampanyanın belgeleri tutarsız çıktı.|Düzeltme paylaş:o4m-3|Sessizce sil:o-5|Bağışçılara ulaş:o5s6|Paylaşımın yüzünden hesap soruldu.:m-6
Gıda zehirlenmesi şüphesi|Aynı masada yemek yiyen herkes sırayla kötüleşiyor.|Muayeneye git:p-1|Durumu bildir:o3s3|Planları iptal edip dinlen:m-3|İyileşmen uzadı.:h-5
Sızan veriler|Bir mağaza kişisel bilgilerini yanlışlıkla yayımladı.|Şikâyet oluştur:s4|Hesapları gözden geçir:z2m-2|Destek hizmeti al:p-2|Adına açılan kayıtları düzeltmen gerekti.:s7
Yanlış teslimat|Kapına pahalı bir paket bırakıldı. Alıcı birkaç sokak ötede.|Teslim et:o4s2|Kuryeyi çağır:m-2|Paketi sakla:o-9p2|Teslim görüntüsü tartışma yarattı.:p-2m-4|Şubeye götür:o2p-1
Cenaze masrafı|Uzak bir tanıdığın cenazesi için senden beklenmedik katkı istendi.|Katkıda bulun:p-2o3|Organizasyona yardım et:s4o3|Reddet:m-3|Masraf paylaşımı tartışmaya dönüştü.:s5
Kırık kaldırım|Yürürken düştün. Belediyenin uyarı levhası ertesi gün geldi.|Muayene ol:p-1|Şikâyet kaydı aç:o2s4|Dinlen:m-2h-1|Bileğin bir süre daha ağrıdı.:h-4
senior
Emeklilik kaydı|Eski çalışma kayıtlarının bir bölümü arşivde görünmüyor.|Arşive başvur:s5|Uzman tut:p-3|Belgeleri kendim sırala:z2m-2|Eksik evrak için yolculuk gerekti.:p-2
Yalnız geçen bayram|Bayram ziyaretlerinin tamamı tek bir toplu mesaja dönüştü.|Sofra kur:p-2m2|Eski dostları ara:s2|Yalnız kal:m-5|Beklediğin telefon gelmedi.:m-5
Hatıra kutusu|Nem eski fotoğrafları birbirine yapıştırmış.|Restorasyon yaptır:p-3|Kalanları tara:z2s3|Hasarlıları ayır:m-4|Bazı yüzler tamamen silindi.:m-5
Sahte torun telefonu|Biri akraban olduğunu söyleyip acil para istiyor.|Aileyi ara:s3|Para gönder:p-4|İhbar et:o3s4|Aynı numara çevreni de aradı.:m-4
Bakım teklifi|Bir bakım şirketi ömür boyu hizmet için bugün imza istiyor.|Sözleşmeyi incelet:p-2|Kapora ver:p-5|Teklifi reddet:s2|Şirket kapandı, evrak işleri uzadı.:s6|Yakınlarımla seçenekleri araştır:z2m-2`);

if(!resumeCurrentLife())start();
saveCurrentLife();
setTimeout(()=>{const l=$("ld");l.classList.add("off");setTimeout(()=>l.remove(),600)},2000);
