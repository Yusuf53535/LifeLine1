// Kalıcı rahatsızlıklar. Değerler oyun dengesi içindir.
const LIFE_LONG_DATA=[
 ['fibro','Fibromiyalji',18,18000,'Yaygın ağrı','Taşınma günü','Ağrıların arttı. Arkadaşına taşınırken yardım edeceğine söz vermiştin.','Kutuları etiketle','Her şey yerine ulaştı. Kedi de mutfak eşyası sayıldı.','Koli taşı','Akşama sırtını doğrultamadın.'],
 ['tinnitus','Kronik kulak çınlaması',14,8500,'Çınlama','Sessiz sinema','Çınlama yüzünden filmin fısıltılı finalini kaçırdın.','Altyazıyı aç','Katilin ismi köşeli parantez içinde yazıyordu.','Salona sor','Üç ayrı final dinledin. Hiçbiri tutmadı.'],
 ['narco','Narkolepsi',12,24000,'Gündüz uykululuğu','Son durak','Uykun bastırdı. Otobüste ineceğin durağa altı durak var.','Alarm kur','Zil çalınca yarım otobüs seninle indi.','Manzaraya odaklan','Gözünü açtığında otobüs yıkanıyordu.'],
 ['meniere','Ménière hastalığı',20,19500,'Baş dönmesi','Dönen salon','Düğünde başın dönmeye başladı. Halayın başı sana mendili uzattı.','Oturarak ritim tut','Masanın kaşıklarıyla orkestraya katıldın.','Kalabalığa karış','Geceyi erkenden bitirmek zorunda kaldın.'],
 ['rhinitis','Kronik alerjik rinit',7,6000,'Burun tıkanıklığı','Polen festivali','Burnun akarken çiçek festivalinde fotoğraf çekilmen istendi.','Kapalı sergiye geç','Plastik çiçekler arasında şahane çıktın.','Pozu bozma','Hapşırdığın kare festivalin afişi oldu.'],
 ['ibs','İrritabl bağırsak sendromu',14,10500,'Karın ağrısı','Uzun metraj','Karnın ağrıyor. Yönetmen dört saatlik filminde ara vermeyi reddediyor.','Koridor koltuğuna geç','Rahatça çıkıp döndün. Hâlâ açılış sahnesindeydin.','Ortada kal','Dışarı çıkarken on iki kişiden özür diledin.'],
 ['rls','Huzursuz bacak sendromu',16,12000,'Kesintili uyku','Gece vardiyası','Bacakların yüzünden yine uyuyamadın. Sabah erkenden bir gezi var.','Geç gruba katıl','Geç kalktın ve gün batımına yetiştin.','İlk gruba yetiş','Gün doğumunu otobüste uyuyarak geçirdin.'],
 ['dryeye','Kronik kuru göz',12,7000,'Göz yanması','Final bölümü','Gözlerin yanıyor. Dizinin son bölümü internete düştü.','Sesli betimlemeyi aç','İlk kez arka plandaki ipuçlarını fark ettin.','Tek oturuşta izle','Ekran karardığında gözlerini açmakta zorlandın.']
];
for(const [id,n,a,c,symptom,t,d,x,y,u,v] of LIFE_LONG_DATA){
 DIS.push({id,n,a,c,symptom,sev:2,newCondition:true,lasting:true,fatality:0});
 EV.push({t,d,a:[a,150],hideOdds:true,symptomEvent:true,f:()=>!S.jail&&S.dis?.some(q=>q.id===id),c:[
  {t:x,m:y,fx:{m:2}},{t:u,m:v,fx:{m:-2,h:-1}},
  {t:'Bugünü kendine ayır',m:'Programı iptal edip dinlendin.',fx:{h:2,m:-1}}
 ]});
}
function tickLasting(q,d){
 const supported=q.paceAge===S.age;
 const flare=Math.random()<(q.t ? .18 : .38);
 const health=Math.max(0,(q.t?0:1)+(flare?2:0)-(supported?1:0));
 const mood=Math.max(0,(flare?3:1)-(supported?2:0));
 apply({h:-health,m:-mood});
 const fee=q.t?healthcareCost(d.c/4):0;
 S.p-=fee;
 q.report=(flare?'Alevlenme':'Sakin dönem')+' · Sağlık −'+health+' · Mutluluk −'+mood+(fee?' · −'+TL(fee):'');
 line(d.n+' · '+d.symptom+' · '+q.report,flare?'bad':'');
}
function journalRows(){
 const list=(S.dis||[]).filter(q=>dget(q.id));
 const used=S.pacingAge===S.age;
 const rows=list.map(q=>{
  const d=dget(q.id);
  const available=d.lasting&&!used&&!S.dead&&!S.jail;
  return {ic:d.lasting?'🩺':'📋',t:d.n+(q.years?' · '+q.years+' yıl':''),
   d:[q.t?'Tedavide':'Tedavisiz',d.symptom,q.report,q.paceAge===S.age+1?'Gelecek yıl için planlandı':available?'Tempo düşür · 1 mutluluk karşılığında gelecek yılki etkileri azalt':''].filter(Boolean).join(' · '),
   disabled:!available||S.m<1,f:()=>{
    if(!available||S.pacingAge===S.age||S.m<1||S.dead||S.jail)return;
    S.m-=1;S.pacingAge=S.age;q.paceAge=S.age+1;
    line(d.n+' için gelecek yılın programını hafiflettin. (−1 mutluluk)');render();if(typeof queueLifeSave==="function")queueLifeSave();
   }};
 });
 if(!rows.length)rows.push({ic:'🌿',t:'Aktif hastalık yok',d:'Yeni teşhisler burada görünecek.',disabled:true});
 if(!S.jail&&list.some(q=>!q.t&&!dget(q.id).ac))rows.push({ic:'🏥',t:'Tedaviye başla',d:'Hastalığı seç ve ücretini gör',f:dTreat});
 return rows;
}
function openHealthJournal(){pgOpen(()=>({title:'SAĞLIK GÜNLÜĞÜ',rows:journalRows()}))}

