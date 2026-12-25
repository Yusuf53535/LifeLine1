// Grup, başlık, durum ve her seçim için metin, sonuç, etki.
const PERSONAL_SCENES=[
 ['friend','Aynı fotoğrafı çekelim','@ eski bir fotoğrafınızı aynı yerde yeniden çekmeyi öneriyor. Mekân artık bir çorbacı.',
 'Aynı pozu ver','Arkada kâseyle bekleyen garson da fotoğrafa girdi.','joy',
 'Birlikte çorba için','Fotoğraftan hatırlamadığın bir günü uzun uzun konuştunuz.','bond',
 'Eski mahalleyi dolaş','İkinizin de ezbere bildiği kestirme yol hâlâ duruyor.','walk'],
 ['friend','Takma ad meselesi','@ telefonunda seni hâlâ yıllar önceki takma adınla saklıyor.',
 'Eski hikâyeyi anlat','Hikâyenin ikinizde de farklı bir sonu varmış.','bond',
 'Yeni isim öner','Artık rehberde Acil Durum Tatlı Danışmanı olarak kayıtlısın.','joy',
 'Neden sevmediğini açıkla','Telefonunu çıkarıp adını hemen değiştirdi.','talk'],
 ['friend','Sessiz rekabet','@ senden önce bir hedefe ulaştı. Tebrik mesajını üçüncü kez silip yazıyorsun.',
 'Dürüstçe kutla','İçinde tuttuğun kıskançlık bir anda küçüldü.','talk',
 'Nasıl yaptığını sor','Sana yalnızca başarılarını gösterdiğini, üç kez de başarısız olduğunu öğrendin.','learn',
 'Kendi hedefini yaz','İkinizin aynı takvime göre yaşamadığını fark ettin.','brave'],
 ['partner','Çiftler yarışması','@ bir yarışmaya katılmak istiyor. İlk soru birbirinizin en sevdiği yemek.',
 'Gözün kapalı cevapla','İkiniz de aynı yanlış cevabı verdiniz. Jüri bunu uyum saydı.','joy',
 'Birbirinize sorular yazın','Yeni bir hayalini öğrendin.','bond',
 'Baş başa vakit geçir','Yarışmayı unuttunuz. Gecenin en iyi kısmı eve yürümekti.','walk'],
 ['partner','Kırık kupa','@ yanlışlıkla en sevdiğin kupayı kırmış. Yerine aynısını bulmak için saatlerce aramış.',
 'Parçaları birleştirin','Artık birlikte yaptığınız yamuk bir kalemliğiniz var.','bond',
 'Neden önemli olduğunu anlat','Kupanın arkasındaki hikâyeyi ilk kez anlattın.','talk',
 'Fincan koleksiyonunu azalt','Dolapta uzun zamandır aradığın üç şey ortaya çıktı.','calm'],
 ['partner','Haritasız gün','@ bütün gün telefonları kapatıp şehri keşfetmeyi önerdi.',
 'Sırayla yön seçin','Üç sokak sonra başlangıç noktasına döndünüz. Bu sefer başka yoldan çıktınız.','walk',
 'İlk açık kapıdan girin','Kendinizi ücretsiz bir seramik dersinde buldunuz.','learn',
 'Bir banka oturun','Yanınızdan geçen insanlara birlikte hayali hayatlar yazdınız.','bond'],
 ['loyal','Kapının önünde','@ hiçbir şey sormadan iki kişilik yemek getirdi. Bugün gerçekten kötü görünüyorsun.',
 'İçeri davet et','Yemek soğudu ama uzun zamandır ilk kez içini döktün.','talk',
 'Birlikte yürüyün','İkiniz de yarım saat konuşmadınız. Sessizliğin de bir sohbet olduğunu fark ettin.','walk',
 'Yarın arayacağını söyle','Bu akşam dinlenip yarın aramaya karar verdin.','rest'],
 ['loyal','Referans mektubu','@ senin için bir referans yazmış. Mektupta kendini tanıyamayacak kadar iyi görünüyorsun.',
 'En iyi cümleyi sakla','O cümleyi masanın üstüne astın.','brave',
 'Sen de bir tane yaz','İkiniz de birbirinizin fark etmediği bir özelliğini keşfettiniz.','bond',
 'Abartıları çiz','Geriye yarım sayfa kaldı. Yine de gururlandın.','learn'],
 ['loyal','Sekiz dakikalık mesaj','@ kötü bir gününde yanında olduğunu söylemek için ses kaydı yolladı. İlk iki dakika rüzgâr.',
 'Sonuna kadar dinle','Sonda seni güldürmek için yaptığı taklidi az kalsın kaçırıyordun.','joy',
 'Görüntülü ara','Telefonu kapatırken sesin daha sağlam çıkıyordu.','talk',
 'Birlikte çözüm ara','Dertlerini parçalara bölünce nereden başlayacağını gördün.','learn'],
 ['user','İkinci cüzdan','@ doğum günü için yer ayırtmış. Rezervasyon senin adına, davetli listesinde ise sen yoksun.',
 'Rezervasyonu iptal et','Takviminden bir akşam, omzundan bir yük kalktı.','limit',
 'Hesabı bölüşmeyi öner','Grup sohbetinde bir anda herkesin interneti kesildi.','nerve',
 'Yüz yüze sor','İlk kez senden özür diledi. Şimdi sıra davranışlarında.','talk'],
 ['user','Etiket oyunu','@ seninle çekildiği fotoğrafın altına tanımadığın bir markanın reklamını koydu.',
 'Fotoğrafı kaldırmasını iste','Fotoğraf yerine boş bir sandalye koydu. Reklam hâlâ orada.','limit',
 'Açıklama iste','Aldığı ücretin bir kahve olduğunu itiraf etti.','learn',
 'İşi şakaya vur','Yorumuna markadan daha fazla beğeni geldi.','joy'],
 ['user','Ödünç başarı','@ senin fikrini kendi fikri gibi anlattı. Anlatırken senden örnek istiyor.',
 'Sözü devral','İşin ince ayrıntılarını anlatınca kimin fikri olduğu anlaşıldı.','nerve',
 'Özelden uyar','Başkasının emeğini kullanmakla ilgili kısa ve net bir konuşma yaptın.','limit',
 'Birlikte tamamlayın','Bu kez ikinizin de adını ilk sayfaya yazdırdın.','bond'],
 ['split','Çifte kutlama','@ doğum gününe diğer ebeveynin gelirse erkenden ayrılacağını söyledi.',
 'Ayrı ayrı görüş','İki küçük kutlama yaptın. Mumları ikinci seferde üflemek daha kolaydı.','bond',
 'Tek davet gönder','Herkes kendi kararını verdi. Bu kez arada sen kalmadın.','brave',
 'Kutlamayı ertele','Kendine sessiz bir akşam hediye ettin.','rest'],
 ['split','Aile albümü','@ eski fotoğrafları iki kutuya ayırıyor. Hepinizin olduğu kareler ortada kaldı.',
 'Kopyalarını çıkar','İkiniz de aynı fotoğrafın farklı bir ayrıntısını hatırladınız.','bond',
 'Birlikte bak','İlk kez geçmişten konuşurken kimse suçlanmadı.','talk',
 'Ortak albümü sakla','Çocukluğunu ikiye bölmek zorunda olmadığını hissettin.','brave'],
 ['split','Mesaj taşıyıcısı','@ diğer ebeveynine uzun bir mesaj iletmeni istedi. Mesajın sonu bile “bunu sen söyle” diye bitiyor.',
 'Aracı olmayı reddet','Telefonu geri verdin. Omuzların biraz gevşedi.','nerve',
 'Nedenini sor','Aslında tek istediği biraz dinlenmekmiş.','talk',
 'Ortak takvim oluştur','Bundan sonra tarihleri sen taşımayacaksın.','learn'],
 ['mind','Uykuya beş kala','Aklın, yıllar önce yanlış söylediğin bir kelimeyi gece yarısı yeniden gündeme getirdi.',
 'Deftere not al','Kâğıtta tek satıra sığan şey kafanda üç sezon sürmüştü.','calm',
 'Ekranı kapat','Sonunda sabah alarmından önce uyudun.','rest',
 'Komik tarafını yaz','Belki de hayatının ilk stand-up malzemesini buldun.','joy'],
 ['mind','Hayır deme provası','Takvimin dolu. Biri daha “sadece beş dakika” istedi.',
 'Kibarca reddet','Dünya dönmeye devam etti. Biraz şaşırdın.','brave',
 'Yarına bırak','Boşalan saati kimseye söylemedin.','rest',
 'İşleri sırala','En acil görünen işin geçen yıl bittiğini fark ettin.','learn'],
 ['mind','İçindeki jüri','Bir başarı listesi yazman istendi. Kâğıdın başına sadece tarih attın.',
 'Küçük şeylerden başla','Bir sayfa doldu. Yazın bile değişti.','brave',
 'Eski bir anıyı düşün','Bir zamanlar zor gelen bir şey artık günlük rutinin olmuş.','calm',
 'Karikatürünü çiz','İçindeki eleştirmen komik bir şapkayla daha az korkutucu göründü.','joy'],
 ['health','Plan değişikliği','@ takibinle uzun zamandır beklediğin bir etkinlik çakıştı.',
 'Programı hafiflet','Etkinliğin kısa bölümüne yetiştin, kendine de zaman kaldı.','pace',
 'Yardım iste','İşleri bölüşünce gün biraz kolaylaştı.','calm',
 'Yeni bir tarih bul','Takviminde ilk kez kendine ait bir hafta sonu var.','rest'],
 ['health','İyi günler defteri','@ ile geçen yılın zor günlerini not etmişsin. İyi günlerin sayfası bomboş.',
 'Güzel bir anını ekle','Defterin ilk renkli sayfasını açtın.','joy',
 'Önümüzdeki yılı planla','Yoğun günlerin arasına molalar ekledin.','pace',
 'Eski notları karşılaştır','Bir yılda ne kadar yol katettiğini fark ettin.','brave'],
 ['health','Bitmeyen tavsiyeler','@ hakkında aile grubuna yine on yedi mesaj gelmiş. Sonuncusu komşunun kuzeninden.',
 'Sınırını açıkla','Grup sessizliğe büründü. Sonra biri kedi fotoğrafı attı.','brave',
 'Bildirimleri kapat','Günün geri kalanını telefonsuz geçirdin.','rest',
 'Sorularını not et','Bir sonraki görüşmende sormak istediklerini toparladın.','calm'],
 ['tenant','Damlaya damlaya','@ mutfak tavanında bir leke buldu. Her yağmurda başka bir ülkeye benziyormuş.',
 'Usta çağır','Sorun büyümeden onarıldı.','repair',
 'Yerinde incele','Sızıntının yerini bulup geçici bir yama yaptınız.','patch',
 'Sonraya bırak','Bir sonraki yağmurda haritaya yeni bir kıta eklendi.','wear'],
 ['tenant','Taşınan piyano','@ bir piyano getirdi. Kapı kasası enstrümandan iki parmak daha darmış.',
 'Kapıyı yenilet','Piyano girdi. İlk parçayı apartman dinledi.','repair',
 'Birlikte menteşeyi söküp tak','İki saat ve üç eğitim videosundan sonra başardınız.','patch',
 'Zorlayarak geçirin','Kapı ilk kez kendi sesini çıkardı.','wear'],
 ['tenant','Fayans bilmecesi','@ banyoda gevşeyen fayansları bildirdi. Aynı deseni üreten son fabrika kapanmış.',
 'Banyoyu elden geçir','Renkler sonunda birbirini tutuyor.','repair',
 'Küçük bir mozaik yap','Deseni tutturamadınız ama eve imzanızı attınız.','patch',
 'Olduğu gibi bırak','Gevşeyen fayansların sayısı arttı.','wear'],
 ['director','Soyadı indirimi','@ akrabalara indirim isteyen bir kuzenin fişini masaya bıraktı.',
 'Herkese aynı kuralı koy','Çalışanlar ilk kez aynı cevabı verebildi.','rep',
 'Kararı ona bırak','İndirimi reddetti. Aile grubunda sessiz bir akşam geçirdiniz.','trust',
 'Bir günlük kampanya aç','Kuzenle birlikte bütün mahalle sıraya girdi.','sales'],
 ['director','Patronun çocuğu','@ fikirlerinin sırf soyadı yüzünden kabul edildiğini düşünüyor.',
 'İsimsiz öneri kutusu kur','En iyi öneri gece vardiyasından geldi.','rep',
 'Bir projeyi tek başına ver','Kendi ekibini topladı. Sana yalnızca sonucu gösterdi.','trust',
 'Yeni ürünü dene','İlk müşterilerden beklenmedik bir sipariş geldi.','sales'],
 ['director','İlk kötü yorum','@ tek yıldızlı bir yoruma üç sayfa cevap hazırladı.',
 'Müşteriyi dinleyin','Sorun yan dükkândaymış. Yorum düzeltildi.','rep',
 'Yanıtı ona bırak','Üç sayfayı iki cümleye indirmeyi kendi öğrendi.','trust',
 'Tanıtım günü düzenle','Yeni müşteriler yorumdan çok sunumla ilgilendi.','sales'],
 ['secret','Tanıdık titreşim','Şantaj mesajından sonra tanımadığın bir numara yeniden aradı. Bu kez sadece kargo görevlisiymiş.',
 'Biraz ara ver','Telefonu kenara koyup kendine geldin.','rest',
 'Bir yakınınla konuş','Başına gelenleri anlatınca yük biraz hafifledi.','calm',
 'Sınırlarını belirle','Her aramayı cevaplamak zorunda olmadığını hatırladın.','brave'],
 ['secret','Eski ekran görüntüsü','Telefonundaki anılar özelliği sana şantaj mesajının ekran görüntüsünü hatırlattı. Teşekkürler teknoloji.',
 'Anı önerilerini kapat','Telefonun nostalji anlayışına bir sınır koydun.','calm',
 'Bugünü fotoğrafla','Bir sonraki yıl için daha güzel bir anın var.','joy',
 'Yaşadıklarını yaz','O günkü haline bugün söylemek istediğin şeyi buldun.','brave'],
 ['secret','Bir başkasının sırrı','Bir tanıdığın benzer bir tehdit aldığını anlattı. Sesinden korktuğunu anladın.',
 'Yanında kal','Bir süre birlikte oturdunuz. İkiniz de biraz rahatladınız.','calm',
 'Deneyimini anlat','Kendi hikâyeni ilk kez utanmadan anlattın.','brave',
 'Birlikte destek arayın','Yalnız başına düşünemediği seçenekleri birlikte sıraladınız.','learn']
];

