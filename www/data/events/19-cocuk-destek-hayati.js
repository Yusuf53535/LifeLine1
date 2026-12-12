// hedef | başlık | durum | seçim~sonuç~etkiler (en fazla dört seçim)
const CHILD_SUPPORT_STORIES=`
any|Kılavuzdan büyük çocuk|{p} için gelen bilgilendirme dosyası çocuğun kendisinden ağır görünüyor.|Önemli soruları ayır~Dosyadan uygulanabilir bir plan çıkardınız.~b3t2s-2|Her sayfayı aynı gece bitir~Bilgi arttı, uykun azaldı.~z1h-2s3
any|Yardımın gizli şartı|Bir tanıdık {p} için yardım teklif ediyor ama karşılığında fotoğraf paylaşmak istiyor.|Önce mahremiyeti koru~Desteğin şartını kabul etmedin.~b3t3s1|Paylaşımı kabul et~Yardım geldi ama sınırınız belirsiz kaldı.~b-3t-3m1
any|İyi geçen kontrol|{p} için yapılan takip görüşmesinde işe yarayan destekler netleşiyor.|Planı günlük hayata uygula~Küçük düzenlemeler günü kolaylaştırdı.~b4t2m2|Raporu çekmeceye kaldır~Bilgi günlük rutine yansımadı.~b-1s2
any|Mükemmel ebeveyn yarışması|Bir aile grubu {p} için yaptığınız her şeyi kıyaslıyor.|Kendi ihtiyaçlarına odaklan~Puan tablosundan uzaklaştın.~b3s-3|Grubu geçmeye çalış~Desteği performans yarışına çevirdin.~m-2s4
any|Sıradan güzel pazar|{p} ile kimseye bir şey kanıtlamadan güzel bir gün geçiriyorsunuz.|Anın tadını çıkar~Birlikte keyifli bir anınız oldu.~b5m3s-2|Her anı raporlaştır~Gün biraz görev gibi geçti.~b-1s2
any|Her sorunun bilirkişisi|Bir akraba {p} hakkında iki video izleyip uzman kesilmiş.|Somut desteği sor~Tavsiyeyi gerçek yardımdan ayırdın.~b2s-1|Her öneriyi sırayla dene~Birbirini tutmayan fikirler sizi yordu.~h-1s4
any|Bakım nöbetinde yorgunluk|{p} ile ilgilenirken kendi dinlenmeni uzun süredir erteliyorsun.|Yakınlarla görev paylaş~Dinlenmek için alan açıldı.~b2h2s-3|Tek başıma sürdür~Yükünü paylaşmadan tükendin.~h-3m-2s4
any|Kardeşin duyulmayan sesi|Evde bütün konuşmalar {p} etrafında dönüyor; diğer yakınların sessizleşiyor.|Herkese ayrı zaman ayır~Ailede birden fazla ihtiyaca yer açtın.~b3t2m2|Kimse başka şey istemesin de~Evde söylenmeyen kırgınlık kaldı.~b-3m-2s3
any|Raporun soyadı|{p} için hazırlanan belgede soyadı yanlış yazılmış; görevli belgenin yanlış olamayacağını söylüyor.|Düzeltmeyi yazılı iste~Yanlışın resmen incelenmesini sağladın.~z2s1|İnatla tartış~Yazı değişmedi, gün yorucu bitti.~h-1s4
any|Erişilebilirlik ödülü|Bir kurum {p} için erişilebilirlik ödülü almış; girişteki basamak hâlâ yerinde.|Somut düzeltme talep et~Tören yerine erişimi konuşturdun.~b3honor2s1|Sadece fotoğraf çektir~Ödül parladı, engel kaldı.~b-2t-2m1
any|Uzayan destek sırası|{p} için başvurduğun destek hizmeti beklemeye alınmış.|Alternatifleri araştır~Beklerken kullanabileceğiniz yollar buldun.~b3z2s1|Takibi tamamen bırak~Belirsizlik gündelik yükü artırdı.~b-2s4
any|İyilikten izinsiz paylaşım|Bir tanıdık {p} hakkında duygusal bir paylaşım yapmış.|Kaldırılmasını iste~Mahremiyetinize sınır çizdin.~b3t3s1|İlgi geliyor diye bırak~Özel hayatınız başkalarının hikâyesi oldu.~b-3t-3m1
any|Küçük uyarlama büyük rahatlık|Evdeki basit bir düzenleme {p} için işleri kolaylaştırıyor.|İşe yarayanı kalıcılaştır~Günlük yükünüz biraz azaldı.~b4m2s-2|Eski düzeni hemen geri getir~Kolaylık kısa sürdü.~b-2s2
any|Yardım istemenin provası|{p} için destek istemeyi zayıflık gibi gördüğünü fark ediyorsun.|Somut bir ricada bulun~Yalnız yapmak zorunda olmadığını gördün.~b2h1s-3|Hiçbir şeyi belli etme~Yük görünmez kaldı.~h-2s4
any|Ailenin kendi esprisi|{p} ile aranızdaki günlük bir aksiliğe birlikte gülüyorsunuz.|Birlikte gül~Mizahınız yakınlık oldu.~b5m3|Başkasını güldürmek için abart~Özel an gösteriye dönüştü.~b-3t-2
hearing|Altyazı müzayedesi|Aile filmi gecesinde {p} için altyazı açılıyor; altyazı repliklerin yarısını uyduruyor.|Uygun sürüm bul~Herkes aynı hikâyeyi izledi.~b4m2|Film bitene kadar idare et~Birlikte izleme planı aksadı.~b-2m-1
hearing|Yüzünü dönerek konuşmak|Kalabalıkta herkes {p} ile arkasını dönerek konuşuyor.|İletişim düzenini değiştir~Sohbete katılması kolaylaştı.~b4t2s-1|Daha yüksek konuşun de~Ses arttı, anlaşılmak artmadı.~b-2s3
hearing|Sessiz zil|{p} için kullanılan bildirim yalnız sesli olduğu için kaçırılıyor.|Görsel uyarıyı araştır~Günlük haberleşmeyi erişilebilir düşündünüz.~b3z2s-1|Her seferinde kız~Tasarım sorunu onun üstüne kaldı.~b-5t-3s3
hearing|İşaretlerin aileye gelişi|Bir tanıdık {p} ile iletişim için yeni işaretler öğrenmek istiyor.|Birlikte öğren~İletişimin yükü tek kişide kalmadı.~b5m2z1|Yalnız ona öğretin de~Ailenin katılımı sınırlı kaldı.~b-2s2
hearing|Yanlış anlaşılmış şaka|{p}, gürültülü masadaki şakanın neden komik olduğunu soruyor.|Sohbeti paylaş~Dışarıda kalmadan eğlenceye katıldı.~b4t2|Sonra anlatırım deyip unut~Masada yalnız hissetti.~b-4t-2
hearing|Duyuruya alternatif|Bir gezi görevlisi {p} için yazılı program hazırlamış.|Uygulamayı destekle~Geziye erişmek kolaylaştı.~b4m2s-2|Nasıl olsa ben anlatırım de~Bilgi yine tek kişiye bağlandı.~b-1s2
vision|Konuşan menünün susması|{p} için dijital menü ekran okuyucuyla çalışmıyor.|Erişilebilir menü iste~Yemek seçimini birlikte yapabildiniz.~b4t2|Onun yerine sipariş ver~Seçim hakkı kolaylık uğruna daraldı.~b-3t-2
vision|Yer değiştiren mobilya|Evde eşyaların yeri haber verilmeden değişmiş; {p} zorlanıyor.|Yerleşimi birlikte anlat~Ortak alanı daha anlaşılır yaptınız.~b4s-1|Alışır diye geç~Günlük hayat gereksiz zorlaştı.~b-3s3
vision|Tarifin rengi yetmiyor|Bir etkinlikte bütün talimatlar yalnız renklerle veriliyor.|Başka işaretler eklet~Etkinliğin yolu herkese açıldı.~b4z1|Sadece kenardan izlet~Katılım fırsatı azaldı.~b-3m-1
vision|Sesli kitabın robotu|{p} için açılan sesli kitap dramatik sahneyi banka çağrısı gibi okuyor.|Birlikte başka anlatım seç~Kötü robot sesine gülüp hikâyeye döndünüz.~b4m3|Dinlemiş olmak için sürdür~Kitap keyiften göreve döndü.~b-2s1
vision|Dokunarak keşif|Bir müze {p} için dokunsal anlatım hazırlamış.|Birlikte keşfet~Sergiyi başka bir yoldan paylaştınız.~b5m2z1|Programı aceleye getir~Hazırlanan imkândan az yararlandınız.~b-2s2
vision|Yol tarifi turnuvası|Herkes {p} için aynı anda yol tarif ediyor; kimse birbirini dinlemiyor.|Tek ve açık anlatım kur~Yardım anlaşılır hâle geldi.~b3s-2|Herkes daha çok anlatsın de~İyi niyet gürültüye dönüştü.~b-2s3
mobility|Rampanın önündeki saksı|{p} ile geldiğiniz yerde rampa süs bitkilerine ayrılmış.|Geçişi açtır~Dekor yerine erişim öncelik oldu.~b4honor2s1|Dönüp eve git~Gününüz başkasının ihmaliyle daraldı.~b-2m-2
mobility|Asansörün yıllık izni|{p} ile gideceğiniz binada asansör yine bakımda.|Erişilebilir alternatif iste~Planı tamamen kaybetmediniz.~b3s1|Habersizce planı iptal et~Sözü alınmadan günü değişti.~b-3t-2
mobility|Uygun ulaşım günü|Bir ulaşım seçeneği {p} için gerçekten işe yarıyor.|Deneyimi not al~Sonraki geziler için yol buldunuz.~b4m2s-2|Yeni yolu unut~Bir sonraki plan yine belirsiz kaldı.~b-1s2
mobility|Sormadan yardım|Bir yabancı {p} için kullanılan aracı izinsiz hareket ettiriyor.|Önce izin istemesini söyle~Kişisel alanın sınırını korudun.~b4t3|İyilik sayıp sus~Rahatlığı için kararı başkası verdi.~b-4t-3
mobility|Sporun başka yolu|{p} için uyarlanmış bir etkinlik fırsatı bulunuyor.|Birlikte seçenekleri incele~Katılım için yeni alan açıldı.~b5m2|Yapamaz diye peşinen reddet~Denemeden kapıyı kapattın.~b-4t-2
mobility|Erişilebilir tuvaletin deposu|{p} için aradığınız tuvalette temizlik malzemeleri istiflenmiş.|Kullanılabilir hâle getirt~Günlük bir ihtiyacı görünür kıldın.~b3honor2s1|Hiç söylemeden uzaklaş~Gezi gereksiz yere zorlaştı.~b-2h-1s3
school|Destek planı toplantısı|Okul, {p} için yeni düzenlemeleri seninle konuşmak istiyor.|İhtiyaçları birlikte hazırla~Toplantıda somut talepler oldu.~b4t2s-1|Her şeye otomatik evet de~Plan gerçek ihtiyacı tam yansıtmadı.~b-2s3
school|Sınıfın küçük değişimi|{p} için yapılan küçük sınıf düzenlemesi diğer öğrencilere de yarıyor.|Öğretmenle takip et~İşe yarayan değişiklik korundu.~b4m2|Artık her şey çözüldü say~Yeni ihtiyaçları fark etmek gecikti.~b-1s2
school|Dışarıda bırakılan gezi|Okul gezisi {p} düşünülmeden hazırlanmış.|Eşit katılım iste~Planı yeniden düşünmelerini sağladın.~b4honor2s2|Başından vazgeç~Geziye katılım ihtimali kapandı.~b-4m-2
school|Acıma notu|Bir görevli {p} için emeğinden çok acıma üzerinden konuşuyor.|Becerisine odaklanmasını iste~Çabası kendi değeriyle görüldü.~b4t3|Duygusal övgüyü yeterli say~Emeğinin ayrıntısı görünmez kaldı.~b-2t-2
school|Akran zorbalığı haberi|{p}, okulda dışlayıcı sözlerle karşılaştığını anlatıyor.|Dinle ve okuldan takip iste~Yalnız olmadığını hissetti.~b5t4s1|Aldırma geçer de~Yaşadığını tek başına taşımaya başladı.~b-5t-4s3
development|Bir adımın kendi takvimi|{p}, başkalarının takviminden farklı bir hızla yeni beceri kazanıyor.|Kendi ilerlemesini kutla~Kıyas yerine çabasını gördün.~b5m3|Akranlarıyla kıyasla~Gelişim desteği baskıya dönüştü.~b-4t-2s3
development|Görsel programın gücü|{p} için hazırlanan basit günlük program işe yarıyor.|Programı birlikte güncelle~Gün daha öngörülebilir oldu.~b4s-2|Habersizce her şeyi değiştir~Alışılan düzen kayboldu.~b-3s3
development|Kalabalık gelen gün|Yoğun ve gürültülü bir ortam {p} için yorucu geliyor.|Mola ve sakin alan bul~İhtiyacını görüp dinlenebildiniz.~b4h1s-2|Herkes dayanıyor de~Zorlanması duyulmadı.~b-4s4
development|Kendi yöntemi|{p}, bir işi alışılmıştan farklı ama işleyen biçimde yapıyor.|İşe yarayan yolu destekle~Kendi becerisine güveni arttı.~b5t3|Sadece benim yolum olsun de~Sonuçtan çok itaati önemsedin.~b-4t-3
early|İlk destek randevusu|{p} için ilk görüşmede aile olarak nereden başlayacağınızı konuşuyorsunuz.|Sorularla katıl~Bir sonraki adım daha anlaşılır oldu.~b3z2s-2|Her şeyi aynı anda üstlen~Plan yerine yorgunluk birikti.~h-2s4
early|Bebeğin dosya numarası|{p} henüz küçücükken kurumun dosya numarası uzadıkça uzuyor.|Belgeleri tek yerde topla~Evrak yükünü daha rahat izledin.~z2s-1|Her şeyi ezberlemeye çalış~Eksik bilgi aramak seni yordu.~h-1s3
adult|Bana da sorun|Yetişkin {p} hakkında herkes seninle konuşuyor, ona değil.|Sözü kendisine bırak~Kendi hayatında söz hakkı buldu.~b5t4|Ben daha iyi anlatırım de~Kararı konuşmada bile dışarıda kaldı.~b-5t-4
adult|Kendi iş planı|{p}, kendi çalışma hedefini anlatıyor; sen endişeleniyorsun.|Destek ihtiyacını birlikte tart~Hedefini ciddiye aldığını gördü.~b5t3|Peşinen imkânsız say~Kendi geleceği konusunda yalnız kaldı.~b-5t-3
adult|Bağımsız ev fikri|{p}, daha bağımsız yaşamak için plan yapmak istiyor.|Erişim ve desteği birlikte planla~Bağımsızlığı somut adımla konuştunuz.~b5t3s1|Konuyu konuşmayı yasakla~Kaygın onun sözünü kapattı.~b-5t-4s3
adult|Destek almak güçsüzlük değil|{p}, yardım isterken kendi kararlarının da korunmasını istiyor.|İhtiyacı kendisinden öğren~Yardımı karar hakkıyla birleştirdiniz.~b5t3|Bırak ben yöneteyim de~Yardım bağımsızlığını daralttı.~b-5t-3
any|Yardım masasının üst katı|{p} için erişim danışmanlığına geldiniz; danışma masasına erişilemiyor.|Ulaşılabilir görüşme iste~Hizmetin kendi engelini görünür kıldın.~b3honor2s1|Sadece telefonda çözmeyi dene~İlk bilgiyi aldın ama tam görüşme ertelendi.~z1s2|Kimseye söylemeden dön~Yolculuk yorucu bir boşluğa dönüştü.~h-1m-2s3
school|İlk kendi sunumu|{p}, sınıfta kendi hazırladığı sunumu yapmak istiyor.|İstediği desteği sor~Başarı kendi emeği olarak kaldı.~b5t3m2|Bütün sunumu ben hazırlarım de~Yardımın onun anlatımını gölgeledi.~b-3t-2|Öğretmenle erişimi planla~Katılabilmesi için somut hazırlık yaptınız.~b4t2s-1
`;
function childSupportEventTargets(key){
 return (S.people||[]).filter(p=>!p.dead&&['Oğul','Kız'].includes(p.role)&&supportDetails(p)&&
  (key==='any'||key===p.disability.id||key==='school'&&p.pa>=6&&p.pa<18||key==='early'&&p.pa<6||key==='adult'&&p.pa>=18));
}
function registerChildSupportStories(table){
 const seen=new Set();let count=0;
 for(const raw of table.trim().split('\n')){
  const [key,title,prompt,...options]=raw.split('|');if(seen.has(title)||!prompt||options.length<2||options.length>4)throw Error('Geçersiz çocuk destek olayı: '+title);seen.add(title);count++;
  let shown=null;
  const event={t:title,a:[18,125],childSupportEvent:true,supportTarget:key,hideOdds:true,
   f:()=>!!(S&&!S.dead&&!S.jail&&childSupportEventTargets(key).length),
   d:()=>{const child=R(childSupportEventTargets(key));shown={life:S,age:S.age,child,used:false};return prompt.replaceAll('{p}',child.n)},
   c:options.map(option=>{const [label,result,spec]=option.split('~');if(!label||!result||!spec)throw Error('Eksik destek seçeneği: '+title);return {t:label,m:'Kararını verdin.',run:()=>{
    if(!shown||shown.used||shown.life!==S||shown.age!==S.age||!childSupportEventTargets(key).includes(shown.child))return;
    shown.used=true;const child=shown.child,trust=consequenceEffects(spec,child,'child-support');
    rememberRelationship(child,'support-event:'+title,label+' — '+result,trust);
    line(child.n+': '+result,trust<0?'bad':'info');queueLifeSave();
   }}})};
  EV.push(event);
 }
 if(count!==50)throw Error('Tam 50 çocuk destek olayı olmalı: '+count);
}
registerChildSupportStories(CHILD_SUPPORT_STORIES);
