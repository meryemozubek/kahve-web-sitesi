window.KahveData = (function () {
    "use strict";

    var KEYS = {
        urunler: 'kahve_urunler',
        duyurular: 'kahve_duyurular',
        sayfalar: 'kahve_sayfalar',
        mesajlar: 'kahve_mesajlar'
    };

    var KATEGORILER = {
        sicak: 'Sıcak Kahve',
        soguk: 'Soğuk Kahve',
        cekirdek: 'Çekirdek Kahve',
        ekipman: 'Demleme Ekipmanı'
    };

    var DEMO_URUNLER = [
        {
            id: 1, ad: 'Etiyopya Yirgacheffe', kategori: 'cekirdek', fiyat: 420,
            aciklama: 'Çiçeksi aroması ve canlı asiditesiyle öne çıkan, filtre demlemeye uygun tek kökenli kahve.',
            ozellikler: ['250 g paket', 'Açık-orta kavrum', 'Tadım notları: yasemin, bergamot, limon'],
            gorsel: 'img/service-2.jpg', tarih: '2026-11-20'
        },
        {
            id: 2, ad: 'M&U Coffee Espresso Harmanı', kategori: 'cekirdek', fiyat: 390,
            aciklama: 'Sütlü ve sade içimlerde dengeli sonuç veren, yoğun gövdeli espresso harmanı.',
            ozellikler: ['250 g paket', 'Orta-koyu kavrum', 'Tadım notları: bitter çikolata, fındık, karamel'],
            gorsel: 'img/menu-1.jpg', tarih: '2026-11-12'
        },
        {
            id: 3, ad: 'V60 Demleme Seti', kategori: 'ekipman', fiyat: 950,
            aciklama: 'Evde filtre kahveye başlamak isteyenler için temel demleme seti.',
            ozellikler: ['Seramik dripper', 'Cam sunum sürahisi', '40 adet kağıt filtre'],
            gorsel: 'img/service-1.jpg', tarih: '2026-11-05'
        },
        {
            id: 4, ad: 'Manuel Kahve Değirmeni', kategori: 'ekipman', fiyat: 1350,
            aciklama: 'Demleme yöntemine göre ayarlanabilen, taşınabilir el değirmeni.',
            ozellikler: ['Çelik konik bıçak', 'Kademeli öğütüm ayarı', '25 g hazne'],
            gorsel: 'img/manuel-kahve-degirmeni-yatay.jpg', tarih: '2026-10-28'
        },
        {
            id: 5, ad: 'Klasik Cold Brew', kategori: 'soguk', fiyat: 140,
            aciklama: 'Soğuk suda uzun sürede demlenen, yumuşak içimli şişe kahve.',
            ozellikler: ['330 ml cam şişe', '18 saat demleme', 'Şeker ilavesiz', 'Sütsüz'],
            gorsel: 'img/menu-3.jpg', tarih: '2026-10-15'
        },
        {
            id: 6, ad: 'Portakallı Cold Brew', kategori: 'soguk', fiyat: 160,
            aciklama: 'Cold brew kahvenin portakal kabuğu aromasıyla buluştuğu ferah yorum.',
            ozellikler: ['330 ml cam şişe', 'Portakal kabuğu ile aromalandırılmış', 'Soğuk servis edilir', 'Sütsüz'],
            gorsel: 'img/service-4.jpg', tarih: '2026-10-02'
        },
        {
            id: 7, ad: 'Filtre Kahve', kategori: 'sicak', fiyat: 110,
            aciklama: 'Günün çekirdeğiyle demlenen, aroması belirgin ve dengeli kahve.',
            ozellikler: ['250 ml', 'Sütsüz', 'Sıcak servis edilir'],
            gorsel: 'img/menu-1.jpg', tarih: '2026-12-06'
        },
        {
            id: 8, ad: 'Americano', kategori: 'sicak', fiyat: 115,
            aciklama: 'Çift shot espresso ve sıcak suyla hazırlanan sade kahve.',
            ozellikler: ['200 ml', 'Çift shot espresso', 'Sütsüz'],
            gorsel: 'img/americano.jpg', tarih: '2026-12-06'
        },
        {
            id: 9, ad: 'Espresso', kategori: 'sicak', fiyat: 95,
            aciklama: 'Espresso harmanımızdan hazırlanan kısa, yoğun bir fincan.',
            ozellikler: ['30 ml', 'Tek shot', 'Sütsüz'],
            gorsel: 'img/espresso.jpg', tarih: '2026-12-06'
        },
        {
            id: 10, ad: 'Cappuccino', kategori: 'sicak', fiyat: 135,
            aciklama: 'Espresso, sıcak süt ve belirgin süt köpüğüyle hazırlanan klasik kahve.',
            ozellikler: ['180 ml', 'Süt içerir'],
            gorsel: 'img/menu-2.jpg', tarih: '2026-12-06'
        },
        {
            id: 11, ad: 'Latte', kategori: 'sicak', fiyat: 145,
            aciklama: 'Espresso ve sıcak sütle hazırlanan, yumuşak içimli kahve.',
            ozellikler: ['250 ml', 'Süt içerir'],
            gorsel: 'img/service-3.jpg', tarih: '2026-12-06'
        },
        {
            id: 12, ad: 'Iced Latte', kategori: 'soguk', fiyat: 155,
            aciklama: 'Espresso, soğuk süt ve buzla hazırlanan yumuşak içimli kahve.',
            ozellikler: ['300 ml', 'Buzla servis edilir', 'Süt içerir'],
            gorsel: 'img/iced-latte-yatay.jpg', tarih: '2026-12-06'
        }
    ];

    var DEMO_DUYURULAR = [
        {
            id: 1, baslik: 'Yeni Hasat Etiyopya Çekirdekleri Raflarda',
            icerik: 'Yeni hasat Yirgacheffe çekirdeklerimiz kavrulmaya başladı. Filtre demlemeye uygun bu kahveyi 250 g paketlerde bulabilirsiniz.',
            tarih: '2026-11-24', gorsel: 'img/service-2.jpg', pdfAdi: 'yirgacheffe-tadim-notlari.pdf', wordAdi: ''
        },
        {
            id: 2, baslik: 'Barista Akademisi Aralık Dönemi Kayıtları',
            icerik: 'Temel barista ve latte art eğitimlerimizin Aralık dönemi için ön kayıtlar açıldı. Kontenjan bilgisi için bizimle iletişime geçebilirsiniz.',
            tarih: '2026-11-15', gorsel: 'img/service-3.jpg', pdfAdi: '', wordAdi: 'akademi-basvuru-formu.docx'
        },
        {
            id: 3, baslik: 'Kış Menümüz Hazır',
            icerik: 'Baharatlı ve çikolatalı sıcak içeceklerden oluşan kış menümüz servise açıldı.',
            tarih: '2026-11-03', gorsel: 'img/service-4.jpg', pdfAdi: '', wordAdi: ''
        },
        {
            id: 4, baslik: 'Kurumsal Tedarik Başvuruları',
            icerik: 'Kafe, ofis ve restoranlar için düzenli çekirdek kahve tedariki taleplerini almaya başladık.',
            tarih: '2026-10-18', gorsel: 'img/service-1.jpg', pdfAdi: '', wordAdi: ''
        },
        {
            id: 5, baslik: 'Açık Tadım Buluşması',
            icerik: 'Farklı kökenlerden kahveleri yan yana tadacağımız buluşmada demleme yöntemlerini de konuşacağız.',
            tarih: '2026-09-26', gorsel: 'img/menu-1.jpg', pdfAdi: '', wordAdi: ''
        }
    ];

    var DEMO_SAYFALAR = {
        hakkimizda: 'M&U Coffee, iyi bir kahvenin tesadüf olmadığı düşüncesiyle İzmit\'te yola çıktı. Amacımız, çekirdeğin yetiştiği toprağın karakterini fincana olabildiğince yalın biçimde taşımak.\n\nAdımız Meryem ve Umut’un baş harflerinden geliyor. M&U Coffee, kahveye duyduğumuz ortak ilgiden doğdu.',
        misyon: 'Nitelikli kahveyi anlaşılır ve ulaşılabilir kılmak; üreticinin emeğine saygı duyan, izlenebilir bir tedarik anlayışıyla çalışmak ve misafirlerimize her fincanda tutarlı bir lezzet sunmak.',
        vizyon: 'Kocaeli\'den başlayarak Türkiye\'de nitelikli kahve kültürünün gelişmesine katkı sunan; şeffaflığı, ustalığı ve sürdürülebilir iş ortaklıklarıyla güven duyulan bir kahve kavurucusu olmak.',
        adres: 'Yahyakaptan Mah. Şehit Ali İhsan Çakmak Sok. No:24, İzmit / Kocaeli',
        telefon: '+90 (262) 311 45 60',
        email: ''
    };

    function copy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function read(key, fallback) {
        try {
            var value = JSON.parse(window.localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (e) {
            return fallback;
        }
    }

    // Depolama kapalı veya doluysa false döner
    function write(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            return false;
        }
    }

    // Kayıt yoksa demo veriyi döndürür; boş dizi kaydedilmişse boş kalır
    function readList(key, demo) {
        var list = read(key, null);
        if (!Array.isArray(list)) {
            return copy(demo);
        }
        return list.filter(function (item) {
            return item && typeof item === 'object';
        });
    }

    function newestFirst(a, b) {
        return String(b.tarih).localeCompare(String(a.tarih)) || b.id - a.id;
    }

    function getUrunler() {
        return readList(KEYS.urunler, DEMO_URUNLER).map(function (urun) {
            if (urun.id === 2 && urun.ad === 'Vespera Espresso Harmanı') {
                urun.ad = 'M&U Coffee Espresso Harmanı';
            }
            if (urun.id === 9 && urun.ad === 'Espresso' && urun.gorsel === 'img/service-2.jpg') {
                urun.gorsel = 'img/espresso.jpg';
            }
            if (urun.id === 4 && urun.ad === 'Manuel Kahve Değirmeni' &&
                ['img/menu-2.jpg', 'img/manuel-kahve-degirmeni.jpg'].includes(urun.gorsel)) {
                urun.gorsel = 'img/manuel-kahve-degirmeni-yatay.jpg';
            }
            if (urun.id === 8 && urun.ad === 'Americano' && urun.gorsel === 'img/menu-1.jpg') {
                urun.gorsel = 'img/americano.jpg';
            }
            if (urun.id === 12 && urun.ad === 'Iced Latte' && urun.gorsel === 'img/iced-latte.jpg') {
                urun.gorsel = 'img/iced-latte-yatay.jpg';
            }
            return urun;
        });
    }

    function getUrun(id) {
        return getUrunler().filter(function (urun) {
            return String(urun.id) === String(id);
        })[0] || null;
    }

    function sutEtiketi(ozellik) {
        switch (String(ozellik).trim().toLocaleLowerCase('tr-TR')) {
            case 'sütlü':
            case 'süt içerir':
                return 'Sütlü';
            case 'sütsüz':
            case 'süt içermez':
                return 'Sütsüz';
            default:
                return '';
        }
    }

    function getSutDurumu(ozellikler) {
        var etiketler = new Set(ozellikler.map(sutEtiketi).filter(Boolean));
        return etiketler.size === 1 ? etiketler.values().next().value : '';
    }

    function getDuyurular() {
        return readList(KEYS.duyurular, DEMO_DUYURULAR).sort(newestFirst);
    }

    function getSayfalar() {
        var result = copy(DEMO_SAYFALAR);
        var saved = read(KEYS.sayfalar, null);
        if (saved && typeof saved === 'object') {
            Object.keys(result).forEach(function (field) {
                if (typeof saved[field] === 'string' && saved[field].trim()) {
                    result[field] = saved[field];
                }
            });
        }
        if (result.email === 'merhaba@vesperacoffee.com.tr') {
            result.email = '';
        }
        if (result.hakkimizda === 'Vespera Coffee Roasters, iyi bir kahvenin tesadüf olmadığı düşüncesiyle İzmit\'te yola çıktı. Amacımız, çekirdeğin yetiştiği toprağın karakterini fincana olabildiğince yalın biçimde taşımak.\n\nAdımız, akşamın ilk saatlerini anlatan “vespera” sözcüğünden geliyor: günün yavaşladığı, sohbetin ve kahvenin tadının çıkarıldığı o an.') {
            result.hakkimizda = DEMO_SAYFALAR.hakkimizda;
        }
        return result;
    }

    function getMesajlar() {
        return readList(KEYS.mesajlar, []);
    }

    function saveUrunler(list) {
        return write(KEYS.urunler, list);
    }

    function saveDuyurular(list) {
        return write(KEYS.duyurular, list.slice().sort(newestFirst));
    }

    function saveSayfalar(pages) {
        return write(KEYS.sayfalar, pages);
    }

    function saveMesajlar(list) {
        return write(KEYS.mesajlar, list);
    }

    function addMessage(message) {
        var list = getMesajlar();
        list.push(message);
        return saveMesajlar(list);
    }

    function resetDemo() {
        try {
            Object.keys(KEYS).forEach(function (name) {
                window.localStorage.removeItem(KEYS[name]);
            });
            return true;
        } catch (e) {
            return false;
        }
    }

    // data-sayfa="alan" işaretli öğelere kayıtlı sayfa içeriğini yazar
    function applyPageContent() {
        if (read(KEYS.sayfalar, null) === null) {
            return;
        }
        var pages = getSayfalar();

        Array.prototype.forEach.call(document.querySelectorAll('[data-sayfa]'), function (element) {
            var field = element.getAttribute('data-sayfa');
            var value = pages[field];
            if (value === undefined) {
                return;
            }

            if (field === 'hakkimizda') {
                element.textContent = '';
                value.split(/\n+/).forEach(function (text) {
                    if (text.trim()) {
                        var paragraph = document.createElement('p');
                        paragraph.textContent = text.trim();
                        element.appendChild(paragraph);
                    }
                });
                return;
            }

            if (element.tagName === 'A' && field === 'email') {
                element.textContent = value || 'İletişim formunu kullanın';
                element.href = value ? 'mailto:' + value : '#feedbackForm';
                return;
            }

            element.textContent = value;
            if (element.tagName === 'A' && field === 'telefon') {
                element.href = 'tel:' + value.replace(/[^\d+]/g, '');
            }
        });

    }

    applyPageContent();

    return {
        KEYS: KEYS,
        KATEGORILER: KATEGORILER,
        getUrunler: getUrunler,
        getUrun: getUrun,
        sutEtiketi: sutEtiketi,
        getSutDurumu: getSutDurumu,
        getDuyurular: getDuyurular,
        getSayfalar: getSayfalar,
        getMesajlar: getMesajlar,
        saveUrunler: saveUrunler,
        saveDuyurular: saveDuyurular,
        saveSayfalar: saveSayfalar,
        saveMesajlar: saveMesajlar,
        addMessage: addMessage,
        resetDemo: resetDemo
    };
})();
