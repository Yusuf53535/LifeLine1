Bu sistemlerin kodunu aşağıdaki dosyalardan düzenleyebilirsiniz.

| Sistem | Dosya | Başlıca ayarlar |
| --- | --- | --- |
| İlişki geçmişi ve yetiştirme | [gecmis-ve-yetistirme.js](data/pages/iliskiler/gecmis-ve-yetistirme.js) | Güven, önemli anılar, özgüven, disiplin ve bağımsızlık |
| Emeklilik | [emeklilik.js](data/pages/kariyer/emeklilik.js) | Katkı yılı, son 20 kazanç yılı, 35 yıllık tam kariyer, erken kesinti |
| Ülke koşulları | [ulke-kosullari.js](data/pages/kariyer/ulke-kosullari.js) | Oyun içi sağlık, öğrenim, iş ilanı ve sosyal destek katsayıları |
| Suç dosyaları | [sorusturmalar.js](data/pages/aktiviteler/sorusturmalar.js) | Açık ve soğuk dosyalar, yeni kayıtlar, dava ve sonuç |

Kaynaklar kökteki data dizinindedir. Değişiklikten sonra npm run sync:game, npm run check:game ve npm run check:long-term çalıştırın.

Önemli anılar son 24 kaydı, yakın geçmiş son 12 kaydı tutar. Eski kayıtlarda bulunmayan olaylar geriye dönük üretilmez. Emeklilikte önceki kayıtlı kariyer süresi ve mevcut kazanç, ekranda belirtilen tahmini katkılara aktarılır. Yeni çalışma yılları tek tek kaydedilir. Önceki kayıtta 65 yaş üstünde, işsiz ve geçmiş işi kayıtlı olanların mevcut emekli aylığı korunur.

Ülke katsayıları kurgusal oyun dengeleridir. Çalışılan ülkeye göre kazanılan emeklilik hakları göçte korunur. Erken emeklilik kesintisi daha sonra çalışmaya dönülse de kalıcıdır.