// Yeni bir pencere sırası oluşturma. Uygun yıllarda sıradan bir olayın yerini al.
function personalScene(fallback){
 if(!fallback||fallback.rareLifeRisk||fallback.hardship||fallback.storyStart||fallback.diagnosisEvent||fallback.symptomEvent||fallback.hobbyEvent||S.jail||S.dead||S.age<12||S.age-(S.personalSceneAge??-10)<3||Math.random()>=.48)return fallback;
 const social=(S.people||[]).filter(q=>lifeFriend(q)&&q.pa>=12&&q.friendPattern?.known&&!q.friendPattern.distance);
 const parents=S.parentsSplit?(S.people||[]).filter(q=>!q.dead&&['Anne','Baba'].includes(q.role)):[];
 const targets={
  friend:(S.people||[]).filter(q=>lifeFriend(q)&&q.pa>=12&&!q.friendPattern?.distance),
  partner:S.partner&&!S.partner.dead?[S.partner]:[],
  loyal:social.filter(q=>q.friendPattern.type==='loyal'&&(S.m<60||innerLife().anxiety>35||S.p<0)),
  user:social.filter(q=>q.friendPattern.type==='user'),
  split:parents.length===2?parents:[],
  mind:innerLabels(innerLife()).length||lifePlan().stress>=50?[S]:[],
  health:(S.dis||[]).filter(q=>dget(q.id)?.lasting),
  tenant:S.age>=18?syncPropertyUnits().filter(u=>u.rented&&u.condition>10):[],
  director:S.biz?[familyDirector(S.biz)].filter(Boolean):[],
  secret:S.age>S.lastThreat&&S.age-S.lastThreat<=8?[S]:[]
 };
 const available=PERSONAL_SCENES.filter(([kind,t])=>targets[kind].length&&S.age-(S.eventLastAge?.[t]??-100)>=14);
 if(!available.length)return fallback;
 const row=R(available),[kind,title,desc]=row,q=R(targets[kind]);
 const who=kind==='partner'?tripName(q):kind==='health'?dget(q.id).n:kind==='tenant'?rentalFile(q).name+' ('+q.name+' #'+q.id+', kiracın)':kind==='director'?q.n+' (şirket yöneticisi, çocuğun)':kind==='split'?q.n+' ('+q.role+')':q.n?q.n+' (arkadaşın)':'';
 const fee=kind==='tenant'?Math.max(1,Math.round(tenantRent(q)*.14)):0;
 const choices=[];
 for(let i=3;i<row.length;i+=3){
  const [t,m,action]=row.slice(i,i+3);
  if(action==='repair'&&S.p<fee){
   choices.push(turnChoice('Kiracıyla masrafı görüş','Kiracı tamiri üstlendi. Gelecek yıl ilk kiradan masrafı düşeceksin.',{},()=>{
    const file=rentalFile(q);file.repairCredit=(file.repairCredit||0)+fee;S.personalSceneAge=S.age;
    turningBook().records.push({age:S.age,t:title,d:who+' · Kiradan düşülecek tutar '+TL(fee)});
   }));
   continue;
  }
  const impact={
   talk:()=>{q.b=cl(q.b+4);emotionalImpact(-9,2)},
   walk:()=>{q.b=cl(q.b+3);apply({h:2});innerLife().fatigue=cl(innerLife().fatigue-6)},
   bond:()=>{q.b=cl(q.b+8);apply({m:2})},
   limit:()=>{q.b=cl(q.b-6);emotionalImpact(-8,6);q.friendPattern.distance=true;if(q.friendStoryData)delete q.friendStoryData.request;line('Mesafe koydun. İlişkilerden yeniden görüşebilirsin.')},
   nerve:()=>{q.b=cl(q.b-2);emotionalImpact(-4,8)},
   rest:()=>{innerLife().fatigue=cl(innerLife().fatigue-12);apply({h:1})},
   learn:()=>apply({z:2}),joy:()=>apply({m:5}),
   brave:()=>emotionalImpact(-2,9),calm:()=>emotionalImpact(-13,1),
   pace:()=>{q.paceAge=S.age+1;line('Gelecek yıl bu rahatsızlığın etkisi azalacak.')},
   repair:()=>{S.p-=fee;const file=rentalFile(q);file.careThrough=file.years+2;line('İki yıl boyunca kiracı hasarı riski yarıya indi.')},
   patch:()=>{innerLife().fatigue=cl(innerLife().fatigue+8);apply({z:1})},
   wear:()=>{q.condition=Math.max(5,q.condition-8);line('Evin durumu %'+q.condition+'.')},
   rep:()=>{S.biz.rep=cl((S.biz.rep??50)+5);line('Şirket itibarı %'+S.biz.rep+'.')},
   trust:()=>{q.b=cl(q.b+7);S.biz.mor=cl((S.biz.mor??60)+4);line('Çalışan morali %'+S.biz.mor+'.')},
   sales:()=>{const b=S.biz;b.mod??={};b.mod.rev=(b.mod.rev||0)+.05;line('Sonraki hesap döneminde satışlara %5 katkı.')}
  }[action];
  choices.push(turnChoice(t+(action==='repair'?' · '+TL(fee):action==='limit'?' ve mesafe koy':''),m,{},()=>{
   S.personalSceneAge=S.age;
   const x=innerLife(),old=[x.anxiety,x.confidence,x.fatigue];
   impact();
   const changes=[x.anxiety,x.confidence,x.fatigue].map((v,k)=>v===old[k]?'':['Kaygı','Özgüven','Yorgunluk'][k]+' '+(v>old[k]?'+':'')+(v-old[k])).filter(Boolean);
   if(changes.length)line(changes.join(' · '));
   turningBook().records.push({age:S.age,t:title,d:(who?who+' · ':'')+t+' — '+m});
  }));
 }
 return turnEvent(title,desc.replace('@',()=>who),choices);
}
// Sözün sahibi kişi kaydında tutulur. Aynı isimdeki kişiler karışmaz.
function pendingOuting(){
 return (S.people||[]).find(q=>q.outingDue!=null&&!q.dead&&!q.enemy&&!q.friendPattern?.distance);
}
function outingRows(q){
 if(!tripsAllowed()||!S.people.includes(q)||q.dead||q.enemy||q.friendPattern?.distance||!tripFriends().includes(q))return [];
 const pending=pendingOuting(),age=S.age;
 if(pending===q)return [{ic:'🤞',t:'Sözünü tut',d:q.outingDue+' yaşına kadar birlikte bir plan yap',f:openDayTrips}];
 if(pending||S.outingStart===age||age-(q.lastOutingPromise??-8)<4)return [];
 return [{ic:'🤞',t:'Birlikte vakit geçirme sözü ver',d:'Bu yıl veya gelecek yıl birlikte bir gezi yap',f:()=>{
  if(!tripsAllowed()||age!==S.age||S.outingStart===age||pendingOuting()||!tripFriends().includes(q))return;
  q.outingDue=age+1;q.lastOutingPromise=age;S.outingStart=age;
  line(q.n+' ile gezi için sözleştin. Aktivitelerden “Bugün ne yapsak?” bölümüne gir.');planRefresh();
 }}];
}
function finishOuting(q,kept){
 const who=tripName(q);
 delete q.outingDue;
 q.b=cl(q.b+(kept?6:-7));
 const record=kept?'Sözünü tuttun.':'Gezi sözünü unuttun.';
 const note=kept?R(['O günü takviminde işaretlemişti.','Ayrılırken aynı günün tekrarını istedi.','Birlikte çekildiğiniz fotoğrafı sakladı.']):'Bütün yıl senden haber bekledi.';
 emotionalImpact(kept?-6:4,kept?3:-2);
 turningBook().records.push({age:S.age,t:record,d:who+' · '+note});
 line(who+' · '+record+' '+note,kept?'good':'bad');
}
function checkOutingYear(){
 for(const q of S.people||[]){
  if(q.outingDue==null)continue;
  if(q.dead||q.enemy||q.friendPattern?.distance){delete q.outingDue;continue}
  if(S.jail>0){q.outingDue++;continue}
  if(S.age>q.outingDue)finishOuting(q,false);
 }
}
