// Kısa hiciv olayları. Metinler ve seçim sonuçları bu dosyadan düzenlenebilir.
const shortSatireRows=[
  [
    "school",
    "Müdürün montajı",
    "Okulun tanıtım videosunda sınıflar ışıl ışıl. Kendi sınıfını tanıyamadın.",
    [
      "Fotoğrafın aslını göster",
      "Müdür “temsili sınıf” açıklaması yaptı.",
      {
        "m": -2,
        "honor": 3
      }
    ],
    [
      "Çekimde figüran ol",
      "Yeni sıralar çekim biter bitmez kamyona yüklendi.",
      {
        "m": 2,
        "z": 1
      }
    ],
    [
      "Eski sırayı tamir et",
      "Tanıtıma giremedin ama artık sallanmıyorsun.",
      {
        "m": 3,
        "h": -1
      }
    ]
  ],
  [
    "school",
    "Yan görev öğretmeni",
    "Öğretmen tek soru çözecekti. Önce hayat hikâyesinin üç sezonunu anlattı.",
    [
      "Soruyu hatırlat",
      "Ders döndü. Öğretmen sana final bölümü bakışı attı.",
      {
        "gpa": 3,
        "m": -2
      }
    ],
    [
      "Not al",
      "Sorunun çözümü yok ama öğretmenin askerlik tarihini biliyorsun.",
      {
        "z": 2,
        "gpa": -2
      }
    ],
    [
      "Teneffüste yardım iste",
      "Sonunda soruyu çözdünüz. Teneffüsün de çözüldü.",
      {
        "gpa": 4,
        "m": -3
      }
    ]
  ],
  [
    "school",
    "Başarı aboneliği",
    "Deneme sınavının cevaplarını görmek için “başarı paketi” isteniyor.",
    [
      "Öğretmenden yardım iste",
      "Yanlışlarını öğrendin. Ücretsiz sürümde de insan varmış.",
      {
        "gpa": 3,
        "z": 1
      }
    ],
    [
      "Arkadaşlarla karşılaştır",
      "Üç farklı cevap anahtarı ürettiniz.",
      {
        "m": 3,
        "gpa": -1
      }
    ],
    [
      "Paketle uğraşma",
      "Sınav sonucunu sınav sonucu olarak bıraktın.",
      {
        "m": 2
      }
    ]
  ],
  [
    "school",
    "Açık dünya ödevi",
    "Ödev “özgür proje”. Konu, renk ve kapak zorunlu.",
    [
      "Kurallara uy",
      "Özgünlüğün aynı kapaklı yirmi dosya arasına girdi.",
      {
        "gpa": 3,
        "m": -2
      }
    ],
    [
      "Gerçekten özgür çalış",
      "Öğretmen fikrini sevdi, kapağını sevmedi.",
      {
        "z": 4,
        "gpa": -2
      }
    ],
    [
      "Şartları önceden sor",
      "İkinci sayfada yeni şartlar açıldı.",
      {
        "z": 2,
        "m": -1
      }
    ]
  ],
  [
    "school",
    "Sıra ekonomisi",
    "Sınıfta pencere kenarı için takas pazarı kurulmuş.",
    [
      "Yerimi koru",
      "Güneş sana vurmadı. Pazar da seni dışladı.",
      {
        "m": 1
      }
    ],
    [
      "Takas et",
      "Manzara güzeldi. Tahtadaki yazılar artık dekor.",
      {
        "m": 4,
        "gpa": -2
      }
    ],
    [
      "Tahtaya yakın otur",
      "Manzara yerine soruları görmeye başladın.",
      {
        "gpa": 3,
        "m": -1
      }
    ]
  ],
  [
    "work",
    "Toplantı evreni",
    "Toplantıyı azaltmak için haftalık toplantı açıldı.",
    [
      "Tek sayfa öner",
      "Patron sayfanı sunuma çevirdi.",
      {
        "perf": 3,
        "m": -3
      }
    ],
    [
      "Takvimi savun",
      "İki toplantı kalktı. “Takım ruhun” sorgulandı.",
      {
        "perf": -2,
        "m": 4
      }
    ],
    [
      "Not tut",
      "Herkes senden toplantı özeti istedi.",
      {
        "perf": 4,
        "h": -1
      }
    ]
  ],
  [
    "work",
    "Aile şirketi",
    "Patron “Biz bir aileyiz” dedi. Fazla mesai yine miras kaldı.",
    [
      "Sınır koy",
      "Akşam eve vaktinde gittin.",
      {
        "perf": -3,
        "m": 5
      }
    ],
    [
      "Mesaiyi yazılı iste",
      "Aile, bordroya bakınca biraz kurumsallaştı.",
      {
        "perf": 2,
        "honor": 2
      }
    ],
    [
      "Bu kez kal",
      "Aile fotoğrafına girdin. Kendi akşam yemeğine yetişemedin.",
      {
        "perf": 5,
        "h": -2,
        "m": -2
      }
    ]
  ],
  [
    "work",
    "Yapay zekâ terfisi",
    "Şirket seni rahatlatacak yazılım aldı. Artık onun hatalarını da düzeltiyorsun.",
    [
      "Nasıl çalıştığını öğren",
      "Araç biraz düzeldi. Uzmanlığın sessizce iş tanımına eklendi.",
      {
        "z": 4,
        "perf": 2
      }
    ],
    [
      "Hataları raporla",
      "Raporun otomatik olarak çözüldü sayıldı.",
      {
        "perf": 2,
        "m": -2
      }
    ],
    [
      "Eski yöntemle bitir",
      "İş yetişti. Yazılım kendi başarısı olarak sundu.",
      {
        "perf": 4,
        "h": -2
      }
    ]
  ],
  [
    "work",
    "Görünür emek",
    "Müdür bilgisayarı erken açanları ödüllendiriyor. İş bitirmek henüz ölçülmüyor.",
    [
      "Sonuçlarımı göster",
      "Tabloda ilk kez açılış saati dışında sütun oluştu.",
      {
        "perf": 4,
        "z": 1
      }
    ],
    [
      "Erken gel",
      "Kahve makinesi seni yönetimden önce tanıdı.",
      {
        "perf": 3,
        "h": -2
      }
    ],
    [
      "Saatimde çalış",
      "Akşamın sana kaldı. Ödül başkasına.",
      {
        "m": 4,
        "perf": -2
      }
    ]
  ],
  [
    "work",
    "LinkedIn vedası",
    "İşten ayrılan arkadaşın “harika yolculuk” yazmış. Dün yazıcıya bağırıyordu.",
    [
      "Referans yaz",
      "Birbirinizin sabrını mesleki beceri olarak anlattınız.",
      {
        "m": 3,
        "honor": 2
      }
    ],
    [
      "Gerçeği şakayla anlat",
      "Paylaşım beğenildi. İnsan kaynakları beğenmedi.",
      {
        "m": 4,
        "perf": -4
      }
    ],
    [
      "Özelden destek ol",
      "Sosyal medyadan kısa, dostluktan uzun bir konuşma oldu.",
      {
        "m": 4
      }
    ]
  ],
  [
    "work",
    "Tıklama sayacı",
    "Verimlilik programı fareni sayıyor. Düşünürken tembel görünüyorsun.",
    [
      "İş kayıtlarını sun",
      "Farenin boş durduğu sırada iş yaptığın anlaşıldı.",
      {
        "perf": 4,
        "z": 1
      }
    ],
    [
      "Daha çok tıkla",
      "Fare yoğun, proje sakin bir gün geçirdi.",
      {
        "perf": -3,
        "m": -1
      }
    ],
    [
      "Yöneticiden açıklama iste",
      "Programı alan kişi de nasıl çalıştığını bilmiyormuş.",
      {
        "z": 2,
        "m": -2
      }
    ]
  ],
  [
    "work",
    "Kriz ödülü",
    "Şirket maliyet kıstı. Sana teşekkür kupası gönderdi.",
    [
      "Kupayı kullan",
      "Maaş artmadı ama kahvenin artık ünvanı var.",
      {
        "m": 2
      }
    ],
    [
      "Zam görüşmesi iste",
      "Bütçe açılmadı. Talebin kayda geçti.",
      {
        "perf": 2,
        "m": -2
      }
    ],
    [
      "Ekiple bütçeyi sor",
      "Bu kez duyuru tek taraflı olmadı.",
      {
        "honor": 3,
        "perf": -2
      }
    ]
  ],
  [
    "business",
    "Fenomen menüsü",
    "Bir fenomen ücretsiz hizmet karşılığında “görünürlük” öneriyor. Elektrik şirketi görünürlük almıyor.",
    [
      "Ücretli iş teklif et",
      "Pazarlık başladı. Görünürlüğün fiyatı varmış.",
      {
        "rep": 2,
        "stress": 2
      }
    ],
    [
      "Küçük deneme yap",
      "Müşteri geldi. Çoğu ücretsiz hizmeti de bekliyordu.",
      {
        "rep": 4,
        "p": -1800
      }
    ],
    [
      "Kibarca reddet",
      "Kasada para eksilmedi. Bir takipçi de eksildi.",
      {
        "rep": -1,
        "m": 2
      }
    ]
  ],
  [
    "business",
    "Kendi kendine kasa",
    "Ödeme ekranı “çalışana danışın” diyor. Çalışan da sensin.",
    [
      "Sistemi güncelle",
      "Cihaz toparlandı. Güncelleme bedeli gayet çalışıyordu.",
      {
        "p": -2200,
        "rep": 3
      }
    ],
    [
      "Elle satış yap",
      "Kuyruk ilerledi, akşamın hesapla geçti.",
      {
        "rep": 2,
        "stress": 5
      }
    ],
    [
      "Bir saat kapat",
      "Müşteri kaybettin ama kayıtlar karışmadı.",
      {
        "p": -1400,
        "m": -2
      }
    ]
  ],
  [
    "business",
    "Vizyon tabelası",
    "Rakip adını yabancı yazınca fiyatları ikiye katlamış.",
    [
      "Hizmeti iyileştir",
      "Müşteriler farkı tadınca anladı.",
      {
        "p": -2600,
        "rep": 5
      }
    ],
    [
      "Yeni tabela yaptır",
      "Tabela senden daha havalı görünmeye başladı.",
      {
        "p": -1800,
        "rep": 2
      }
    ],
    [
      "Mevcut fiyatı koru",
      "Mahallede “en azından burada belli” diye anıldın.",
      {
        "rep": 2
      }
    ]
  ],
  [
    "business",
    "Motivasyon posteri",
    "Personel odasına başarı posteri asılması önerildi. Odada sandalye yok.",
    [
      "Sandalye al",
      "Çalışanlar başarıya oturarak da ulaşılabileceğini gösterdi.",
      {
        "p": -1900,
        "mor": 6
      }
    ],
    [
      "Posteri al",
      "Dağ zirvesi güzel. Ayaklar hâlâ ağrıyor.",
      {
        "p": -300,
        "mor": -3
      }
    ],
    [
      "Ekibe ne gerektiğini sor",
      "Liste postere sığmadı ama işe yaradı.",
      {
        "mor": 4,
        "stress": 2
      }
    ]
  ],
  [
    "business",
    "Premium müşteri",
    "Bir müşteri her gün “Sahibini tanıyorum” diyor. Sahibi sensin.",
    [
      "Kendimi tanıt",
      "Bu kez önceki sahibi kastettiğini söyledi.",
      {
        "m": 3,
        "rep": 1
      }
    ],
    [
      "İndirim yap",
      "Ertesi gün üç tanışıklık daha getirdi.",
      {
        "p": -900,
        "rep": 2
      }
    ],
    [
      "Herkese aynı fiyat de",
      "Tanışıklığınız kısa sürdü.",
      {
        "honor": 3,
        "rep": -1
      }
    ]
  ],
  [
    "business",
    "Beş yıldız mesaisi",
    "Siparişi teslim etmeden uygulama puanını istiyor.",
    [
      "Önce teslimatı bitir",
      "Müşteri yıldızdan önce ürünü gördü.",
      {
        "rep": 3,
        "stress": 2
      }
    ],
    [
      "Puan isteme",
      "Güzel iş yaptın. Algoritma haberdar olmadı.",
      {
        "rep": 1,
        "m": 2
      }
    ],
    [
      "Uygulamaya yaz",
      "Yanıt “beş yıldız verir misiniz” diye bitti.",
      {
        "stress": 3,
        "z": 1
      }
    ]
  ],
  [
    "adult",
    "Aidat sineması",
    "Site yönetimi lobiye dev ekran aldı. Asansör üçüncü aydır bozuk.",
    [
      "Toplantıda sor",
      "Ekranda bütçe sunumu açtılar. Asansöre sıra gelmedi.",
      {
        "stress": 3,
        "honor": 2
      }
    ],
    [
      "Merdivenden çık",
      "Günlük spor hedefini yönetim belirledi.",
      {
        "h": 2,
        "m": -2
      }
    ],
    [
      "Komşularla dilekçe ver",
      "Teknik servis sonunda binayı buldu.",
      {
        "stress": 4,
        "m": 2
      }
    ]
  ],
  [
    "adult",
    "Küçülen paket",
    "Aynı fiyatlı paket incelmiş. Üzerinde “hafif yaşam” yazıyor.",
    [
      "Birim fiyatı karşılaştır",
      "İndirim etiketinden daha işe yarar bir sayı buldun.",
      {
        "z": 2,
        "m": -1
      }
    ],
    [
      "Alışverişi azalt",
      "Sepet de cüzdan da biraz hafifledi.",
      {
        "p": -250,
        "m": -2
      }
    ],
    [
      "Başka marka dene",
      "Ambalaj daha büyüktü. İçerik çok heyecanlanmadı.",
      {
        "p": -400,
        "m": 1
      }
    ]
  ],
  [
    "adult",
    "Özgür deneme",
    "Ücretsiz denemen bitti. İptal düğmesi macera oyununun son bölümünde.",
    [
      "Destek hattını ara",
      "Üç müzik parçasından sonra bir insana ulaştın.",
      {
        "stress": 4,
        "p": -150
      }
    ],
    [
      "Hemen iptal et",
      "Onay e-postasını aile yadigârı gibi sakladın.",
      {
        "z": 2,
        "m": 1
      }
    ],
    [
      "Bir ay daha kullan",
      "Ücretsiz deneyimin ücretli devam sezonu başladı.",
      {
        "p": -700,
        "m": 2
      }
    ]
  ],
  [
    "adult",
    "Gerçek hayat DLC",
    "Yeni cihazın temel özelliği ayrı abonelik istiyor.",
    [
      "Ücretsiz işlevlerle yetin",
      "Kutudaki vaatlerin yarısıyla yaşamayı öğrendin.",
      {
        "m": -2,
        "z": 1
      }
    ],
    [
      "Abone ol",
      "Düğme çalıştı. Cüzdanın da her ay çalışacak.",
      {
        "p": -1600,
        "m": 3
      }
    ],
    [
      "İade et",
      "Kargo sırasına girdin, ikinci kasaya da gerek kalmadı.",
      {
        "stress": 4,
        "m": 1
      }
    ]
  ],
  [
    "adult",
    "NPC selamı",
    "Apartmandaki komşun her sabah aynı cümleyi aynı yerde söylüyor.",
    [
      "Farklı bir soru sor",
      "Bir an durdu. Sonra memleketini anlatmaya başladı.",
      {
        "m": 4,
        "z": 1
      }
    ],
    [
      "Aynı cevabı ver",
      "Günlük görevin tamamlandı.",
      {
        "m": 2
      }
    ],
    [
      "Sohbeti uzat",
      "Otobüsü kaçırdın ama komşunun adını öğrendin.",
      {
        "p": -120,
        "m": 4
      }
    ]
  ],
  [
    "adult",
    "Uyku güncellemesi",
    "Telefonun gece uykunu ölçüyor. Sonuçları görmek için seni uyandırdı.",
    [
      "Bildirimleri kapat",
      "İlk kez uygulamanın haberi olmadan dinlendin.",
      {
        "h": 3,
        "m": 1
      }
    ],
    [
      "Raporları incele",
      "Neden yorgun olduğunu ayrıntılı öğrendin.",
      {
        "z": 2,
        "h": -1
      }
    ],
    [
      "Erken yat",
      "Telefon senden daha uzun süre açık kaldı.",
      {
        "h": 4,
        "m": -1
      }
    ]
  ],
  [
    "adult",
    "Sıra numarası paradoksu",
    "Bankada tek işlem için üç ayrı sıra numarası aldın.",
    [
      "Görevliye sor",
      "Yanlış sırada doğru işlemi beklediğin anlaşıldı.",
      {
        "z": 1,
        "stress": 3
      }
    ],
    [
      "Uygulamadan dene",
      "Uygulama seni şubeye davet etti.",
      {
        "m": -3
      }
    ],
    [
      "Başka gün gel",
      "Bugünün üç numarasını hatıra bıraktın.",
      {
        "p": -150,
        "m": -2
      }
    ]
  ],
  [
    "adult",
    "Büyük indirim geçmişi",
    "Ürün önce zamlanmış, sonra eski fiyatına inmiş. Satıcı tarihi fırsat diyor.",
    [
      "Fiyat geçmişini göster",
      "Satıcı geçmişe takılmamanı önerdi.",
      {
        "z": 2,
        "m": -1
      }
    ],
    [
      "Alışverişi ertele",
      "Sepetin boş, paran yerinde kaldı.",
      {
        "m": 2
      }
    ],
    [
      "Başka dükkâna bak",
      "Bir saat gezdin, aynı ürünü biraz ucuza buldun.",
      {
        "p": -450,
        "m": 3
      }
    ]
  ],
  [
    "adult",
    "İmar manzarası",
    "Emlakçı “önü açık” demişti. Şimdi pencerenin önünde vinç var.",
    [
      "Sözleşmeyi kontrol et",
      "Önün değil, projenin geleceği açıkmış.",
      {
        "z": 2,
        "m": -2
      }
    ],
    [
      "Perde al",
      "Beton gündüz vakti de görünmez oldu.",
      {
        "p": -1200,
        "m": 2
      }
    ],
    [
      "İnşaat saatlerini öğren",
      "En azından matkabın ne zaman başlayacağını biliyorsun.",
      {
        "stress": -3
      }
    ]
  ],
  [
    "adult",
    "Modern sanat faturası",
    "Kafede tek zeytine “Akdeniz yorumu” yazmışlar.",
    [
      "Normal kahvaltı iste",
      "Menünün sözlü bölümüne geçtiniz.",
      {
        "p": -300,
        "m": 2
      }
    ],
    [
      "Bir kez dene",
      "Yorum kısa, hesap uzundu.",
      {
        "p": -1600,
        "m": 3
      }
    ],
    [
      "Başka yere git",
      "Kahvaltı tabağında çoğul zeytin gördün.",
      {
        "p": -450,
        "m": 3
      }
    ]
  ],
  [
    "adult",
    "Yeşil ambalaj",
    "Çevreci ürün üç plastik kutu içinde geldi.",
    [
      "Ambalajı bildir",
      "Marka sana sürdürülebilir teşekkür gönderdi.",
      {
        "honor": 2,
        "stress": 1
      }
    ],
    [
      "Kutuları yeniden kullan",
      "Bir çekmecenin içinde üç çekmece oldu.",
      {
        "m": 2,
        "z": 1
      }
    ],
    [
      "Geri dönüşüme götür",
      "Konteyner biraz uzaktı, yürüyüş de aradan çıktı.",
      {
        "h": 1,
        "honor": 3
      }
    ]
  ],
  [
    "adult",
    "Yorum uzmanı",
    "Bir tanıdığın okumadığı kitabı senin önünde sertçe eleştiriyor.",
    [
      "Bir bölüm sor",
      "Kitabın ruhundan söz etmeye başladı.",
      {
        "z": 2,
        "m": 2
      }
    ],
    [
      "Tartışmayı uzat",
      "İkiniz de kitabı okuyacak vakti kaybettiniz.",
      {
        "m": -3,
        "stress": 2
      }
    ],
    [
      "Kitabı ödünç ver",
      "Eleştirinin ikinci baskısı biraz gecikti.",
      {
        "m": 2,
        "honor": 1
      }
    ]
  ],
  [
    "adult",
    "Gerçekçi trafik modu",
    "Navigasyon “alternatif rota” dedi. Yine aynı minibüsün arkasındasın.",
    [
      "Toplu taşımaya geç",
      "Bu kez trafiği oturarak izledin.",
      {
        "p": -100,
        "m": 2
      }
    ],
    [
      "Kestirme ara",
      "Mahallenin bütün çıkmaz sokaklarını öğrendin.",
      {
        "p": -250,
        "z": 1,
        "m": -2
      }
    ],
    [
      "Bir yerde mola ver",
      "Yolu açamadın ama sinirin biraz dağıldı.",
      {
        "p": -150,
        "stress": -4
      }
    ]
  ],
  [
    "adult",
    "Prestijli bekleyiş",
    "Randevulu hizmette beklemenin adı “özel karşılama süresi” olmuş.",
    [
      "Süreyi sor",
      "Özel ilginin sıradaki herkese verildiğini gördün.",
      {
        "stress": 2,
        "z": 1
      }
    ],
    [
      "Kitap oku",
      "Randevun gelene kadar bir bölüm ilerledin.",
      {
        "z": 3,
        "m": 1
      }
    ],
    [
      "Ayrıl",
      "Vaktini kurtardın, ulaşım masrafını kurtaramadın.",
      {
        "p": -200,
        "m": 2
      }
    ]
  ],
  [
    "partner",
    "Çiftler içerik takvimi",
    "Partnerin güzel anınızı tekrar yaşamak istiyor. İlk çekimde ışık kötüymüş.",
    [
      "Tekrar çek",
      "Fotoğraf daha iyi oldu. İlk gülüşünüz hâlâ daha güzeldi.",
      {
        "bond": 3,
        "m": -1
      }
    ],
    [
      "Telefonu bırakmayı öner",
      "Anı albüme girmedi ama akşam size kaldı.",
      {
        "bond": 4,
        "m": 3
      }
    ],
    [
      "Çekimi üstlen",
      "Birlikte poz vermek yerine yönetmenliğe geçtin.",
      {
        "bond": 2,
        "z": 1
      }
    ]
  ],
  [
    "partner",
    "Romantik algoritma",
    "İkinize de aynı kişiselleştirilmiş hediye reklamı çıkıyor.",
    [
      "El yazısıyla not bırak",
      "Hediye algoritmaya görünmedi. Partnerine göründü.",
      {
        "bond": 5,
        "m": 2
      }
    ],
    [
      "Reklamdakini al",
      "Ürünün yanında üçüncü bir öneri de geldi.",
      {
        "p": -2200,
        "bond": 4
      }
    ],
    [
      "Birlikte yemek yap",
      "Tarif tutmadı, sohbet tuttu.",
      {
        "p": -500,
        "bond": 3,
        "m": 3
      }
    ]
  ],
  [
    "partner",
    "İlişki danışmanı yorumları",
    "Partnerin bir videodan sonra tartışmanızın adını değiştiriyor.",
    [
      "Konuyu sakin konuş",
      "Etiketler azaldı, mesele daha anlaşılır oldu.",
      {
        "bond": 5,
        "stress": 2
      }
    ],
    [
      "Ben de video bul",
      "İki uzman birbirini hiç tanımadan kavga etti.",
      {
        "bond": -4,
        "m": -2
      }
    ],
    [
      "Yürüyüş öner",
      "Bir süre ekransız kaldınız.",
      {
        "bond": 3,
        "h": 1
      }
    ]
  ],
  [
    "senior",
    "Akıllı bankamatik",
    "Yeni bankamatik her işlemi kolaylaştırmış. Sadece işlem menüsünü bulamıyorsun.",
    [
      "Görevli çağır",
      "O da menüyü ilk kez gördü. Birlikte çözdünüz.",
      {
        "z": 2,
        "m": 1
      }
    ],
    [
      "Adım adım dene",
      "Makine seni şifreden önce sabırla sınadı.",
      {
        "stress": 3,
        "z": 1
      }
    ],
    [
      "Gişeye geç",
      "Bu kez insan sesiyle sıra bekledin.",
      {
        "m": -1
      }
    ]
  ],
  [
    "senior",
    "Genç girişimci ödülü",
    "Yıllardır yaptığın işe yeni isim koymuşlar. Ödülü senden öğrenen kişi alıyor.",
    [
      "Tebrik et",
      "Yeni girişimci ustasından söz etmeyi hatırladı.",
      {
        "honor": 3,
        "m": 2
      }
    ],
    [
      "Hikâyeyi anlat",
      "İnsanlar başlangıç tarihini duyunca biraz sustu.",
      {
        "m": 3,
        "z": 1
      }
    ],
    [
      "İşimle ilgilen",
      "Törenden önce bitireceğin işin kaldı.",
      {
        "m": 2,
        "stress": -2
      }
    ]
  ],
  [
    "uni",
    "Kampüs unicornu",
    "Arkadaşın uygulama kurduğunu söylüyor. Uygulama henüz sunum dosyası.",
    [
      "Prototip iste",
      "İkinci slaytı açtı.",
      {
        "z": 3,
        "m": 1
      }
    ],
    [
      "Test etmeye yardım et",
      "İlk çalışan ekranı birlikte yaptınız.",
      {
        "z": 4,
        "gpa": -2
      }
    ],
    [
      "Dersime dön",
      "Yeni yatırım turuna katılmadın, sınava yetiştin.",
      {
        "gpa": 3,
        "m": -1
      }
    ]
  ],
  [
    "uni",
    "Kaynakça sihirbazı",
    "Grup arkadaşının raporundaki kaynakların hiçbiri bulunamıyor.",
    [
      "Kaynakları yenile",
      "Kaynakça kısaldı, rapor gerçek dünyaya döndü.",
      {
        "gpa": 4,
        "z": 2,
        "stress": 3
      }
    ],
    [
      "Hocaya sor",
      "Hoca bir makalenin yazarı olarak kendini gördü. Yazmadığından emin.",
      {
        "honor": 3,
        "gpa": -1
      }
    ],
    [
      "Kendi kısmımı ayır",
      "Adın yalnızca gerçekten okuduğun sayfalarda kaldı.",
      {
        "gpa": 2,
        "m": -2
      }
    ]
  ],
  [
    "uni",
    "Diploma fotoğrafı",
    "Kampüs afişinde mezunların çoğu aynı stok fotoğraftan.",
    [
      "Kulüple gerçek çekim yap",
      "İlk kez afişteki biri yolu tarif edebiliyor.",
      {
        "m": 4,
        "z": 1
      }
    ],
    [
      "Afişi tiye al",
      "Paylaşım dolaştı. Yönetim mizahı seçmeli ders saydı.",
      {
        "m": 4,
        "gpa": -2
      }
    ],
    [
      "Dersime yetiş",
      "Fotoğraf değişmedi ama yoklamaya yetiştin.",
      {
        "gpa": 3,
        "m": 1
      }
    ]
  ]
];
const shortSatireGates={
 school:{a:[7,17],f:()=>!S.uni},
 uni:{a:[18,120],f:()=>!!S.uni},
 work:{a:[18,120],f:()=>hasRegularEmployment()},
 business:{a:[18,120],f:()=>!!S.biz},
 partner:{a:[18,120],f:()=>!!S.partner},
 adult:{a:[18,120],f:()=>true},
 senior:{a:[62,120],f:()=>true}
};
for(const [group,t,d,...options] of shortSatireRows){
 const gate=shortSatireGates[group];
 EV.push({t,d,a:gate.a,f:gate.f,hideOdds:true,c:options.map(([t,m,effects])=>({
  t,m,fx:{},run:()=>{
   const fx={};
   for(const [key,value] of Object.entries(effects)){
    if(key==="bond"){if(S.partner)S.partner.b=cl(S.partner.b+value)}
    else if(key==="stress")lifePlan().stress=cl(lifePlan().stress+value);
    else if(key==="rep"||key==="mor"){if(S.biz)S.biz[key]=cl((S.biz[key]??50)+value)}
    else fx[key]=key==="p"?Math.round(value*Math.max(.05,wm())):value;
   }
   if(Object.keys(fx).length){apply(fx);line(fxTxt(fx))}
  }
 }))});
}
