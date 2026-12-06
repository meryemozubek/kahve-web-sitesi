# Vespera Coffee Roasters Web Sitesi

Kocaeli Üniversitesi Bilişim Sistemleri Mühendisliği, TBL303 Web Tasarımı dersi için hazırlanmış responsive web sitesi projesidir. Kurgusal bir kahve kavurucusunun tanıtım sitesi ve içerik yönetim panelinden oluşur.

**Canlı site:** yayınlandığında buraya eklenecek

## Özellikler
- Bootstrap 4 tabanlı, masaüstü, tablet ve mobilde uyumlu tasarım
- Tüm sayfalarda ortak navbar ve footer (`js/layout.js`)
- Alt menülü navigasyon: Ürünlerimiz ve Birimlerimiz
- Hakkımızda, Misyon-Vizyon, Birimlerimiz, Müşteri Yorumları sayfaları
- İletişim sayfası: Google Haritalar konumu ve şikayet/öneri formu
- Yönetim paneli: ürün, duyuru, sayfa metni ve mesaj yönetimi
- İstatistik sayfası: Chart.js ile 5 grafik
- Ürün, duyuru ve duyuru ekleri için ortak veri katmanı (`js/data.js`)

## Sayfalar
| Sayfa | Dosya |
|---|---|
| Ana Sayfa | `index.html` |
| Hakkımızda ve Misyon-Vizyon | `about.html` |
| Menü / Ürünler | `menu.html` |
| Birimlerimiz | `service.html` |
| Müşteri Yorumları | `testimonial.html` |
| Rezervasyon | `reservation.html` |
| İletişim | `contact.html` |
| İstatistik | `istatistik.html` |
| Yönetim Paneli | `admin.html` |

## Kullanılan Teknolojiler
HTML5, CSS3 (SCSS), JavaScript, jQuery, Bootstrap 4, Font Awesome, Owl Carousel, Chart.js 4

## Çalıştırma
Kurulum gerekmez. Projeyi indirip `index.html` dosyasını tarayıcıda açmak yeterlidir. Sayfalardaki jQuery, Bootstrap, Font Awesome, Chart.js ve yazı tipleri internetten yüklendiği için internet bağlantısı gerekir.

## Yönetim Paneli Hakkında
Bu proje sunucu tarafı kodlama içermez. Yönetim paneli (`admin.html`) bir demodur:
- Kullanıcı girişi yoktur.
- Veriler yalnızca kullanılan tarayıcının `localStorage` alanında saklanır.
- İletişim formundan gelen mesajlar e-posta ile gönderilmez, panelin "Mesajlar" sekmesinde listelenir.
- "Demo Verilerine Sıfırla" düğmesi örnek verileri geri yükler.

## Klasör Yapısı
```
css/      Stil dosyaları
scss/     SCSS kaynak dosyaları
js/       layout.js, data.js, admin.js, istatistik.js, contact-form.js, main.js
img/      Görseller
lib/      Üçüncü taraf kütüphaneler
mail/     Şablonla gelen dosyalar (kullanılmıyor)
```

## Şablon
KOPPEE – Coffee Shop HTML Template, HTML Codex. Lisans için `LICENSE.txt` ve `READ-ME.txt` dosyalarına bakınız.

## Ekip
- 241307043 Meryem Özübek
- 251307119 Umut Kahyaoğlu
