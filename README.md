# M&U Coffee Web Sitesi

M&U Coffee, İzmit’teki kurgusal bir kahve kavurma atölyesi için hazırlanan bir tanıtım ve ürün kataloğu sitesidir. Ziyaretçiler kahveleri ve demleme ekipmanlarını inceleyebilir, atölyenin hizmetlerini ve duyurularını okuyabilir, iletişim ve masa rezervasyonu formlarını deneyebilir.

Proje, Kocaeli Üniversitesi Teknoloji Fakültesi Bilişim Sistemleri Mühendisliği bölümünün TBL303 Web Tasarımı dersi kapsamında hazırlanmıştır.

**Canlı site** · [meryemozubek.github.io/kahve-web-sitesi](https://meryemozubek.github.io/kahve-web-sitesi/)

## Siteyi Keşfetme

### Ürünler ve Duyurular

Ana sayfada atölyenin hikâyesi, öne çıkan ürünler, son beş duyuru ve masa rezervasyonu formu yer alır. **Ürünlerimiz** bağlantısı doğrudan kataloğu açar. Kataloğun üstündeki bağlantılarla sıcak kahveler, soğuk kahveler, çekirdek kahveler ve demleme ekipmanları bölümlerine gidilebilir. Ürün detayında açıklama, TL cinsinden fiyat ve özellik tablosu bulunur. Sıcak ve soğuk içeceklerde süt durumu da işaretlenir.

Duyurular en yeniden eskiye sıralanır. Bir başlığa tıklanınca duyurunun tarihi ve tam metni açılır. Detaydaki oklarla önceki ve sonraki duyuruya gidilebilir. **Duyurular** bağlantısı listeyi yeniden açar.

### Atölye ve İletişim

**Hakkımızda** sayfası M&U Coffee’nin hikâyesini, çalışma biçimini, misyonunu ve vizyonunu anlatır. **Birimlerimiz** sayfasında kavurma atölyesi, barista akademisi ve kurumsal tedarik hizmetleri tanıtılır. **İletişim** sayfasında telefon, örnek konum ve şikâyet ve öneri formu yer alır.

## Sayfalar

| Sayfa | İçerik |
|---|---|
| [Ana Sayfa](index.html) | Atölyenin tanıtımı, öne çıkan ürünler, son duyurular ve rezervasyon |
| [Ürünlerimiz](menu.html) | Dört kategoride ürün kataloğu |
| [Ürün Detayı](urun-detay.html?id=7) | Ürün açıklaması, fiyatı ve özellikleri |
| [Hakkımızda](about.html) ve [Misyon-Vizyon](about.html#misyon-vizyon) | Marka hikâyesi ve atölyenin hedefleri |
| [Birimlerimiz](service.html) | Kavurma, eğitim ve kurumsal tedarik |
| [Duyurular](duyurular.html) | Duyuru listesi ve detayları |
| [İletişim](contact.html) | İletişim bilgileri, harita ve geri bildirim formu |
| [Rezervasyon](reservation.html) | Masa rezervasyonu formu |
| [Sayılarla Kahve](istatistik.html) | Dört grafik ve bunlara karşılık gelen veri tabloları |
| [Yönetim Paneli](admin.html) | Ürün, duyuru ve mesaj yönetimi |

## Çalıştırma

Proje, paket kurulumu veya derleme gerektirmez. Python 3 kuruluysa proje dizininde aşağıdaki komutu çalıştırıp [localhost:8000](http://localhost:8000) adresini açabilirsiniz.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

jQuery, Bootstrap, Font Awesome, Chart.js ve yazı tipleri internet üzerinden yüklenir.

## Formlar

**Masa rezervasyonu** formu hem ana sayfada hem Rezervasyon sayfasında bulunur. Ad soyad, e-posta, tarih, saat ve kişi sayısı zorunludur. Tarih `GG.AA.YYYY` biçiminde veya sekiz rakamla girilebilir. Form takvim tarihini ve seçilen saatin geçmişte kalıp kalmadığını kontrol eder. Geçerli bilgilerle tamamlandığında alanlar temizlenir. Bu akış bir rezervasyon kaydı oluşturmaz.

**Şikâyet ve öneri** formu başlık, e-posta ve mesaj alanlarını doğrular. Gönderilen mesajlar aynı tarayıcıdaki yönetim panelinin **Mesajlar** sekmesinde görünür. Form e-posta göndermez.

## Yönetim Paneli

- **Duyurular** sekmesinden başlık, içerik ve tarih bilgileriyle duyuru eklenebilir, düzenlenebilir ve silinebilir.
- **Ürünler** sekmesinden kategori, fiyat, açıklama ve özellikler yönetilir. Yeni bir sıcak veya soğuk kahve eklenirken süt durumu varsayılan olarak **Sütsüz** seçilir.
- **Mesajlar** sekmesinde iletişim formundan gelen kayıtlar görüntülenir, okundu olarak işaretlenir veya silinir.

Panel, kullanıcı girişi ve sunucu tarafında veritabanı içermeyen bir ders projesi demosudur. Başlangıçta örnek ürünler ve duyurular gösterilir. Panelde yapılan değişiklikler `localStorage` üzerinden yalnızca aynı tarayıcıda ve aynı site adresinde görünür. Yerel önizlemedeki kayıtlar GitHub Pages adresine taşınmaz.

## Sayılarla Kahve

- **Ürün dağılımı** ve **ortalama fiyat** grafikleri, katalogdaki ürünlerden kategoriye göre hesaplanır.
- **Aylık kavrum miktarı** ve **yıllara göre şube sayısı** grafikleri kurgusal örnek verileri gösterir.
- Grafik değerleri her grafiğin altındaki açılır tablodan da okunabilir.

## Teknik Yapı

Site HTML, CSS, SCSS ve JavaScript ile hazırlanmıştır. Bootstrap 4, jQuery ve Font Awesome arayüzde, Chart.js 4 ise istatistik sayfasında kullanılır.

Ortak üst menü ve alt bilgi `js/layout.js` dosyasından oluşturulur. `js/data.js`, katalog, duyuru ve mesaj kayıtlarının ortak veri katmanıdır. Ana sayfa, katalog ve ürün detayı aynı ürün verilerini kullanır. Sayfa davranışları `js/umut.js`, yönetim paneli `js/admin.js`, iletişim formu `js/contact-form.js` ve grafikler `js/istatistik.js` üzerinden çalışır.

## Klasör Yapısı

```
css/      Stil dosyaları
scss/     SCSS kaynak dosyaları
js/       Ortak arayüz, veri katmanı, formlar ve grafikler
lib/      Üçüncü taraf kütüphaneler
```

## Şablon

[KOPPEE](https://htmlcodex.com/coffee-shop-html-template) şablonu [HTML Codex](https://htmlcodex.com/) tarafından hazırlanmıştır. Şablon bilgileri [READ-ME.txt](READ-ME.txt), lisans koşulları [LICENSE.txt](LICENSE.txt) dosyasındadır.

## Ekip

- 241307043 Meryem Özübek
- 251307119 Umut Kahyaoğlu