// tür | olay | durum | seçenek ve sonucu | alternatif ve sonucu
const STREET_STORIES=`fun|Kedi konseyi|Üç kedi apartman girişinde seni bekliyor.|Selam ver|En küçüğü peşine takılıp seni eve bıraktı.|Toplantıyı yönet|Oy birliğiyle kapıcı seçildin.
fun|İsmin yanlış|Bardakta adın yerine Şampiyon yazıyor.|Kupayı kaldır|Kafeden alkış yükseldi.|Sebebini sor|Kasiyer herkese aynı motivasyonu veriyormuş.
fun|Bedava konser|Komşu aynı notayı iki saattir çalışıyor.|Ritim tut|Duvarın ötesinden düete başladınız.|Nota iste|Meğer kapı gıcırdıyormuş.
fun|Mahalle arşivi|Eski bir fotoğrafta bugünkü bakkalı gördün.|Aynı kareyi çek|Tabeladan başka her şey değişmiş.|Bakkala göster|Sana dükkânın ilk veresiye defterini gösterdi.
fun|Tesadüfi rehber|Turistler seni rehber sanıp peşine takıldı.|En güzel sokağı göster|Hep birlikte kedili bir avlu keşfettiniz.|Haritayı aç|Kendi mahallende bir müze buldun.
fun|Çorap müzesi|Çamaşır makinesinin arkasından on tek çorap çıktı.|Sergi aç|En çok ilgiyi ıslak dönem eserlerin gördü.|Eşleştir|Renk körü olmadığını bir kez daha anladın.
fun|Yanlış doğum günü|Parkta bir grup sana pasta uzattı.|Şarkıya katıl|Bir dakika içinde fahri kuzen oldun.|Kimin günü diye sor|Pasta köpek içinmiş. Sana da kurabiye verdiler.
fun|Canlı yayın|Sokak röportajında sana hayatın anlamını sordular.|Kahvaltı de|Bir simitçi seni alkışladı.|Soruyu geri sor|Muhabir ilk kez kendi sorusunu düşündü.
fun|Kayıp tarif|Bir kitabın arasından lekeli bir tarif çıktı.|Dene|Ölçü birimi göz kararı olan bir tatlı yaptın.|Tarihini araştır|Kırk yıl önceki bir gazete yarışmasını buldun.
fun|Minik orkestra|Yağmur olukları ayrı ayrı ses çıkarıyor.|Kayıt al|Telefonuna harika bir zil sesi yaptın.|Ritmi say|Bozuk oluğun her beş vuruşta sustuğunu çözdün.
fun|Yürüyen reklam|Bir güvercin omzuna kondu.|Ağır ağır yürü|Meydanın en çok fotoğrafı çekilen heykeli oldun.|Halkasını incele|Bir yarış güvercininin mola yeri olmuşsun.
fun|İmza günü|Seni tanımadığın bir yazara benzettiler.|Kendi adını yaz|İlk hayranınla fotoğraf çektirdin.|Kitabı incele|Arka kapaktaki ikizini keşfettin.
fun|Bulut oylaması|Gökyüzünde dev bir şekil var.|Patates de|Herkes acıktı.|Fotoğrafı çevir|Ters bakınca tam bir ejderha çıktı.
fun|Asansör şiiri|Biri aynaya şiirin ilk dizesini yazmış.|Kafiyeyle tamamla|Ertesi gün altına kalp çizilmişti.|Şairi araştır|Dize bir deterjan reklamındanmış.
risk|Sahte indirim|Kasada ürünün fiyatı iki katına çıktı.|Etiketi kontrol et|Eski fiyatı kabul ettiler.|İndirime güven|İki ürün parası ödedin.
risk|Su altında|Mutfaktan şıpırtı geliyor.|Vanayı kontrol et|Kaçağı erken fark ettin.|Sabah bak|Parkeler gece boyunca yüzme öğrendi.
risk|Korsan taksi|Şoför taksimetrenin tatilde olduğunu söylüyor.|Başka araç çağır|Biraz bekledin ama normal ücret ödedin.|Pazarlığa gir|Köprüye çıkmadan köprü parası verdin.
risk|Deneme üyeliği|Ücretsiz denemenin son gecesi.|Şimdi iptal et|Onay ekranını yedi denemede geçtin.|Sabah hatırlat|Yıllık üyeliğin gece yarısı başladı.
risk|Kırık ekran|Telefonun cebinden kayıyor.|Çantaya koy|Ekran kurtuldu.|Tek elle yakala|Telefonu havada iki kez sektirip düşürdün.
risk|Bagaj ruleti|Bavulunla aynı renkte beş bavul var.|Etikete bak|Kendi bavulunu buldun.|İlkini al|Havaalanına ikinci kez taksiyle döndün.
risk|Ucuz tamir|Tamirci faturasız iş için indirim önerdi.|Belge iste|Aynı arıza garantiden çözüldü.|Sözüne güven|Ertesi gün dükkânın yerinde çiçekçi vardı.
risk|Buzlu kaldırım|Otobüs kalkmak üzere. Zemin buzlu.|Sonrakini bekle|Şoför de bekledi. Sen de yetiştin.|Koş|Dizlerin asfaltla tanıştı.
risk|Çürük sandalye|Piknikte sandalyen çatırdıyor.|Örtüye geç|Yere yakın olmak huzur verdi.|Kıpırdama|Sandalye seni kendi kararıyla yere indirdi.
risk|Son merdiven|Asansör bozuk, elinde ağır paketler var.|İki tur yap|Biraz yoruldun ama her şey sağlam.|Tek seferde çık|Belin bir hafta itiraz etti.
risk|Uçan tabela|Rüzgâr tabelayı yerinden oynattı.|Yolunu değiştir|Tabelanın düştüğünü uzaktan gördün.|Videoya çek|Kaçarken bileğini incittin.
risk|Acı yarışması|Menüde son sosun yanında üç kafatası var.|Normal sipariş ver|Yemeğin tadını alabildin.|Rekoru dene|Gecenin kalanını midenle pazarlık ederek geçirdin.
risk|Karanlık koridor|Depoda ışık yanmıyor.|Fener bul|Yerdeki oyuncak arabayı gördün.|Ezbere yürü|Oyuncak araba senden hızlı çıktı.
risk|Dar geçit|Bisiklet yolunu bir kamyon kapattı.|İnip yürü|Kısa bir mola iyi geldi.|Aradan sıyrıl|Gidonu sürtüp dirseğini sıyırdın.
school|Grup ödevi|Sunumda tek çalışan sensin.|Görevleri kura ile dağıt|Herkes en az bir slayt hazırladı.|Tek başına bitir|Öğretmen diğerlerinin adını bile hatırlamadı.
school|Teneffüs borsası|Bir silgiye üç kalem teklif edildi.|Takası kabul et|Sınıfın kırtasiyecisi oldun.|Silgiyi incele|Üzerinde sınav tarihleri yazıyordu.
school|Okul radyosu|Mikrofon açık kaldı.|Şarkı söyle|Teneffüs zilinin yeni sesi oldun.|Anons yap|Kayıp montlar sahibini buldu.
school|Sürpriz sınav|Tahtada sadece bir soru var.|Şekil çiz|Cevabı çizerek anlattın.|Tersinden düşün|Sorudaki mantık hatasını buldun.
school|Kantin sırası|Son tost için iki kişi kaldınız.|Paylaş|Yarım tostla bir arkadaş kazandın.|Kura çek|Madeni para tostun içine düştü.
work|Toplantı maratonu|Toplantıların fazlalığını konuşmak için toplantı var.|Beş dakika sınırı koy|İlk kez kahven soğumadı.|Gündemi yaz|Üç toplantıyı tek e-postada çözdün.
work|Ofis bitkisi|Masandaki bitki herkesten hızlı büyüyor.|Çelik dağıt|Katın tamamı ormana döndü.|Türünü araştır|Sarmaşığın neden yazıcıya uzandığını çözdün.
work|Yanlış ek|Müdür rapor yerine tatil listesini yolladı.|Özelden uyar|Sana sessizce teşekkür etti.|Şablon öner|Dosyalar artık tarih sırasına girdi.
work|Sessiz istifa|Yazıcı sadece sen gelince çalışıyor.|Adını koy|Herkes yazıcıya Selim demeye başladı.|Kabloya bak|Sandalyenin fişi oynattığını keşfettin.
work|Mesai sonu|Tam çıkarken acil başlıklı bir ileti geldi.|Konuyu sor|Acil olan şey pasta seçimiydi.|Öncelik listesi yap|Ertesi sabahın işini planladın.
elder|Park ligi|Bankta iki rakip seni hakem seçti.|Maçı anlat|Çevrene küçük bir tribün toplandı.|Kurallara bak|İkisi de yıllardır yanlış oynuyormuş.
elder|Eski kaset|Kutudan kendi gençlik sesin çıktı.|Düet yap|İki ayrı yaşın ilk kez aynı nakaratta buluştu.|Kaydı çöz|Unuttuğun bir mahallenin adını hatırladın.
elder|Çay saati|Komşular senden gezi planı bekliyor.|Sahile götür|Dönüşte minibüs korosuna dönüştünüz.|Tarihi rota çiz|Çocukluğundaki sinemanın izini buldun.
elder|Anı defteri|Bir genç senden hayat dersi istedi.|En komik hatanı anlat|İkiniz de gülmekten konuyu unuttunuz.|Birlikte yaz|Bir sayfalık anın ilk taslağı bitti.`;

const cashRisks=['Sahte indirim','Su altında','Korsan taksi','Deneme üyeliği','Kırık ekran','Bagaj ruleti','Ucuz tamir'];
for(const row of STREET_STORIES.split('\n')){
 const [kind,t,d,x,y,u,v]=row.split('|');
 const risk=kind==='risk', money=cashRisks.includes(t);
 const a={fun:[8,150],risk:[18,150],school:[6,17],work:[18,150],elder:[60,150]}[kind];
 const safe={t:x,m:y,fx:risk?{m:-1,z:1}:{m:3}};
 const other={t:u,m:v,fx:risk?(money?{p:-[950,8200,1200,2400,4800,1800,6100][cashRisks.indexOf(t)],m:-2}:{h:-4,m:-2}):{z:2,m:1}};
 if(risk)other.w=[.42,money?'Bu kez şansın yaver gitti. Ekstra masraf çıkmadı.':'Kıl payı atlattın. Sonradan düşününce dizlerin titredi.',{m:2}];
 EV.push({t,d,a,hideOdds:true,streetStory:true,hardship:risk,costsMoney:money,
  f:()=>!S.jail&&(kind!=='work'||!!S.job),
  c:t.length%2?[safe,other]:[other,safe]});
}
