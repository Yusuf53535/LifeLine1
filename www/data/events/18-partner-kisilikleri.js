// Her başlık bir kişiliğe, altındaki altı satır bağımsız bir duruma aittir.
// başlık | durum | seçim~sonuç | seçim~sonuç
const PARTNER_TRAIT_STORIES=`
#İyi dinleyici
Yarım kalan cümle|{p}, kalabalıkta yarım bıraktığın derdi sonradan soruyor.|Açıkça anlat~Yükünü biraz paylaştın.|Konuyu kapat~Israr etmedi, mesafenizi fark etti.
Ezberlenen ayrıntı|{p}, aylar önce anlattığın küçük korkuyu hatırlıyor.|Teşekkür et~Dinlendiğini hissettin.|Büyütme de~Özenini küçümsenmiş hissetti.
Söz sırası|{p}, bütün akşam seni dinledi; kendi günü hiç sorulmadı.|Onun gününü sor~Sohbetiniz karşılıklı oldu.|Anlatmayı sürdür~Dinlemek ona mesai gibi geldi.
İşten gelen öfke|{p}, patronuna kızgınlığını dinlerken çözüm mü destek mi istediğini soruyor.|Sadece dinle de~İhtiyacını daha iyi anladı.|Beni anlamıyorsun de~İyi niyetli soru tartışmaya döndü.
Sessiz refakat|{p}, zor gününde konuşmadan yanında oturmayı teklif ediyor.|Birlikte otur~Sessizlik bu kez yalnızlık değildi.|Yalnız kalmak iste~Alanına saygı duydu, merakı kaldı.
Dinleyicinin sınırı|{p}, aynı tartışmayı her gece dinlemekten yorulduğunu söylüyor.|Destek yükünü paylaş~İlişkinizde nefes alanı açıldı.|Bunu da mı dinlemeyeceksin~Kendini ücretsiz terapist gibi hissetti.
#Sadık
Kolay çıkış|{p}, işsiz kaldığın dönemde masrafları birlikte azaltmayı öneriyor.|Ortak bütçe kur~Yükü takım gibi taşıdınız.|Hiçbir şeyi değiştirme~Desteğini sınırsız kaynak saydın.
Dedikodu duvarı|{p}, hakkında yayılan dedikoduyu sana sormadan paylaşmamış.|Birlikte açıklığa kavuştur~Güveniniz karşılık buldu.|Konuyu önemsiz say~Yanında durmasının değeri görülmedi.
Sınır koyan mesaj|{p}, kendisine gelen flört mesajını açıkça gösteriyor.|Sınırları konuş~Şeffaflık yakınlığınızı güçlendirdi.|Telefonunu sürekli denetle~Dürüstlük gözetimle karşılandı.
Zor ziyaret|{p}, keyifsiz bir aile ziyaretinde yanında kalmak istiyor.|Desteğini kabul et~Günü birlikte atlattınız.|Benim yerime ilgilen de~Dayanışma görev devrine dönüştü.
Takımın iki kişisi|{p}, seni savunduğu konuda aslında hatalı olduğunu öğreniyor.|Hatamı kabul et~Sadakat doğruyu saklamak zorunda kalmadı.|Yine beni savun de~Vicdanıyla ilişkin arasında kaldı.
Eski dostun teklifi|{p}, seni dışlayan bir davete tek başına gitmek istemiyor.|Kendi kararını ver de~Bağlılıkla özgürlüğü birlikte korudunuz.|Gitmesini yasakla~Gönüllü desteği zorunluluğa çevirdin.
#Meraklı
Çekmece sorusu|{p}, eski mektuplarının hikâyesini merak ediyor.|İstediğim kadarını anlat~Sınırların içinde yakınlaştınız.|İzinsiz okumasına göz yum~Merakla mahremiyet karıştı.
Yeni kurs hevesi|{p}, hiç denemediğiniz bir atölyeyi araştırmış.|Birlikte dene~Yeni bir ortak anınız oldu.|Her merakı pahalı bul~Hevesi küçümsendiğini hissetti.
Ailede soru yağmuru|{p}, aile yemeğinde herkesin geçmişini tek tek soruyor.|Nazikçe ara verdir~Sohbet sorguya dönüşmedi.|Daha da teşvik et~Bir akrabanın sınırına çarptınız.
Bilmediğini söylemek|{p}, bilmediğin konuda senden kesin cevap bekliyor.|Birlikte araştır~Yanılmayı paylaşabildiniz.|Cevap uydur~Sonradan yanlışın ortaya çıktı.
Yarım saatlik sapak|{p}, eve dönüşte gördüğünüz serginin içine bakmak istiyor.|Kısa süre ayır~Rutin akşamınız değişti.|Haber vermeden uzaklaş~Merakı reddedilmek gibi algıladı.
Sonsuz karşılaştırma|{p}, küçük bir alışveriş için kırk yorum açmış.|Araştırmaya süre koy~Karar verebildiniz.|Bir site daha aç~Akşamınız yorumlarda kayboldu.
#Sabırlı
Geciken buluşma|{p}, gecikmene kızmadan bekliyor; bu üçüncü kez oldu.|Özür ve plan sun~Bekleyişini görünür kıldın.|Nasıl olsa bekler de~Sabrını alışkanlıkla tüketmeye başladın.
Öğrenme virajı|{p}, yeni bir beceride zorlanırken sana yardım ediyor.|Yavaşça dene~Birlikte küçük ilerleme kaydettiniz.|Öfkemi ona boşalt~Yardım etmek ağırlaştı.
Uzayan sıra|{p}, resmî daire sırasını sakin karşılıyor.|Beklerken sohbet et~Sıkıcı günü paylaştınız.|Görevliye bağır~Sakinliği senin gerilimine çarptı.
Son damla uyarısı|{p}, uzun süredir ertelediğin sözü artık hatırlatıyor.|Somut tarih ver~Güveni onarmak için adım attın.|Yine sonra de~Sabır sessiz bir kırgınlığa dönüştü.
Farklı tempolar|{p}, sen hazır olana kadar planı yavaşlatmayı öneriyor.|Ortak tempo belirle~İkinizin ihtiyacı da yer buldu.|Bütün planı bırakmasını iste~Uyum tek taraflı fedakârlık oldu.
Sakin itiraz|{p}, bağırmadan ama kararlı biçimde bir isteğini reddediyor.|Kararını dinle~Sabrın teslimiyet olmadığını gördün.|Sesini yükselt~Sakin konuşma güven kaybetti.
#Romantik
Sıradan salı|{p}, sebepsiz bir ev yemeğini randevuya çevirmiş.|Telefonsuz katıl~Özeni karşılıksız kalmadı.|Fotoğraf çekip çık~Anıdan çok görüntü kaldı.
Yanlış çiçek|{p}, sevmediğin çiçekleri heyecanla getirmiş.|Zevkimi nazikçe anlat~Gelecek sürprizler için birbirinizi tanıdınız.|Hediyeyle dalga geç~Çiçekten çok hevesi soldu.
Yıl dönümü hesabı|{p}, tanışmanızın küçük bir ayrıntısını kutlamak istiyor.|Kendi anımı ekle~Ortak hikâyeniz büyüdü.|Bunlar gereksiz de~Senin için küçük olan ona battı.
Herkesin önünde jest|{p}, kalabalığın önünde sana şiir okumak istiyor.|Sınırımı özelce söyle~Romantizme ortak ölçü buldunuz.|Orada alay et~Jest utanca dönüştü.
Eski usul mektup|{p}, elle yazdığı bir mektubu çekmecene bırakmış.|Cevap yaz~İlişkinize saklanacak bir anı eklendi.|Okumadan kenara koy~Beklediği karşılık gelmedi.
Plansız kaçamak|{p}, iş takvimini sormadan romantik bir gün planlamış.|Birlikte tarih değiştir~Jesti sorumluluklara uydurdunuz.|Her şeyi iptal ettir~İyi niyet karşılıklı siteme dönüştü.
#Dürüst
Pahalı dürüstlük|{p}, ortak hesabı etkileyen küçük hatasını saklamadan söylüyor.|Çözümü konuş~Dürüstlüğü cezalandırmamış oldun.|Hatasını herkese anlat~Açıklık güvenli hissettirmedi.
Yeni kıyafetin cevabı|{p}, kıyafetini beğenmediğini açıkça söylüyor.|Kendi zevkimi koru~Farklı düşünerek anlaşabildiniz.|Beni sevmiyorsun de~Zevk farkı sevgi sınavına döndü.
Unutulan sözün itirafı|{p}, unuttuğu plan için bahane üretmiyor.|Yeni plan yap~Hayal kırıklığını onaracak alan açıldı.|Yalan söyleseydin de~Açık sözlülüğü değersizleştirdin.
Aile masasında gerçek|{p}, akrabalarının abartılı hikâyesini düzeltiyor.|Sonra üslubu konuş~Gerçekle nezaketi birlikte tarttınız.|Masada taraf tutup bağır~Düzeltme aile kavgasına dönüştü.
Beklenmeyen eleştiri|{p}, kendisini dinlemediğini örnekleriyle anlatıyor.|Savunmadan dinle~Rahatsızlık konuşulabilir oldu.|Sen de aynısın de~Konu karşılıklı suçlamaya kaydı.
Kolay yalan teklifi|{p}, gitmek istemediğin davet için yalan söylemek istemiyor.|Nazikçe reddet~İkiniz de bahanesiz sınır koydunuz.|Yalanı ona söylet~İlkesini sana borçlu hissettirdin.
#Girişken
İlk tanıştırma|{p}, arkadaşlarını tanıştırmak için küçük bir buluşma ayarlamış.|Kısa süre katıl~Çevresinde yer buldun.|Kimseyle konuşma~Çabası tek taraflı kaldı.
Restoranda yanlış sipariş|{p}, yanlış gelen siparişi nazikçe geri gönderiyor.|Destekle~İhtiyacını söylemek kolaylaştı.|Olay çıkarma de~Haklı talebi küçümsenmiş oldu.
Ortak proje çağrısı|{p}, birlikte yapabileceğiniz bir etkinliğe adınızı yazdırmak istiyor.|Önce koşulları konuş~Girişimi ortak karara dönüştürdünüz.|Benim adıma karar ver de~Sonradan istemediğin yük doğdu.
Kapıdaki komşu|{p}, yeni komşularla hemen tanışmaya gidiyor.|Birlikte git~Yeni çevreniz oluşmaya başladı.|Beni de davetsiz götürme de~Sınırını öğrendi, biraz afalladı.
İş bağlantısı yemeği|{p}, seni tanıdığı bir iş grubuna tanıştırmak istiyor.|Beklentiyi netleştir~Tanışma borç hissine dönüşmedi.|Bana iş ayarla de~Sosyal destek baskıya dönüştü.
Topluluk önünde söz|{p}, bir toplantıda görüşünü sormadan seni öne çıkarıyor.|Sonra sınır koy~Cesaretlendirme biçiminizi konuştunuz.|Onu herkesin önünde sustur~İkiniz de rahatsız kaldınız.
#Çekingen
İlk kalabalık|{p}, arkadaş yemeğinde konuşmaya girmekte zorlanıyor.|Yanında küçük sohbet aç~Kalabalığa daha rahat katıldı.|Niye susuyorsun de~İlgi odağı olmak daha da zorladı.
Telefon provası|{p}, önemli bir aramadan önce cümlelerini prova ediyor.|Birlikte prova et~Kendini daha hazır hissetti.|Onun yerine hemen ara~İşi çözdün ama söz hakkını daralttın.
Düşük sesli istek|{p}, sevmediği mekânı değiştirmek istediğini zor söylüyor.|Alternatifini sor~İhtiyacını söylemesi kolaylaştı.|Çok geç söyledin de~Bir sonraki isteğini de içine attı.
Mesajın taslağı|{p}, ailene göndereceği selam mesajını defalarca siliyor.|Yeterince iyi de~Küçük adımı atabildi.|Kusurlarını tek tek say~Mesaj yine taslakta kaldı.
Dans daveti|{p}, kalabalıkta dans etmek istemiyor.|Sessizce yanında kal~Hayır demek güvenli geldi.|Zorla piste çek~Eğlence onun için baskıya dönüştü.
Yalnız itiraf|{p}, sana açılmasının uzun sürdüğünü anlatıyor.|Kendi hızını kabul et~Yakınlık aceleye gelmedi.|Artık değiş de~Kendisini yetersiz hissetti.
#Maceracı
Rotasız hafta sonu|{p}, dönüş saati belli olmayan gezi öneriyor.|Sınırlarıyla kabul et~Macera günlük hayatınıza sığdı.|Hazırlıksız yola çık~Heyecanla birlikte yorgunluk birikti.
İlk kez denemek|{p}, daha önce yapmadığınız bir sporu denemek istiyor.|Güvenli başlangıç seç~Yeni deneyimi ölçülü yaşadınız.|Hazır olmadan yarış~Keyif, gereksiz gerilime dönüştü.
Tek başına yol|{p}, kısa bir yalnız seyahat planlıyor.|İletişim planı yap~Özgürlükle yakınlık bir arada kaldı.|Gitmesini engelle~Hevesi ilişkinin tartışması oldu.
Maceracının yağmur rotası|{p}, gezi iptal olunca başka rota bulmuş.|Koşulları birlikte kontrol et~Esnekliğin tadını çıkardınız.|Her risk önemsiz de~Hazırlıksızlık günü zorlaştırdı.
Eşyasız yaşam hayali|{p}, tüm eşyaları satıp yola çıkmayı düşünüyor.|Deneme süresi öner~Hayali geri dönüşlü denediniz.|Hemen söz ver~Heyecan geçince ayrıntılar ağır geldi.
Tanıdık tatil savaşı|{p}, her yıl aynı yere gitmekten sıkılmış.|İki isteği bölüştür~Tatilinizde ikinize de yer açıldı.|Alış ya da gelme de~Rota seçimi uzaklaşmaya dönüştü.
#İçedönük
Sosyal pil|{p}, kalabalık günün ardından yalnız kalmak istiyor.|Sessiz zaman tanı~Dinlenince sohbetiniz açıldı.|Beni istemiyorsun de~Yorgunluk reddedilme tartışmasına döndü.
İki kişilik kutlama|{p}, doğum gününü küçük kutlamak istiyor.|Tercihine göre hazırla~Kutlama gerçekten ona göre oldu.|Sürpriz kalabalık çağır~İyi niyetli sürpriz onu bunalttı.
Evde ayrı köşeler|{p}, birlikteyken ayrı şeyler yapmayı öneriyor.|Yan yana dinlen~Yakınlık sürekli konuşmak gerektirmedi.|Her dakika ilgi iste~Birliktelik yorucu hissettirdi.
Davet takvimi|{p}, bu ayki üçüncü daveti pas geçmek istiyor.|Hangisine gideceğimizi seç~Ortak bir tempo buldunuz.|Hepsine gitmek zorundasın de~Sosyal takvim baskı oldu.
Sessiz yolculuk|{p}, uzun yolda pencereyi izliyor.|Sessizliği paylaş~Huzurlu bir yolculuk yaşadınız.|Sürekli neden susuyorsun sor~Sessizlik gerginliğe dönüştü.
Yeni çevreye giriş|{p}, arkadaşlarınla önce tek tek tanışmayı istiyor.|Küçük buluşma ayarla~Tanışmak daha doğal ilerledi.|Büyük sofraya bırak~Kalabalıkta yalnız hissetti.
#Entelektüel
Film sonrası kürsü|{p}, izlediğiniz filmi uzun uzun çözümlemek istiyor.|Fikrimi paylaş~Sohbet yeni bir pencere açtı.|Beni sınava çekme de~Paylaşma isteği küçümsendi.
Bilgi yarışı|{p}, yanlış bildiğin bir ayrıntıyı düzeltiyor.|Kaynağını sor~Birlikte yeni şey öğrendiniz.|Her şeyi sen bil de~Merak üstünlük kavgasına döndü.
Kitap yığını|{p}, ortak alanı kitaplarla doldurmuş.|Yerleşimi konuş~Merakına ve alanına yer açtınız.|Kitaplarını gizlice kaldır~Eşyadan önce güven sarsıldı.
Sürekli dipnot|{p}, hafif sohbette bile kaynak göstermeye başlamış.|Sohbetin temposunu söyle~Birbirinizin beklentisini anladınız.|Sözünü kesip alay et~Kendini gösterişçi sanıldığını hissetti.
Farklı görüş masası|{p}, seninle aynı düşünmediği bir konuyu açıyor.|Merakla dinle~Farklılık yakınlığı bozmadı.|Konuyu yasakla~Konuşulamaz alanınız büyüdü.
Müze mi dizi mi|{p}, boş gününüz için müze gezisi istiyor.|Günü bölüş~İkiniz de istediğinize zaman buldunuz.|Onun zevkine burun kıvır~Plan küçük bir kırgınlığa dönüştü.
#Şefkatli
Sokaktaki dost|{p}, yardıma ihtiyacı olan bir hayvanla ilgilenmek istiyor.|Yapabileceğimiz desteği seç~Sorumluluğu birlikte tarttınız.|Bütün yükü ona bırak~İyi niyeti yalnız mesaiye dönüştü.
Yorgun komşu|{p}, komşuya yardım için ortak planınızı değiştirmek istiyor.|Süreyi birlikte belirle~Yardımla ilişkiniz arasında denge kurdunuz.|Her şeyi iptal et de~Kendi ihtiyacınız konuşulmadan kaldı.
Senin kötü günün|{p}, keyifsiz olduğunu fark edip yanında kalıyor.|Ne istediğimi söyle~Bakımı tahmine bırakmadın.|Öfkemi ona yönelt~Yakın olmak onu incitti.
Herkese yetişmek|{p}, herkesin derdine koşmaktan tükenmiş.|Dinlenmesini destekle~Şefkat kendisine de uzandı.|Bir ricam daha var de~Yüküne bir görev eklendi.
Bağış kararı|{p}, ortak bütçeden yardım yapmak istiyor.|Birlikte miktar seç~Paylaşım ortak karara dayandı.|Bana sormadan yap de~Sonraki masraf sizi şaşırttı.
Kırılan tanıdık|{p}, tartıştığın kişiye de anlayış gösteriyor.|Benim duygumu da anlat~İki tarafı düşünmek mümkün oldu.|Beni seçmek zorundasın de~Empati sadakat sınavına döndü.
#Planlı
Takvim daveti|{p}, randevunuz için hatırlatmalı davet yollamış.|Takvimimi paylaş~Beklentileriniz netleşti.|Bilerek cevap verme~Plan yapmak tek taraflı kaldı.
Yedekli valiz|{p}, kısa geziye ayrıntılı liste hazırlamış.|İhtiyaçları beraber seç~Hazırlık yükünü paylaştınız.|Listeyle alay et~Emeği kontrol merakı sayıldı.
Boş günün programı|{p}, dinleneceğiniz günü saatlere bölmüş.|Boşluk bırakmayı öner~Plana dinlenmek de girdi.|Hiç konuşmadan planı boz~İkiniz de gününü kayıp saydı.
Son dakika misafiri|{p}, habersiz misafir davet etmene geriliyor.|Önceden haber sözü ver~Ortak alanı birlikte yönettiniz.|Bu kadar hesap yapma de~Evde söz hakkı tartışıldı.
Unutulan ödeme|{p}, gecikme yaşamamak için faturaları takip ediyor.|Görev paylaş~Görünmeyen emek bölüşüldü.|Nasıl olsa yaparsın de~Düzen onun tek başına işi oldu.
Tatil tablosu|{p}, tatilin her durağını hesaplamış.|Bir sürpriz gün ekle~Düzenle esneklik birleşti.|Tabloyu çöpe at~Hazırlığı reddedilmiş hissetti.
#Dağınık
Anahtar kazısı|{p}, yine çıkarken anahtarını bulamıyor.|Ortak anahtarlık kur~Küçük alışkanlık işi kolaylaştırdı.|Her gün azarla~Sorun çözülmedi, gerginlik büyüdü.
Sandalyedeki kıta|{p}, kıyafetleri ortak sandalyede biriktirmiş.|Toplama alanı belirle~Dağınıklık için ortak sınır buldunuz.|Hepsini yere at~Dağınıklığa öfke eklendi.
Kayıp belge|{p}, ortak işlemin belgesini nereye koyduğunu unutmuş.|Birlikte dosyala~Tekrarını azaltacak düzen kurdunuz.|Bütün işleri devral~Yükün ve sitemin arttı.
Buzdolabı sürprizi|{p}, unutulan yiyecekleri ancak kokuyla fark ediyor.|Alışveriş düzeni kur~İsrafı birlikte azaltmaya başladınız.|Görmezden gel~Gideriniz ve huzursuzluğunuz büyüdü.
Toplanmış masanın sırrı|{p}, masayı toplarken senin notlarını karıştırmış.|Notlar için alan ayır~İkinizin düzeni belirginleşti.|Onun eşyalarını sakla~Şaka karşılıklı güvensizliğe döndü.
Düzen standardı|{p}, kendi dağınıklığının seni neden yorduğunu soruyor.|Somut görev seç~Suçlama yerine iş bölüştünüz.|Kişiliğine saldır~Temizlik tartışması incitici oldu.
#Cimri
Romantizmin servis ücreti|{p}, hesabı kuruşuna kadar bölüyor; senin içmediğin suyu da saymış.|Adil paylaşımı konuş~Parayla birlikte emeği de hesaba kattınız.|Fark etmez deyip öde~Hesap kapandı, kırgınlık kaldı.
İndirimli yıl dönümü|{p}, kutlamayı kampanya gününe ertelemek istiyor.|Daha sade kutla~Tarihi koruyup masrafı azalttınız.|İki kat pahalı yer seç~Kutlama hesap tartışmasına dönüştü.
Isınma pazarlığı|{p}, ev soğukken ısıtmayı açmayı savurganlık sayıyor.|Konfor sınırı belirle~Tasarrufun bedelini birlikte konuştunuz.|Üşümeye razı ol~Hesap korundu, keyfin kaçtı.
Hediye iadesi|{p}, verdiğin hediyenin iade süresini soruyor.|Ne istediğini sor~Hediye beklentiniz netleşti.|Hediyeyi yüzüne vur~İyi niyet borç defterine döndü.
Ortak tatil cüzdanı|{p}, tatilde ortak masrafa katılmayı sürekli erteliyor.|Bütçeyi önceden ayır~Ödemeler daha adil ilerledi.|Yine ben karşılarım de~Tasarruf sadece ona yaradı.
Misafire ölçülü çay|{p}, misafirlere ikinci çayın maliyetini hesaplıyor.|Özelce konuş~Cömertlik sınırınızı birlikte çizdiniz.|Misafir önünde taklit et~Komiklik onun için utanç oldu.
#Cömert
Herkese benden|{p}, kalabalık sofranın tüm hesabını üstlenmek istiyor.|Bütçeyi hatırlat~Cömertliği borca dönüşmedi.|Herkesi bir daha çağır~Alkış büyüdü, bütçe daraldı.
Büyük hediye|{p}, sana bütçesine göre çok büyük hediye almış.|Duyguyu kabul edip konuş~Değerle fiyatı ayırabildiniz.|Daha büyüğünü bekle~Sevgi alışveriş yarışına döndü.
Borç isteyen dost|{p}, geri dönmeyen borca rağmen yine para vermek istiyor.|Sınırları belirle~Yardımı daha güvenli düşündünüz.|Ortak hesabı aç de~İyi niyet bütçenizi zorladı.
İsimsiz destek|{p}, yaptığı yardımı kimsenin bilmesini istemiyor.|İsteğine saygı duy~Paylaşımı gösteriye çevirmedin.|Herkese anlat~Mahremiyetini onaysız açtın.
Sana kalan son dilim|{p}, istediği son dilimi yine sana bırakıyor.|Birlikte paylaş~Onun isteğine de yer verdin.|Hep benim olsun de~Küçük fedakârlık görünmez oldu.
Akrabalara açık kapı|{p}, ortak evde herkesi uzun süre ağırlamak istiyor.|Süreyi ortak seç~Misafirperverlik ikinizi de gözetti.|Sınırsız kalabilirler de~Kendi alanınız daraldı.
#Rekabetçi
Masa oyunu finali|{p}, basit oyunu olimpiyat elemesine çevirmiş.|Kuralları ve eğlenceyi konuş~Rekabet daha keyifli kaldı.|Hileyle kazan~Zaferin güven kaybına dönüştü.
Adım sayar düellosu|{p}, günlük adımlarınızı yarışa döküyor.|Ortak hedef koy~Birbirinizi desteklediniz.|Yorgunken zorla devam et~Puan uğruna keyfinizi kaçırdınız.
Maaş kıyaslaması|{p}, kazanç farkınızı başarı tablosu gibi sunuyor.|Ortak hayatı hatırlat~Gelir sevgi ölçüsü olmaktan çıktı.|Üstünlüğümü kanıtla~Evinizde rakip oldunuz.
Bilgi yarışması gecesi|{p}, yanlış cevabını bütün akşam hatırlatıyor.|Şakaya sınır koy~Eğlencenin ölçüsünü konuştunuz.|Onun açığını ara~Oyun küçük hesaplaşmaya dönüştü.
Tebrikte eksik ses|{p}, sen ödül alınca seviniyor ama kendisiyle kıyaslıyor.|İkimizin hedefini konuş~Başarını paylaşacak alan açıldı.|Onun geride kaldığını söyle~Gururu incindi, sevincin daraldı.
Çiftler turnuvası|{p}, takım arkadaşınken hatalarını sertçe eleştiriyor.|Takım dilini belirle~Birlikte oynamayı yeniden hatırladınız.|Aynı sertlikle karşılık ver~Rakipler değil siz tartıştınız.
#Uzlaşmacı
Son koltuk seçimi|{p}, ev eşyasında ikinizin istediğinden de vazgeçmeyi öneriyor.|İstekleri açıkla~Gerçek ortak seçenek buldunuz.|Hep benimki olsun de~Uzlaşma tek taraflı vazgeçiş oldu.
İki aile bir bayram|{p}, iki tarafı da kırmayan ziyaret planı arıyor.|Zamanı adil böl~Yükü birlikte taşıdınız.|Kararı tamamen ona bırak~Herkesi memnun etmek ona kaldı.
Sürekli tamam|{p}, her önerine tamam diyor ama mutsuz görünüyor.|Gerçek fikrini sor~Sessiz tercihler konuşulabildi.|Onayını yeterli say~Görünmeyen kırgınlığı büyüdü.
Kavganın molası|{p}, tartışmaya sakinleşme arası öneriyor.|Dönüş saati belirle~Ara kaçışa dönüşmedi.|Konuyu bir daha açma~Çözülmeyen mesele içeride kaldı.
Ortak ekran|{p}, izlenecek şey için sırayla seçim yapmayı öneriyor.|Sıraya uy~Küçük adalet yakınlığı korudu.|Kendi sıramı uzat~Basit anlaşmaya güven azaldı.
Arabulucu yorgunluğu|{p}, seninle arkadaşının arasını düzeltmekten yorulmuş.|Kendi sorumluluğumu al~İlişkinize taşıdığın yük azaldı.|Bir kez daha araya gir de~Huzur isteğini duymadın.
#Kıskanç
Bildirim sorgusu|{p}, telefonuna gelen her bildirimi soruyor.|Mahremiyet sınırını konuş~Güvenle denetimi ayırmaya çalıştınız.|Telefonumu teslim et~Kaygı kısa sustu, denetim büyüdü.
İş yemeği gölgesi|{p}, iş arkadaşlarınla yemeğe gitmene geriliyor.|Planı açıkça paylaş~Bilgi verdin, izin istemedin.|Bütün görüşmeleri iptal et~Kendi çevren giderek daraldı.
Eski fotoğraf|{p}, yıllar önceki grup fotoğrafında eski sevgilini görüyor.|Bağlamı anlat~Geçmişin bugünkü ilişkiyi silmediğini konuştunuz.|Onu da kıskandır~Güvensizlik karşılıklı oyuna döndü.
Konum talebi|{p}, sürekli konum paylaşmayı sevgi göstergesi sayıyor.|Gönüllü sınırlar belirle~Gözetimi sevgi şartı yapmadınız.|Mecbur hissedip aç~Rahatlık, alanının daralmasıyla geldi.
Dostluk sınavı|{p}, yakın arkadaşınla arana mesafe koymanı istiyor.|Dostluğu ve sınırları savun~Zor ama gerekli konuşma yaptınız.|Arkadaşımı tamamen sil~Bir bağını kaybedip gerildin.
Hayran yorumu|{p}, paylaşımına gelen sıradan iltifatı mesele yapıyor.|Duygusunu dinleyip sınır koy~Kaygıyı duyup suçlamayı reddettin.|Her yorumu sil~Sorun çözülmeden sadece görünmez oldu.
#Bağımsız
Ayrı hafta sonu|{p}, bir hafta sonunu kendi arkadaşlarıyla geçirmek istiyor.|Kendi planımı yap~İki hayatın da alanı korundu.|Beni seçmek zorundasın de~Yakınlık seçim baskısına dönüştü.
Kendi hesabı|{p}, ortak bütçenin yanında kişisel hesabını korumak istiyor.|Adil düzen kur~Birlikte ve ayrı alanları netleştirdiniz.|Bütün hesaplarını iste~Güven yerini denetime bıraktı.
Yalnız hobi|{p}, seni çekmeyen bir hobiye tek başına gidiyor.|Merakla destekle~Farklılık ilişkiye nefes oldu.|Bırakmasını iste~Kendi alanını savunmak zorunda kaldı.
Kararına danışmak|{p}, kariyer kararını kendi vermek ama seni dinlemek istiyor.|Görüşümü dayatmadan söyle~Destekle özerkliği ayırdın.|Benim dediğim olmalı de~Danışmak güç savaşına döndü.
Kurtarıcı istemiyor|{p}, zor işini önce kendisi denemek istiyor.|Yardım teklifini açık tut~Yetkinliğine güvendiğini hissetti.|İzinsiz işi devral~İyilik saydığın şey onu küçülttü.
Birlikte yaşama temposu|{p}, aynı evde bile ayrı zaman istiyor.|Ortak ritim belirle~Yakınlıkla yalnızlık dengelendi.|Sevgi azaldı diye suçla~İhtiyaçlarını söylemek zorlaştı.
#Düşünceli
Sevdiğin küçük şey|{p}, unuttuğunu sandığın sevdiğin atıştırmalığı getirmiş.|Özenini fark et~Küçük jestiniz büyüdü.|Daha fazlasını bekle~İlgi bir standarda dönüştü.
Yoğun gün hazırlığı|{p}, zor günün için yemeği önceden ayarlamış.|Bir işini ben üstleneyim~Dikkati karşılıklı taşıdınız.|Bunu zaten yapmalı de~Görünmeyen emek daha da görünmez oldu.
Ailede sessiz koltuk|{p}, kalabalıkta yorulduğunu fark edip mola öneriyor.|Birlikte hava al~Duyulduğunu hissettin.|Herkesin önünde inkâr et~İyi niyetli gözlemi boşa düştü.
Kendi ihtiyacını unutmak|{p}, senin sevdiğin şeyleri seçerken kendisini unutuyor.|Onun istediğini sor~İlişkide iki kişi kaldınız.|Alışkanlık olsun de~Karşılıksız özen onu yordu.
Önemsiz sandığın tarih|{p}, senin için zor bir günün tarihini hatırlıyor.|Duygumu paylaş~Zor anı yalnız taşımadın.|Bunu hatırlatma diye çıkış~Yakınlık kurma çabası yarım kaldı.
Düşünülmüş sınır|{p}, ortak planın seni zorlayacağını fark edip alternatif sunuyor.|Alternatifi birlikte seç~Özen karar hakkını da korudu.|Benim yerime hep seç de~İhtiyaçlarını tahmin etmek ona kaldı.
#Dobra
Yemeğin yorumu|{p}, yaptığın yemeğe fazla tuzlu diyor; diplomasi mutfakta kalmış.|Üslubunu söyle~Dürüstlükle incitmemeyi konuştunuz.|Onun kusurlarını sırala~Tuz tartışması geçmişe taştı.
Arkadaşın fikri|{p}, arkadaşının kötü fikrini yüzüne söylüyor.|Sonra sınır konuş~Doğrudanlık için ortak ölçü aradınız.|Kalabalıkta üstüne git~İkiniz de savunmaya çekildiniz.
Açık beklenti|{p}, ilişkide ne istediğini dolandırmadan söylüyor.|Kendi beklentimi anlat~Tahmin yerine konuşma geldi.|Hemen evet de~Tutamayacağın söz baskı yarattı.
Yeni saç yorumu|{p}, yeni saçını beğenmediğini saklamıyor.|Zevk farkını kabul et~Onay almadan da seçebildiğini gördün.|Bunu intikama çevir~Küçük yorum incitme yarışına döndü.
Aileye net cevap|{p}, akrabanın uygunsuz sorusunu doğrudan reddediyor.|Sınırını destekle~Özel hayatınız için birlikte durdunuz.|Özür dilemeye zorla~Sınır koyduğu için yalnız kaldı.
Kestirme tartışma|{p}, sorunu tek cümleyle söylüyor ama sen ayrıntı istiyorsun.|Ayrıntıyı sakin iste~Kısa sözün arkasını anladın.|Aynı kısalıkla kır~Konuşma kapıları daraldı.
#Hayalperest
Deniz kenarı taslağı|{p}, sahilde küçük bir hayat hayal ediyor; bütçe henüz yok.|Küçük adım planla~Hayal uygulanabilir bir parçaya dönüştü.|Bütün birikimi bağla~Ayrıntısız söz bütçeyi gerdi.
Bitmeyen fikir defteri|{p}, her hafta başka ortak proje çiziyor.|Birini seçip dene~Hevesiniz bir işe odaklandı.|Hepsine söz ver~Yarım işler sizi yordu.
Kusursuz gelecek resmi|{p}, gelecekten konuşurken bugünkü sorunları atlıyor.|Bugüne yer aç~Hayalle ihtiyaç yan yana geldi.|Sadece hayale katıl~Güzel resmin altında sorun kaldı.
Yıldız sayma gecesi|{p}, rutin gecede uzak hayaller kurmak istiyor.|Birlikte hayal et~Gündelik telaştan uzaklaştınız.|Bunlar boş iş de~Paylaşacağı alan daraldı.
İmkânsız hediye fikri|{p}, bütçeyi aşan bir sürprizin planını yapmış.|Sade karşılığını bul~Duyguyu masraftan ayırdınız.|Aynısını beklediğimi söyle~Hayal baskılı taahhüde dönüştü.
Vazgeçilen tutku|{p}, eski hayalini tekrar denemek istiyor.|Deneme sınırı belirle~Hevesi güvenli alan buldu.|Bu yaştan sonra de~Kendisine güvensiz hissetti.
#Gerçekçi
Rakamı olan hayal|{p}, ortak hayalinizin gerçek giderlerini çıkarıyor.|Tabloya birlikte bak~Planınız yere bastı.|Hevesimi kırıyorsun de~Özen kötümserlik sayıldı.
Acil durum payı|{p}, eğlence bütçesinden küçük güvence ayırmak istiyor.|Dengeli pay ayır~Bugünle yarını birlikte düşündünüz.|Gelecek kendini halletsin de~Belirsizlik aranızda kaldı.
Kötü teklifin cilası|{p}, fazla iyi görünen fırsattaki açığı fark ediyor.|Koşulları incele~Acele kararı durdurdunuz.|Şansımı bozma de~Uyarısı karşılıksız kaldı.
Taşınma mesafesi|{p}, güzel evin ulaşım yükünü hesaplıyor.|Bir gün yolu dene~Kararınız deneyime dayandı.|Sadece manzarayı seç~Günlük yorgunluğu küçümsediniz.
Yetişmeyen takvim|{p}, aynı güne üç plan sığmayacağını söylüyor.|Birini ertele~Birlikte daha rahat ilerlediniz.|Hepsine yetişmeye çalış~Gününüz koşuşturmayla bitti.
Küçük ilerleme|{p}, büyük vaat yerine tutarlı küçük adım öneriyor.|Somut hedef seç~Beklentiniz daha taşınabilir oldu.|Büyük söz iste~Yapılabilirlik gösteriye yenildi.
#Enerjik
Sabahın etkinlikleri|{p}, boş sabaha yürüyüş, alışveriş ve gezi sığdırmış.|Tempoyu birlikte seç~Enerji ikinizi de taşıdı.|Yorgunken hepsine uy~Günün sonunda tükendin.
Evde duramamak|{p}, dinlenme gününde yine dışarı çıkmak istiyor.|Ayrı zamanı normalleştir~İkiniz de ihtiyacını karşıladı.|Beni sürükleme diye bağır~Tempo farkı kavgaya döndü.
Gece gelen fikir|{p}, yatarken evi düzenlemeye başlamış.|Sabaha not al~Hevesi uykunuzu yutmadı.|Ben de sabahla de~Birlikte uykusuz kaldınız.
Beklerken hareket|{p}, kuyrukta beklerken yerinde duramıyor.|Küçük görev paylaş~Huzursuz enerji işe yaradı.|Çocuk gibi davranma de~Eleştiri onu incitti.
Ortak proje temposu|{p}, başladığınız işi tek günde bitirmek istiyor.|Mola planı koy~Hızınız sürdürülebilir kaldı.|Sonuna kadar zorla~Hevesiniz yorgunlukla karıştı.
Sakin arkadaş grubu|{p}, yavaş geçen buluşmaya peş peşe oyun öneriyor.|Grubun isteğini sor~Enerjisi herkese alan bıraktı.|Herkesi uymaya zorla~Buluşma gerildi.
#Disiplinli
Randevu ve rutin|{p}, günlük çalışmasını bitirmeden dışarı çıkmak istemiyor.|Saatleri birlikte ayarla~Sözünüzle rutini uzlaştırdınız.|Beni seç de~Düzen sadakat sınavına dönüştü.
Bir günlük ara|{p}, hastayken bile rutinini aksatmak istemiyor.|Dinlenmeyi hatırlat~Bakım da düzenin parçası oldu.|Devam etmesini alkışla~Kendini fazla zorladı.
Ortak hedef çizelgesi|{p}, birlikte koyduğunuz hedefi her hafta kontrol ediyor.|Gerçekçi güncelle~İlerleme ceza gibi gelmedi.|Kayıtları sakla~Hedef güven tartışmasına dönüştü.
Erteleme aynası|{p}, bıraktığın işi düzenli tamamlıyor; sen huzursuzsun.|Yardım yöntemini sor~Kıyas yerine destek aldın.|Onu sıkıcı bulduğunu söyle~Çabası değersizleşti.
Tatilin rutini|{p}, tatilde de alışkanlıklarını sürdürmek istiyor.|Esnek zaman belirle~İkiniz de tatil yaşayabildi.|Bütün alışkanlıklarını yasakla~Dinlenmek yeni baskı yarattı.
Tutulan küçük söz|{p}, verdiği ufak sözü aylar sonra bile yerine getiriyor.|Aynı özeni göster~Güven küçük davranışla güçlendi.|Bunu da mı hatırladın de~Ciddiyeti alaya alındı.
#Duygusal
Şarkının açtığı kapı|{p}, bir şarkıda eski bir anıya dalıyor.|Yanında kal~Duygusu acele ettirilmedi.|Abartıyorsun de~Kendini yalnız hissetti.
Küçük vedanın ağırlığı|{p}, kısa ayrılıkta beklediğinden fazla üzülüyor.|İletişim planı yap~Özlemi birlikte taşıdınız.|Bu kadar bağlanma de~İhtiyacını söylemek zorlaştı.
İyi haber gözyaşı|{p}, sevindirici habere ağlayarak tepki veriyor.|Sevincini paylaş~İyi anınız yakınlık oldu.|Bunu kayda alıp paylaş~Özel duyguyu izinsiz açtın.
Tartışma sonrası yankı|{p}, çözüldüğünü sandığın tartışmadan hâlâ etkileniyor.|Neyin kaldığını sor~Eksik parçayı konuşabildiniz.|Bitti dedim de~Sorunun üstü kapandı.
Hediyenin anlamı|{p}, ucuz ama anlamlı bir eşyayı saklıyor.|Hikâyesini dinle~Değerini fiyatından ayırdın.|Eskidi diye at~Anısına karar vermiş oldun.
Duygu yoğun günü|{p}, aynı gün hem sevinç hem üzüntü yaşıyor.|Ne gerektiğini sor~Destek tahmine kalmadı.|Mantıklı ol diye bastır~Anlaşılmadığını hissetti.
#Keyfine düşkün
Konfor farkı|{p}, yolculukta daha rahat ama pahalı seçenek istiyor.|Bütçeye göre uzlaş~Konforla gideri dengelediniz.|Her seferinde yükselt~Alışkanlık bütçenizi zorladı.
Ev işi ertelensin|{p}, ortak işi dinlenmek için yarına bırakmak istiyor.|Küçük görev böl~Dinlenmeye ikinize de zaman kaldı.|Hepsini ben yaparım de~Keyif onun, yük senin oldu.
Tatlı siparişi|{p}, evde yemek varken pahalı sipariş öneriyor.|Ara sıra kuralı koy~Keyfinize ölçü buldunuz.|Her gün olsun de~Ufak lüks düzenli gidere döndü.
Yağmurlu randevu|{p}, hava bozunca planı tamamen bırakmak istiyor.|Evde alternatif kur~Gününüz yine birlikte geçti.|Üşeniyorsun diye suçla~Konfor tercihi kırgınlığa dönüştü.
Uzun uyku pazarlığı|{p}, ortak sorumluluğa rağmen uyumak istiyor.|Sırayla dinlenmeyi öner~Yük ve dinlenme bölüşüldü.|İşleri sessizce üstlen~Biriken sitemini söylemedin.
Lüksün yeni tabanı|{p}, eskiden özel olan harcamayı artık ihtiyaç sayıyor.|Beklentiyi konuş~Yaşam standardınızı birlikte tarttınız.|Bütçeyi yok say~Rahatlık gelecekte stres oldu.
#Hırslı
Terfinin boş sandalyesi|{p}, terfi hazırlığı için buluşmayı yine iptal ediyor.|Ortak zaman belirle~Hedefler ilişkiyi tamamen yutmadı.|Her planı sil~Yakınlığınız takvim dışında kaldı.
Başarı sonrası yeni hedef|{p}, başarısını kutlamadan sonraki hedefi açıyor.|Kutlamaya zaman iste~İlerlemenin tadını da çıkardınız.|Hemen yarışa katıl~Dinlenmeden yeni baskı başladı.
Taşınmalı fırsat|{p}, başka yerdeki fırsatın ikinizi etkileyeceğini söylüyor.|İki tarafı da tart~Karar tek kişinin başarısına indirgenmedi.|Benim hayatım önemsiz de~Fedakârlığın görünmez kaldı.
Gündemde hep iş|{p}, her sohbeti iş hedeflerine döndürüyor.|İşsiz sohbet zamanı koy~İlişkiniz için alan açıldı.|İlgisizce sustur~Heyecanı reddedilmiş hissetti.
Rakibin gölgesi|{p}, bir arkadaşının başarısından sonra kendini geride görüyor.|Kendi ilerlemesini hatırlat~Kıyas biraz yumuşadı.|Daha çok çalış de~Baskı evde de sürdü.
Ortak projede sahiplik|{p}, birlikte yaptığınız işin başarısını tek başına anlatıyor.|Katkımı açıkça söyle~Emek görünür oldu.|Sonra hesabını tut~Sessiz öfkeniz büyüdü.
#Sakin
Trafikte iki hava|{p}, trafikte sakinken sen çok geriliyorsun.|Molayı kabul et~Geriliminiz azaldı.|Umursamazlıkla suçla~Sakinlik savunmaya dönüştü.
Sessiz kötü haber|{p}, kötü habere sakin tepki veriyor.|Ne hissettiğini sor~Sessizliğin altında duyguyu gördün.|Hiç üzülmüyorsun de~Tepki biçimini yargıladın.
Kaybolan plan|{p}, iptal olan plana alternatif aramak için acele etmiyor.|Birlikte seçenek seç~Huzurlu yeni plan buldunuz.|Hemen karar vermesini zorla~Gereksiz gerilim yarattınız.
Yavaş tartışma|{p}, tartışmada cevap vermeden düşünüyor.|Düşünmesine zaman ver~Daha ölçülü konuşabildiniz.|Sessizliğini kabul say~Konuşma yarım kaldı.
Telaşlı aile|{p}, ailenin telaşında en sakin kişi olarak tüm işi üstleniyor.|İşi paylaş~Sakinliği sınırsız emek sayılmadı.|Sen halledersin de~Yük sessizce ona kaldı.
Hız farkı kararı|{p}, ortak karar için bir gece uyumak istiyor.|Yarın konuşmayı planla~Acele baskısı azaldı.|Şimdi cevap ver de~Düşünme hakkı tartışmaya dönüştü.
#Dramatik
Üç perdelik gecikme|{p}, yirmi dakikalık gecikmeyi terk edilme gibi anlatıyor.|Somut durumu konuş~Duyguyu duyup olayı ayırdın.|Daha büyük sahne yap~Gecikme bütün akşamı yuttu.
Paylaşımın alt metni|{p}, belirsiz bir sosyal paylaşımı ilişkinize gönderme sayıyor.|Doğrudan sor~Tahmin yerine açıklama geldi.|İmalı paylaşım yap~Seyircili bir kavganız oldu.
Kayıp yüzük alarmı|{p}, kayıp eşyayı ilişkinizin uğursuzluğu sayıyor.|Birlikte ara~Kaygı somut işe dönüştü.|Senaryo yazmasını izle~Bulunmayan eşya büyüyen krize dönüştü.
Barışmanın gösterisi|{p}, küçük tartışma sonrası büyük bir jest bekliyor.|Özrü davranışla göster~Gösteriden çok onarım konuştunuz.|Hemen büyük vaat ver~Beklenti daha da yükseldi.
Sessiz akşamın yorumu|{p}, sakin akşamı artık sıkıldığının işareti sayıyor.|Sevgimi açıkça anlat~Yorumla gerçek ayrıştı.|Sıkıldım diye takıl~Şaka kaygısını büyüttü.
Davetin kısa listesi|{p}, bir davete çağrılmamayı kişisel felaket sayıyor.|Kırgınlığını dinle~Duygusu küçümsenmeden duruldu.|Davet sahibine kavga aç~Konu çevrenize yayıldı.
#Esprili
Kötü espri iyi an|{p}, gerildiğiniz anda kötü bir kelime oyunu yapıyor.|Gülüp konuya dön~Mizah konuşmayı kolaylaştırdı.|Sorunu unuttum say~Asıl mesele çözülmedi.
İç şakanın dışarı çıkışı|{p}, özel şakanızı arkadaşlarının önünde anlatıyor.|Özel sınırı söyle~Mizahınıza mahremiyet eklendi.|Onun sırrıyla karşılık ver~Kahkaha güven kaybına dönüştü.
Şaka mı eleştiri mi|{p}, sana takılıyor ama bu kez canın acıyor.|Nedenini açıkla~Şakanın sınırını konuştunuz.|Hiç belli etme~Gülümsemenin altında kırgınlık kaldı.
Kasvetli aile yemeği|{p}, sofrayı güldürmek için kendini hedef yapıyor.|Desteğini belli et~Herkesi eğlendirmek tek görevi olmadı.|Daha da üstüne git~Şakalar yorucu hissettirdi.
Ciddi konuşmanın saati|{p}, önemli konuyu da espriyle geçiştiriyor.|Ciddiyet için alan iste~Mizahın arkasını duyabildin.|Aynı şekilde kaç~Konu bir sonraki haftaya taşındı.
Başarısız sürpriz|{p}, beceremediği sürprize kendisi gülüyor.|Birlikte gül~Aksilik ortak anıya dönüştü.|Yeteneksizliğini vurgula~Öz şaka utanca çevrildi.
#Alaycı
Kurumsal aşk raporu|{p}, ilişkinizin yıl dönümüne performans raporu şakası yapıyor.|Mizaha duygumu ekle~Gülüp gerçek hislerinizi de söylediniz.|Her sözü şaka say~Ciddiye alınma ihtiyacı açıkta kaldı.
Cenazedeki ince çizgi|{p}, yas ortamında kara mizahlı bir lafı sana fısıldıyor.|Ortam sınırını hatırlat~Mizah başkasının acısına taşmadı.|Herkese tekrar et~Ortamda kırgınlık oluştu.
Mutluluk reklamı|{p}, sosyal medyadaki kusursuz çiftlere alaycı yorum yapıyor.|Kendi beklentimizi konuş~Eleştiri kendinize de ışık tuttu.|Başka çifti hedef al~Gülüşünüz gereksiz gerilime dönüştü.
Sürprizin taşlaması|{p}, romantik jestine reklam sloganıyla karşılık veriyor.|İncindiğimi söyle~Mizahın altında ihtiyacın duyuldu.|Ben de onu küçümse~Espri karşılıklı savunma oldu.
Krizde ölüm şakası|{p}, sıradan aksiliğe vasiyet şakası yapıyor.|Gülüp çözümü ara~Mizahınız işe engel olmadı.|Çözümü tamamen bırak~Aksilik espriden uzun sürdü.
Kalkanın arkası|{p}, her iltifatı alaya vuruyor.|Cevap beklemeden samimi ol~Yakınlık için küçük alan açıldı.|Bütün iltifatları kes~Mesafeniz sessizce büyüdü.
#Fırsatçı
Kullanışlı davet|{p}, seni sevmediğin ama işe yarayan bir davete götürmek istiyor.|Amacı açıkça konuş~İlişkinin araç olmasını sorguladın.|Sadece bağlantıya odaklan~Birlikte geçirilen an hesap işine döndü.
Tanıdığın tanıdığı|{p}, çevrendeki birini tanıştırmanı yalnız işi düşününce istiyor.|İzni önce sor~İnsanların sınırlarını korudun.|Hemen numarasını ver~Başkasının mahremiyetini açtın.
Bedava iyilik|{p}, arkadaşının emeğini yakınlık bahanesiyle ücretsiz istiyor.|Emeğe bedel öner~Fırsatla hakkı ayırdınız.|Arkadaşlığı öne sür~Çevrenizde rahatsızlık oluştu.
Krizden reklam|{p}, ortak aksiliğinizi paylaşım fırsatına çevirmek istiyor.|Önce rızamı koy~Yaşadığınız şey gösteriye dönüşmedi.|Her şeyi yayınla~İlgi geldi, mahremiyet gitti.
Avantajlı barışma|{p}, istediği iş hallolacağı gün tartışmayı unuttuğunu söylüyor.|Konuları ayrı tut~Barışma pazarlığa dönüşmedi.|Önce işini bitir~Sorun çözülmeden ilişki devam etti.
İsminle açılan kapı|{p}, senin adını haber vermeden bir ricada kullanmış.|Net sınır koy~Temsil edilme hakkını geri aldın.|İşe yaradıysa sorun yok de~Aynı yöntem için kapı açtın.
#Soğukkanlı
Küçük acil durum|{p}, evdeki aksilikte duygudan önce çözümü düşünüyor.|Görevleri paylaş~Panik yerine iş birliği kurdunuz.|Duygusuzlukla suçla~Çözüm arasına kırgınlık girdi.
Haberden sonraki sessizlik|{p}, üzücü haberi sakin karşılayıp seni kontrol ediyor.|Kendi hâlini de sor~Güçlü görünmek zorunda kalmadı.|Hiç etkilenmedin de~Duygusunu senin gibi göstermesi istendi.
Son dakika iptali|{p}, aksayan planı hızla yeniden kuruyor.|Katkı sun~Yeni düzeni birlikte taşıdınız.|Her ayrıntıyı ona bırak~Sakin olan yine bütün yükü aldı.
Pazarlık masası|{p}, baskılı konuşmada sesini yükseltmiyor.|Sınırını destekle~Sakinlik kararlılıkla birleşti.|Araya girip bağır~Kurduğu denge bozuldu.
Gecikmiş tepki|{p}, kriz bittikten sonra yorulduğunu söylüyor.|Dinlenmesine alan aç~Sonradan gelen yükü gördün.|Geçti artık de~Desteği yalnız kriz anıyla sınırladın.
Kararsız kalan sen|{p}, zor kararda seçenekleri sakin sıralıyor.|Değerlerimi de anlat~Rakamla duygu aynı masaya geldi.|Kararı tamamen devret~Sonuç sana ait hissettirmedi.
#Kaygılı
Dönüş mesajı|{p}, eve vardığını haber vermeyince kötü ihtimallere kapılıyor.|Makul iletişim belirle~Kaygıya sınırları olan destek verdin.|Her dakika söz ver~Sürdüremeyeceğin beklenti yarattın.
Ardışık kontroller|{p}, kapıyı kilitlediğinizi tekrar tekrar soruyor.|Bir kez beraber kontrol et~Kontrolü günlük tartışma yapmadınız.|Onu korkutacak şaka yap~Kaygısını büyüttün.
Buluşma öncesi felaketler|{p}, ailene tanışmadan önce olabilecek her şeyi düşünüyor.|Küçük hazırlık yap~Belirsizlik biraz azaldı.|Hiç düşünme de~Söylenmek kaygıyı azaltmadı.
Gider haberi|{p}, küçük masrafı büyük ekonomik çöküş gibi görüyor.|Gerçek bütçeye bak~Korkuyu somut rakamla tarttınız.|Hesabı sakla~Belirsizlik şüpheyi büyüttü.
Plan değişince|{p}, mekânın değişmesine beklenenden çok geriliyor.|Değişikliği açıkla~Yeni plana alışacak yer buldu.|Son anda habersiz götür~Kontrol kaybı onu zorladı.
Destek sınırı|{p}, aynı konuda uzun süre güvence istiyor.|Destek ve mola belirle~İkinizin de yükünü konuştunuz.|Bir daha sorma de~İhtiyacı sustu, kaygısı kalmıştı.
#Kontrolcü
Günlük rota|{p}, nereye gideceğini onayından geçirmeni istiyor.|İzin değil bilgi sınırı koy~Kendi karar hakkını savundun.|Her planı onaylat~Gündelik alanın daraldı.
Dolabın yönetimi|{p}, ne giymen gerektiğini sürekli belirliyor.|Tercihimi kendim yap~Öneriyle emir arasını çizdin.|Sessizce uymayı seç~Rahatsızlığın görünmeden birikti.
Arkadaş listesi|{p}, kimlerle görüşebileceğine karar vermeye çalışıyor.|Sosyal sınırımı savun~Kendi çevreni korumayı seçtin.|Listeyi kabul et~İlişki dışındaki desteğin azaldı.
Hesapların şifresi|{p}, ortaklık gerekçesiyle bütün şifrelerini istiyor.|Mahremiyetimi koru~Güvenin gözetim olmadığını söyledin.|Şifreleri mecburen ver~Denetim için yeni kapı açıldı.
Senin adına iptal|{p}, planını haber vermeden iptal etmiş.|Kararı geri al~Adına karar verilmesine sınır koydun.|Konu açmadan geç~Aynı davranış normalleşti.
Yardım kılığında denetim|{p}, seni rahatlatmak için bütün kararları üstlenmek istiyor.|Yetkileri ortak belirle~Yardım karar hakkını yutmadı.|Hepsini ona bırak~Rahatlıkla birlikte özerkliğin azaldı.
#Dürtüsel
Sepetteki sürpriz|{p}, ortak bütçeyi düşünmeden pahalı alışveriş yapmış.|İade ve bütçe konuş~Heyecanın sonrasını birlikte düşündünüz.|Bir tane de ben alayım de~Masraf yarışına girdiniz.
Ani davet|{p}, sana sormadan akşama misafir çağırmış.|Sorumluluğu birlikte belirle~Plansızlık tek kişinin yükü olmadı.|Bütün hazırlığı üstlen~Anlık karar sana uzun iş oldu.
Gönderilen öfkeli mesaj|{p}, tartışma anında ailene sert mesaj yollamış.|Onarımı kendisinden iste~Sorumluluğu üstlenmesi için alan açtın.|Ben de mesaj at~Konu daha fazla kişiye yayıldı.
Bir gecelik heves|{p}, yeni bir hobinin tüm ekipmanını almak istiyor.|Önce kiralamayı öner~Hevesi daha ölçülü denediniz.|Hemen hepsini sipariş et~Evde pahalı bir köşe oluştu.
Son dakika yolculuk|{p}, ertesi günün sorumluluklarına rağmen yola çıkmak istiyor.|Uygun gün seç~İstek planın içinde kaldı.|Düşünmeden katıl~Dönüşte işler üstünüze yığıldı.
Ağzından çıkan söz|{p}, düşünmeden ortak geleceğe büyük söz vermiş.|Neyi kastettiğini sor~Beklenti gerçekçi hâle geldi.|Hemen herkese duyur~Söz geri adımı zor taahhüt oldu.
#Alıngan
Noktalı mesaj|{p}, kısa mesajındaki noktayı soğukluk saymış.|Ne demek istediğimi açıkla~Yorumun yerine konuşma geldi.|Sadece üç nokta gönder~Belirsizlik kırgınlığı artırdı.
Şakada yanlış yer|{p}, herkesin güldüğü şakayı kendine alınmış.|Özelce duygusunu sor~Kalabalık dışında rahat konuştu.|Herkes gülüyor de~Duygusunu çoğunlukla tarttın.
Unutulan selam|{p}, arkadaşının selam vermemesini kasıtlı buluyor.|Bağlamı araştır~Kesin yargı biraz yumuşadı.|Arkadaşımı suçla~Küçük olay cepheleşmeye döndü.
Eleştirinin yankısı|{p}, küçük bir isteğini bütün kişiliğine eleştiri sayıyor.|Davranışı somutlaştır~Kişilikle ihtiyacı ayırdınız.|Hep böylesin de~Genelleme yarayı büyüttü.
Davet sırası|{p}, ilk aramadığın kişi olduğu için kırılmış.|Önemini açıkça söyle~Sıralama sevgi ölçüsü olmaktan çıktı.|Sıra numarası takıl~Şaka yalnızlık hissettirdi.
Suskun öğleden sonra|{p}, alınmış ama sebebini söylemiyor.|Alan tanıyıp konuşma öner~Duygusu söze dökülebildi.|Aynı şekilde küs~İkiniz de tahminle yaşadınız.
#Gösterişçi
Manzaradan önce kamera|{p}, birlikte yemeği fotoğraf bitmeden başlatmıyor.|Telefon için süre koy~Anın kendisine de döndünüz.|Sadece çekime odaklan~Güzel görünen akşam uzak geçti.
Markanın bedeli|{p}, bütçeyi aşan ürünü çevresi görsün diye istiyor.|İhtiyacı ve bütçeyi konuş~Görünümün bedeli görünür oldu.|Daha pahalısını seç~İmaj bütçenizi zorladı.
Kusursuz çift ilanı|{p}, tartıştığınız gün bile mutluluk paylaşımı istiyor.|Önce gerçek sorunu çöz~Görüntü onarımın önüne geçmedi.|Paylaşımla örtbas et~Alkış geldi, sorun kaldı.
Hediyenin etiketi|{p}, hediyeyi paylaşmadan önce fiyatını soruyor.|Duygumu açıkça söyle~Değerin yalnız fiyat olmadığını konuştunuz.|Fiyatı abart~Yalanınız yeni beklenti yarattı.
Kalabalığa büyük söz|{p}, herkesin önünde karşılayamayacağı lüks plan anlatıyor.|Özelce gerçekçi planla~İtibar uğruna bütçe sözü vermediniz.|Herkesin önünde artır~Gösteri pahalı beklentiye dönüştü.
Sade buluşmaya itiraz|{p}, mütevazı randevuyu paylaşmaya değer bulmuyor.|Birlikteliğin anlamını sor~Beklentileriniz görünür oldu.|Fotojenik yere koş~Görünüm yine karar verdi.
#Kuşkucu
Sürprizin sorgusu|{p}, hazırladığın sürprizde ne sakladığını soruyor.|Sınırlarıyla güven ver~Belirsizliği baskısız azalttın.|Daha da gizem yap~Şüpheyi heyecan sandın.
Mesajın kanıtı|{p}, anlattığın sıradan olayı bile kanıtlamak istiyor.|Güven beklentisini konuş~Sürekli savunmayı sorguladın.|Her ayrıntıyı belgele~İlişkiniz dosya takibine benzedi.
Arkadaşın niyeti|{p}, dostunun iyiliğinde gizli çıkar arıyor.|Somut davranışa bak~Tahminle gerçeği ayırdınız.|Herkesten uzaklaş~Şüphe çevrenizi daralttı.
Eksik bilgi|{p}, unuttuğun ayrıntıyı kasıtlı saklama saymış.|Hatamı açıkça düzelt~Belirsizlik daha az büyüdü.|Yeni bahane uydur~Şüpheye gerçek neden ekledin.
Ortak sözleşme|{p}, küçük ortak kararın bile yazılmasını istiyor.|Karşılıklı düzen kur~Güvence iki tarafa da çalıştı.|Yalnız beni bağlasın de~Adaletiniz zedelendi.
Yanlış alarm sonrası|{p}, kuşkusunun yanlış çıktığını fark ediyor.|Özrü ve değişimi konuş~Konu onarım için fırsat oldu.|Hep yüzüne vur~Yanılgı kalıcı silaha dönüştü.
#Hesapçı
İyilik dökümü|{p}, yaptığı her iyiliği tartışmada sıralıyor.|Paylaşımı ayrı konuş~Emek borç senedinden ayrıldı.|Ben de liste çıkar~İlişkiniz hesap kapatmaya döndü.
Hediyenin geri beklentisi|{p}, verdiği hediyeden sonra eşdeğerini bekliyor.|Beklentiyi netleştir~Hediyeyle alışverişi ayırdınız.|Karşılık borcunu kabul et~Jestler yük gibi gelmeye başladı.
Kimin ailesine ne kadar|{p}, aile ziyaretlerinin saatlerini karşılaştırıyor.|Adil ama esnek planla~İhtiyaçları rakamlardan önce gördünüz.|Her dakikayı say~Ziyaretler puan tablosuna döndü.
Şartlı destek|{p}, sana yardımını sonraki isteğine bağlıyor.|Şartı açıkça tart~Yardımın sınırı görünür oldu.|Ne isterse söz ver~Gelecekteki yükünü bilmeden aldın.
Ortak emeğin fiyatı|{p}, yalnız parasal katkıyı sayıyor; ev işi görünmüyor.|Emeği görünür kıl~Paylaşımın ölçüsünü genişlettiniz.|Aynı hesapla karşılık ver~Kimin çok verdiği kavgası büyüdü.
Birikmiş alacak dili|{p}, geçen yılki fedakârlığı hâlâ alacak gibi anlatıyor.|Kırgınlığın özünü sor~Geçmişin ihtiyacını konuşabildiniz.|Hesabı hiç kapatma~Her karar eski borca bağlandı.
#Mesafeli
Yakınlığın hızı|{p}, duygularını açmak için daha fazla zamana ihtiyaç duyuyor.|Kendi hızını sor~Yakınlığa baskısız alan açtın.|Hemen her şeyi anlat de~Daha fazla içine çekildi.
Az mesaj çok yorum|{p}, gün boyu az yazıyor ama akşam buluşmak istiyor.|İletişim beklentisi kur~Mesaj sayısını sevgi saymadınız.|Peş peşe hesap sor~Yakınlık sorgu gibi geldi.
Kalabalıkta temas|{p}, toplum içinde fiziksel yakınlıktan hoşlanmıyor.|Sınırına saygı duy~Yakınlık biçiminizi konuştunuz.|Beni saklıyorsun de~Tercihi suçlamaya dönüştü.
İçeride kalan dert|{p}, zorlandığını saklayıp yalnız çözmeye çalışıyor.|Yardımı açık tut~Hazır olduğunda gelebileceğini bildi.|Zorla konuştur~İyi niyet baskıya dönüştü.
İltifatın sessiz cevabı|{p}, iltifatına kısa cevap veriyor.|Nasıl ilgi gösterdiğini sor~Farklı sevgi dilini fark ettin.|Bütün ilgiyi çek~Mesafeniz karşılıklı büyüdü.
Ortak alanın kapısı|{p}, özel eşyalarının ve zamanının ayrı kalmasını istiyor.|Karşılıklı alan kur~Yakınlık mahremiyeti silmedi.|Gizlice kontrol et~Güvenin sınırını ihlal ettin.
#İyimser
İptalde fırsat|{p}, bozulan planın yerine evde güzel akşam öneriyor.|Birlikte yeni plan kur~Aksilik günü tamamen yutmadı.|İyimserliğiyle alay et~Çabası boşuna hissettirdi.
Kayıptan sonra ışık|{p}, kötü gelişmede hemen iyi taraf arıyor; sen üzgünsün.|Önce dinlemesini iste~Umutla üzüntüye birlikte yer açtınız.|Duygumu bastır~Gülerken yükünü yalnız taşıdın.
Riskli pembe tablo|{p}, yeni planın kötü ihtimalini hiç hesaba katmıyor.|Yedek plan ekle~Umut temkinle birleşti.|Her şey iyi gider de~Hazırlıksızlığınız gerilim yarattı.
Zor gün teşviki|{p}, tekrar denemen için seni cesaretlendiriyor.|Küçük hedef seç~Desteği taşınabilir adıma dönüştürdün.|Kesin kazanırım de~Sonuç için gereksiz baskı kurdun.
Kötü haberin inkârı|{p}, çözülmesi gereken sorunu kendiliğinden geçer sayıyor.|Somut adım iste~İyimserlik harekete dönüştü.|Hiç ilgilenme~Erteleme zihninizde yer tuttu.
Kutlanacak küçük şey|{p}, sıradan bir ilerlemeyi kutlamak istiyor.|Küçükçe kutla~Emek fark edilmiş oldu.|Buna mı seviniyorsun de~Sevinci küçülttün.
#Gelenekçi
Aile usulü kutlama|{p}, önemli günü ailesinin alıştığı biçimde yaşamak istiyor.|Ortak bir usul seç~İki geçmişe de yer açtınız.|Sadece onun usulüne uy~Kendi isteğini söylemeden bıraktın.
Eski rol beklentisi|{p}, ev işini alışılmış rollere göre bölmek istiyor.|Adil görev paylaş~Alışkanlığı ortak ihtiyaçla tarttınız.|Konuyu kapatıp üstlen~Yükün konuşulmadan arttı.
Akrabaların onayı|{p}, ortak karar için aile onayını şart görüyor.|Kararın bize ait olduğunu söyle~Aileyle ilişkinizin sınırını çizdiniz.|Herkesi memnun etmeye çalış~İkinizin tercihi arada kayboldu.
Törende farklılık|{p}, alışılmadık kutlama fikrine tedirgin yaklaşıyor.|Anlamını birlikte konuş~Yenilikle geleneği birleştirdiniz.|Eski kafalı diye küçümse~İtirazı kimlik tartışmasına dönüştü.
Aile yadigârı|{p}, eski eşyayı yer kaplasa da korumak istiyor.|Anısını ve yerini seç~Eşyayla duyguyu birlikte düşündünüz.|İzinsiz elden çıkar~Hatıraya karar hakkını aldın.
Bayramın programı|{p}, tatili her zamanki aile ziyaretlerine ayırmak istiyor.|Kendi zamanımızı da ekle~Rutinle ihtiyacı dengelediniz.|Hiç konuşmadan kaç~Aile planı güven sorununa dönüştü.
#Kin tutan
Üç yıl önceki cümle|{p}, bugünkü tartışmada yıllar önce söylediğini açıyor.|Eski kırgınlığı ayrı konuş~Tek tartışmaya her şey yığılmadı.|Ben de arşiv aç~Geçmiş bugünü tamamen kapladı.
Özrün bitmeyen süresi|{p}, özür dilediğin hatayı her fırsatta hatırlatıyor.|Onarımın şartını sor~Ne gerektiğini somutlaştırdınız.|Sınırsız suçluluğu kabul et~İlişki tek taraflı borca döndü.
Unutulmayan davet|{p}, eskiden çağrılmadığı kişiyle görüşmeni istemiyor.|Kendi sınırımı anlat~Onun kırgınlığı senin yasağın olmadı.|Herkesle bağı kes~Geçmiş çevrenizi daralttı.
Küçük karşılık hesabı|{p}, eski aksiliğin acısını yeni planı bozarak çıkarıyor.|Davranışı açıkça konuş~Misillemeye sınır koydun.|Ben de planını boz~Kırgınlık karşılıklı döngü oldu.
Barıştık mı sorusu|{p}, konu kapandı diyor ama davranışları soğuk.|Hazır olup olmadığını sor~Söylenmeyeni konuşmaya açtın.|Zorla neşeli davran~Kırgınlık yerinde kaldı.
Affetmenin pazarlığı|{p}, unutmak için ilgisiz büyük fedakârlık istiyor.|Onarımı konuyla sınırlı tut~Özrü sınırsız yetkiye çevirmedin.|Her şartı kabul et~Kendini giderek sıkışmış hissettin.
#Gururlu
İlk mesaj açmazı|{p}, barışmak istiyor ama ilk mesajı atamıyor.|Sakin konuşma başlat~Gururunuzdan önce bağı seçtin.|İlk yazanı kaybetmiş say~Sessiz yarış uzadı.
Yardımın reddi|{p}, ihtiyacı olsa da senden yardım istemek istemiyor.|Seçenek olarak sun~Karar hakkını koruyarak destek oldun.|Yetersizliğini söyle~İyi niyetin incitici oldu.
Kalabalıkta düzeltme|{p}, herkesin önünde düzeltilmene sert tepki veriyor.|Üslubu özelce konuş~Onurla doğruluğu ayırdınız.|Daha çok üstüne git~Küçük hata itibar kavgasına döndü.
Özür yerine hediye|{p}, özür söylemek yerine bir şey almış.|Sözlü onarım da iste~Hediyenin örttüğü konuyu açtın.|Hediyeyle tamamen kapat~İhtiyacın söylenmeden kaldı.
Başarıda karşılık|{p}, kendisini küçümsediğini düşündüğü sözü unutamıyor.|Niyetle etkiyi konuş~İncinmenin yerini anladın.|Alınacak ne var de~Gururu daha çok gerildi.
Küçük geri adım|{p}, yanlışını anlamış ama kararından dönmekte zorlanıyor.|Yüz kaybetmeden yol öner~Değişime alan açtınız.|Yanıldığını ilan et~Haklılık yakınlıktan önemli oldu.
#Kötümser
İyi haberin dipnotu|{p}, güzel haberde bile hemen ters ihtimali söylüyor.|Kaygıyı ve sevinci ayır~İyi ana da yer açtınız.|Kutlamayı iptal et~Henüz olmayan sorun bugünü aldı.
Tatilin felaket listesi|{p}, gezi için yalnız aksilikleri sıralıyor.|Bir yedek planla yetin~Hazırlık hayatınızı yutmadı.|Her ihtimali planla~Tatile çıkmadan yoruldunuz.
Yeni işe gölge|{p}, fırsatın mutlaka kötü sonuçlanacağını düşünüyor.|Somut koşula bak~Tahminle bilgiyi ayırdınız.|Hemen vazgeç~Korku kararın tamamı oldu.
Güzel gün şüphesi|{p}, her şey iyi giderken yakında bozulur diyor.|Bugünü birlikte yaşa~Belirsizlik içinde iyi an buldunuz.|Kötüyü beklemeye katıl~Huzurunuz beklentiye teslim oldu.
Yarım kalan heves|{p}, başarısızlık ihtimali yüzünden ortak hobiyi bırakmak istiyor.|Küçük deneme öner~Sonuç baskısı azaldı.|Başaramayız de~Denemeden vazgeçtiniz.
Dert paylaşımı mı karartma mı|{p}, anlattığın derdi daha kötü örneklerle yanıtlıyor.|Nasıl destek istediğimi söyle~Sohbetin ihtiyacını netleştirdin.|Daha kötüsünü anlat~İkiniz de daha ağır hissettiniz.
#Sorumlu
Görünmeyen takip|{p}, ortak işlerin bütün tarihlerini tek başına takip ediyor.|Takibi paylaş~Görünmeyen yük bölündü.|Nasıl olsa unutmaz de~Sorumluluğu onun kişiliğine yıktın.
Tutulan randevu|{p}, daha eğlenceli teklif yerine sana verdiği sözü koruyor.|Özenini fark et~Güveniniz küçük davranışla güçlendi.|Bunu mecburiyet say~Seçimini görmezden geldin.
Yükün taşma noktası|{p}, hep güvenilir olmaktan yorulduğunu söylüyor.|Bir görevi devral~Sözün somut desteğe dönüştü.|Sen daha iyi yapıyorsun de~Övgüyle yükü geri verdin.
Ortak hata sahipliği|{p}, beraber yaptığınız hatada kendi payını kabul ediyor.|Kendi payımı söyle~Onarımı birlikte üstlendiniz.|Bütün suçu ona bırak~Dürüstlüğü aleyhine kullandın.
Acil iş bölümü|{p}, ailede çıkan işi adil paylaşmak istiyor.|Gücüme göre görev al~Takım gibi hareket ettiniz.|Hepsini hallet de~Güvenilir kişi yine yalnız kaldı.
Dinlenmenin suçu|{p}, işi bitse bile dinlenirken suçluluk hissediyor.|Birlikte mola ver~Dinlenmek hak olarak görülebildi.|Yeni görev bul~Sorumluluğu sonsuz mesaiye çevirdin.
#Özgüvenli
Net hayır|{p}, istemediği bir plana açıklamayla hayır diyor.|Sınırını kabul et~Hayır yakınlığınızı tehdit etmedi.|Beni sevmiyorsun de~Kararı sevgi sınavına çevirdin.
Başarısını söylemek|{p}, yaptığı işi küçültmeden anlatıyor.|İçten tebrik et~Kendisi gibi olabildiğini hissetti.|Havalı olma de~Kendini ifade etmek yargılandı.
Farklı kıyafet tercihi|{p}, çevrenin beğenmediği kıyafeti seviyor.|Tercihine saygı duy~Onay baskısını artırmadın.|Değiştirmeye zorla~Kendi seçimi tartışma oldu.
Eleştiriye sakin cevap|{p}, eleştirini dinleyip katılmadığı yeri açıkça söylüyor.|Gerekçesini dinle~Eşit konuşma alanı açıldı.|Son sözü zorla al~Anlaşmak yerine üstünlük aradın.
Kendi zamanını korumak|{p}, sana bağlı olmadan arkadaşlarıyla plan yapıyor.|Kendi hayatımı da sürdür~Yakınlıkla özgürlüğü birlikte taşıdınız.|İzin vermediğimi söyle~Karşılıklı saygı zedelendi.
Başkasının iltifatı|{p}, başkasından aldığı iltifatı saklamadan anlatıyor.|Rahatça paylaşmasına alan aç~Güveni denetimle cezalandırmadın.|Kıskandırarak cevap ver~Şeffaflık oyuna dönüştü.
`;
// Başarılı iletişim de her seferinde anında sonuç vermez; seçilen eylem silinmez.
const PARTNER_STORY_COSTS={
 'Romantizmin servis ücreti':[1,500],
 'İndirimli yıl dönümü':[1,3500],
 'Ortak tatil cüzdanı':[1,5000],
 'Herkese benden':[1,4500],
 'Borç isteyen dost':[1,4000],
 'Sepetteki sürpriz':[1,3000],
 'Bir gecelik heves':[1,5000],
 'Markanın bedeli':[1,6000],
 'Kalabalığa büyük söz':[1,4500],
 'Konfor farkı':[1,2000],
 'Tatlı siparişi':[1,1200],
 'Lüksün yeni tabanı':[1,3000]
};
function partnerStoryCost(title,option){
 const entry=PARTNER_STORY_COSTS[title];return entry&&entry[0]===option?Math.max(1,Math.round(entry[1]*Math.max(.05,wm()))):0;
}
function registerPartnerStories(table){
 let trait=-1,perTrait=Array(50).fill(0);const titles=new Set();
 for(const raw of table.trim().split('\n')){
  const row=raw.trim();if(!row)continue;
  if(row.startsWith('#')){trait=PARTNER_PERSONALITIES.findIndex(t=>t[0]===row.slice(1));if(trait<0)throw Error('Bilinmeyen kişilik: '+row);continue}
  const [title,prompt,...options]=row.split('|');
  if(trait<0||!prompt||options.length<2||options.length>4||titles.has(title))throw Error('Geçersiz kişilik olayı: '+title);
  titles.add(title);perTrait[trait]++;
  const traitId=trait,index=perTrait[trait]-1,id='partner-trait-'+traitId+'-'+index;
  let shown=null;
  const eligible=()=>!!(S&&!S.dead&&!S.jail&&S.partner&&!S.partner.dead&&S.age>=13&&datingAgeAllowed(S.age,relationshipAge(S.partner))&&ensurePartnerPersonality(S.partner).includes(traitId)&&(!PARTNER_STORY_COSTS[title]||S.age>=18));
  const event={t:title,a:[13,125],personalityEvent:id,personalityTrait:traitId,hideOdds:true,f:eligible,d:()=>{
   const p=S.partner;shown={life:S,partner:p,age:S.age,used:false};
   const role=S.married?'Eşin':'Sevgilin';
   let body=prompt.replaceAll('{p}',role+' '+p.n)+'\n\nKişilik: '+PARTNER_PERSONALITIES[traitId][0];
   const cost=PARTNER_STORY_COSTS[title];if(cost)body+='\nEk gider: '+options[cost[0]].split('~')[0]+' — '+TL(partnerStoryCost(title,cost[0]));
   return body;
  },c:options.map((option,optionIndex)=>{
   const [label,result]=option.split('~');if(!label||!result)throw Error('Eksik kişilik seçeneği: '+title);
   return {t:label,m:'Kararını verdin.',run:()=>{
    if(!shown||shown.used||shown.life!==S||shown.partner!==S.partner||shown.age!==S.age||!eligible())return;
    shown.used=true;const p=shown.partner,cost=partnerStoryCost(title,optionIndex);
    if(cost>S.p){apply({m:-1});line('Bu seçeneğin ek giderini karşılayamadın; harcama yapılmadı.','bad');return}
    if(cost)S.p-=cost;
    // İlk seçim genellikle iletişimi korur; gerilim her zaman hemen çözülmez.
    const constructive=optionIndex===0,delayed=constructive&&Math.random()<.25;
    const bond=constructive?(delayed?1:4+rnd(0,2)):-rnd(2,6);
    const trust=constructive?(delayed?1:3):-3;
    p.b=cl((p.b??50)+bond);apply({m:constructive?(delayed?-1:2):index%2?1:-2});
    lifePlan().stress=cl(lifePlan().stress+(constructive?(delayed?1:-2):3));
    rememberRelationship(p,'personality:'+id,label+' — '+result,trust);
    line((S.married?'Eşin ':'Sevgilin ')+p.n+': '+result+(delayed?' Konuşmanın etkisi hemen yerleşmedi; biraz gerginlik kaldı.':'')+(cost?' (-'+TL(cost)+')':''),constructive?'good':'bad');
    queueLifeSave();
   }};
  })};
  EV.push(event);
 }
 if(perTrait.some(n=>n!==6))throw Error('Her kişiliğin tam altı olayı olmalı: '+perTrait.join(','));
}
registerPartnerStories(PARTNER_TRAIT_STORIES);
