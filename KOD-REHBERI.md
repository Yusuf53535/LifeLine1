# LifeLine kod rehberi

Bir ekranı düzenlemek için aşağıdaki bağlantıdan başlayın. Her klasörde dosya ve fonksiyon listesi bulunur.

| Ekran | Kod sayfası |
| --- | --- |
| Ana menü ve kayıtlar | [menu](data/pages/menu/README.md) |
| Hayat özeti ve miras | [hayat-ozeti](data/pages/hayat-ozeti/README.md) |
| Aktiviteler | [aktiviteler](data/pages/aktiviteler/README.md) |
| Kariyer ve işler | [kariyer](data/pages/kariyer/README.md) |
| İlişkiler ve evlat edinme | [iliskiler](data/pages/iliskiler/README.md) |
| Varlıklar ve finans | [varliklar](data/pages/varliklar/README.md) |
| Okul ve üniversite | [egitim](data/pages/egitim/README.md) |
| Spor kariyerleri | [spor](data/pages/spor/README.md) |
| Sağlık ve hastane | [saglik](data/pages/saglik/README.md) |
| İşletmeler | [isletme](data/pages/isletme/README.md) |
| Sosyal medya | [sosyal-medya](data/pages/sosyal-medya/README.md) |
| Yıllık plan | [yillik-plan](data/pages/yillik-plan/README.md) |

## Düzenleme akışı

1. İlgili ekranın kod sayfasından fonksiyonu bulun.
2. Kaynak değişikliklerini kökteki `data/` dosyalarına yapın. Mobil kopyaları elle düzenlemeyin.
3. `npm run sync:game` ile Android ve iOS kaynak kopyalarını güncelleyin.
4. `npm run check:game` ile tüm dosyaların yüklenmesini ve üç sürümün eşleşmesini doğrulayın.

## Ortak dosyalar

- `index.html` HTML iskeletini, stilleri ve script yükleme sırasını içerir.
- [shared](data/pages/shared/README.md) ortak değişkenleri, yardımcıları ve mevcut genişletmeleri içerir.
- `data/events/` olay ve hastalık tanımlarıdır.
- `data/careers/` iş, bölüm ve lig verileridir.
- `data/gameplay/` mevcut ekran genişletmeleridir. İlgili kod sayfasında bağlantıları bulunur.

JavaScript dosyaları klasik script olarak aynı global durumu paylaşır. Aynı isimli fonksiyonun sonraki tanımı ve sonradan atanan genişletmeleri önceki tanımı etkileyebilir. Bu ilk düzenlemede yükleme aşamaları korundu.

[İlişki geçmişi, yetiştirme, emeklilik, ülke koşulları ve soruşturma kodları](UZUN-VADELI-SISTEMLER.md)
