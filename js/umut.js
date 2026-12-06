(function () {
    "use strict";

    const data = window.KahveData;
    const fiyatBicimi = new Intl.NumberFormat('tr-TR', {
        style: 'currency', currency: 'TRY', minimumFractionDigits: 0
    });
    const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' });

    function oge(etiket, sinif, metin) {
        const eleman = document.createElement(etiket);
        eleman.className = sinif;
        eleman.textContent = metin;
        return eleman;
    }

    function gorsel(yol, sinif, alternatif) {
        const img = document.createElement('img');
        img.src = yol;
        img.className = sinif;
        img.alt = alternatif;
        return img;
    }

    function urunBaglantisi(urun) {
        const baglanti = oge('a', 'btn btn-outline-dark align-self-start mt-auto', 'Ürün detayı');
        baglanti.href = 'urun-detay.html?id=' + encodeURIComponent(urun.id);
        baglanti.setAttribute('aria-label', urun.ad + ' ürün detayı');
        return baglanti;
    }

    function urunMetni(urun, sinif, baslikEtiketi) {
        const alan = oge('div', sinif, '');
        alan.append(
            oge('p', 'text-muted mb-1', data.KATEGORILER[urun.kategori]),
            oge(baslikEtiketi, 'h4 mb-2', urun.ad),
            oge('p', 'font-weight-bold mb-2', fiyatBicimi.format(urun.fiyat)),
            oge('p', '', urun.aciklama)
        );
        return alan;
    }

    function urunKarti(urun) {
        const sutun = oge('div', 'col-md-6 col-lg-4 mb-4', '');
        const kart = oge('article', 'card h-100', '');
        const icerik = urunMetni(urun, 'card-body d-flex flex-column', 'h3');
        if (urun.gorsel) {
            kart.append(gorsel(urun.gorsel, 'card-img-top mu-kart-gorseli', urun.ad));
        }
        icerik.append(urunBaglantisi(urun));
        kart.append(icerik);
        sutun.append(kart);
        return sutun;
    }

    function duyuruTarihi(duyuru) {
        const tarih = oge('time', 'd-block text-muted mb-2', tarihBicimi.format(new Date(duyuru.tarih + 'T00:00:00')));
        tarih.dateTime = duyuru.tarih;
        return tarih;
    }

    function duyuruAdresi(duyuru) {
        return 'duyurular.html?id=' + encodeURIComponent(duyuru.id);
    }

    function duyuruYonButonu(etiket, duyuru, yon) {
        const sinif = 'btn btn-outline-dark btn-lg-square d-inline-flex align-items-center justify-content-center';
        const ok = yon === 'prev' ? '←' : '→';
        if (duyuru) {
            const baglanti = oge('a', sinif, ok);
            baglanti.href = duyuruAdresi(duyuru);
            baglanti.rel = yon;
            baglanti.setAttribute('aria-label', etiket);
            return baglanti;
        }
        const buton = oge('button', sinif, ok);
        buton.type = 'button';
        buton.disabled = true;
        buton.setAttribute('aria-label', etiket);
        return buton;
    }

    function duyuruKarti(duyuru, onizleme) {
        const sutun = oge('div', 'col-md-6 mb-4', '');
        const kart = oge('article', 'card h-100', '');
        const icerik = oge('div', 'card-body', '');
        if (duyuru.gorsel) {
            kart.append(gorsel(duyuru.gorsel, 'card-img-top mu-kart-gorseli', ''));
        }
        const baslik = oge(onizleme ? 'h3' : 'h2', 'h5', '');
        const baglanti = oge('a', 'mu-text-link stretched-link', duyuru.baslik);
        baglanti.href = duyuruAdresi(duyuru);
        baslik.append(baglanti);
        icerik.append(duyuruTarihi(duyuru), baslik, oge('p', 'mu-duyuru-metni mb-0', duyuru.icerik));
        kart.append(icerik);
        sutun.append(kart);
        return sutun;
    }

    function duyuruSayfasiniGoster(alan) {
        const duyurular = data.getDuyurular();
        const id = new URLSearchParams(window.location.search).get('id');
        if (id === null) {
            listeyiGoster(alan, duyurular.map(duyuru => duyuruKarti(duyuru, false)), 'Şu anda duyuru yok.');
            return;
        }

        const sira = duyurular.findIndex(kayit => String(kayit.id) === id);
        const duyuru = duyurular[sira];
        const bilgi = oge('div', 'col-12 col-lg-8 mx-auto', '');
        const geri = oge('a', 'btn btn-outline-dark px-4', 'Duyurular');
        geri.href = 'duyurular.html';
        document.title = (duyuru ? duyuru.baslik : 'Duyurular') + ' | M&U Coffee';
        if (!duyuru) {
            bilgi.append(oge('p', 'alert alert-light border', 'Aradığınız duyuru bulunamadı.'), geri);
        } else {
            const makale = oge('article', '', '');
            makale.append(oge('h2', 'mb-2', duyuru.baslik), duyuruTarihi(duyuru));
            if (duyuru.gorsel) {
                makale.append(gorsel(duyuru.gorsel, 'mu-duyuru-detay-gorseli mb-4', ''));
            }
            makale.append(oge('p', 'mu-duyuru-metni mb-0', duyuru.icerik));
            const gezinti = oge('nav', 'd-flex align-items-center justify-content-between mb-4', '');
            gezinti.setAttribute('aria-label', 'Duyurular arasında gezinme');
            gezinti.append(
                duyuruYonButonu('Önceki Duyuru', duyurular[sira - 1], 'prev'),
                geri,
                duyuruYonButonu('Sonraki Duyuru', duyurular[sira + 1], 'next')
            );
            bilgi.append(gezinti, makale);
        }
        alan.replaceChildren(bilgi);
    }

    function listeyiGoster(alan, kartlar, bosMesaj) {
        if (kartlar.length) {
            alan.replaceChildren(...kartlar);
        } else {
            alan.replaceChildren(oge('p', 'col-12 text-muted', bosMesaj));
        }
    }

    function slideriGoster(slider, urunler) {
        const slaytlar = urunler.map(function (urun, sira) {
            const slayt = oge('div', 'carousel-item' + (sira === 0 ? ' active' : ''), '');
            const satir = oge('article', 'row no-gutters align-items-center bg-white border', '');
            if (urun.gorsel) {
                const resimAlani = oge('div', 'col-md-5', '');
                resimAlani.append(gorsel(urun.gorsel, 'mu-slider-gorseli', urun.ad));
                satir.append(resimAlani);
            }
            const metin = urunMetni(urun, 'col p-4', 'h3');
            metin.append(urunBaglantisi(urun));
            satir.append(metin);
            slayt.append(satir);
            return slayt;
        });
        listeyiGoster(slider.querySelector('.carousel-inner'), slaytlar, 'Şu anda öne çıkan ürün yok.');
        document.getElementById('slider-kontroller').hidden = slaytlar.length < 2;
    }

    function urunOzellikleri(urun) {
        const ozellikler = oge('div', '', '');
        const baslik = oge('h3', 'h5', 'Ürün özellikleri');
        baslik.id = 'urun-ozellikleri-baslik';
        const tablo = oge('table', 'table table-bordered table-sm', '');
        tablo.setAttribute('aria-labelledby', baslik.id);
        const satirlar = oge('tbody', '', '');
        tablo.append(satirlar);
        ozellikler.append(baslik, tablo);

        function satirEkle(ad, icerik) {
            const satir = oge('tr', '', '');
            const etiket = oge('th', 'align-middle', ad);
            etiket.scope = 'row';
            const deger = oge('td', 'align-middle', '');
            deger.append(icerik);
            satir.append(etiket, deger);
            satirlar.append(satir);
        }

        const icecek = urun.kategori === 'sicak' || urun.kategori === 'soguk';
        const sutDurumu = icecek ? data.getSutDurumu(urun.ozellikler) : '';

        if (sutDurumu) {
            const secenekler = oge('ul', 'list-unstyled d-flex flex-wrap m-0', '');
            ['Sütlü', 'Sütsüz'].forEach(function (etiket) {
                const secili = etiket === sutDurumu;
                const secenek = oge('li', 'mu-sut-secenegi' + (secili ? ' mu-sut-secili' : ''), '');
                const yuvarlak = oge('span', 'mu-sut-isareti', secili ? '✓' : '');
                yuvarlak.setAttribute('aria-hidden', 'true');
                secenek.append(yuvarlak, oge('span', '', etiket));
                if (secili) {
                    secenek.append(oge('span', 'sr-only', ' (işaretli)'));
                }
                secenekler.append(secenek);
            });
            satirEkle('Süt durumu', secenekler);
        }

        const liste = oge('ul', 'pl-3 mb-0', '');
        urun.ozellikler
            .filter(ozellik => !sutDurumu || !data.sutEtiketi(ozellik))
            .forEach(ozellik => liste.append(oge('li', '', ozellik)));
        if (liste.childElementCount) {
            satirEkle('Ayrıntılar', liste);
        }
        return ozellikler;
    }

    function detayGoster(alan) {
        const id = new URLSearchParams(window.location.search).get('id');
        const urun = data.getUrun(id);
        const geri = document.getElementById('menuye-don');
        geri.href = 'menu.html';
        if (!urun) {
            alan.replaceChildren(oge('p', 'alert alert-light border', 'Aradığınız ürün bulunamadı.'));
            return;
        }

        geri.href += '#' + urun.kategori;
        const satir = oge('article', 'row align-items-start', '');
        if (urun.gorsel) {
            const resimAlani = oge('div', 'col-md-5 mb-4', '');
            resimAlani.append(gorsel(urun.gorsel, 'img-fluid w-100 rounded', urun.ad));
            satir.append(resimAlani);
        }
        const metin = urunMetni(urun, 'col-md', 'h2');
        if (urun.ozellikler.length) {
            metin.append(urunOzellikleri(urun));
        }
        satir.append(metin);
        alan.replaceChildren(satir);
    }

    function kataloguGoster() {
        const slider = document.getElementById('urun-slider');
        const kategoriler = document.querySelectorAll('[data-kategori]');
        const detay = document.getElementById('urun-detay');
        const tumDuyurular = document.getElementById('tum-duyurular');

        if (slider || kategoriler.length) {
            const urunler = data.getUrunler();
            if (slider) {
                slideriGoster(slider, urunler.slice(0, 3));
                const onizleme = Object.keys(data.KATEGORILER)
                    .map(kategori => urunler.find(urun => urun.kategori === kategori))
                    .filter(Boolean);
                listeyiGoster(document.getElementById('menu-onizleme'), onizleme.map(urunKarti), 'Şu anda ürün yok.');
                const sonDuyurular = data.getDuyurular().slice(0, 5);
                listeyiGoster(document.getElementById('son-duyurular'), sonDuyurular.map(duyuru => duyuruKarti(duyuru, true)), 'Şu anda duyuru yok.');
            }
            kategoriler.forEach(function (alan) {
                const kartlar = urunler.filter(urun => urun.kategori === alan.dataset.kategori).map(urunKarti);
                listeyiGoster(alan, kartlar, 'Bu kategoride henüz ürün yok.');
            });
        }
        if (detay) {
            detayGoster(detay);
        }
        if (tumDuyurular) {
            duyuruSayfasiniGoster(tumDuyurular);
        }
    }

    function rezervasyonFormunuHazirla() {
        const form = document.getElementById('rezervasyon-formu');
        if (!form) {
            return;
        }

        const { ad, tarih, saat } = form.elements;

        function uyarilariTemizle() {
            ad.setCustomValidity('');
            tarih.setCustomValidity('');
            saat.setCustomValidity('');
        }

        form.addEventListener('input', uyarilariTemizle);
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            uyarilariTemizle();
            const adParcalari = ad.value.trim().split(/\s+/);
            if (ad.value && (adParcalari.length < 2 || !adParcalari.every(parca => /^\p{L}[\p{L}\p{M}.'’-]*$/u.test(parca)))) {
                ad.setCustomValidity('Adınızı ve soyadınızı yazın.');
            }

            const parcalar = tarih.value.trim().match(/^(\d{2})(\.?)(\d{2})\2(\d{4})$/);
            if (parcalar) {
                const [, gun, , ay, yil] = parcalar;
                const isoTarih = yil + '-' + ay + '-' + gun;
                const secilenGun = new Date(isoTarih + 'T00:00:00');
                const simdi = new Date();
                const bugun = new Date(simdi);
                bugun.setHours(0, 0, 0, 0);
                if (secilenGun.getDate() !== Number(gun) || secilenGun.getMonth() + 1 !== Number(ay)) {
                    tarih.setCustomValidity('Geçerli bir takvim tarihi yazın.');
                } else if (secilenGun < bugun) {
                    tarih.setCustomValidity('Bugünün tarihini veya ileri bir tarihi yazın.');
                } else if (saat.value && new Date(isoTarih + 'T' + saat.value) < simdi) {
                    saat.setCustomValidity('Geçmiş bir saat seçemezsiniz.');
                }
            } else if (tarih.value) {
                tarih.setCustomValidity('Tarihi GG.AA.YYYY biçiminde yazın.');
            }

            if (form.reportValidity()) {
                form.reset();
            }
        });
        form.querySelector('[data-rezervasyon-tamamla]').addEventListener('click', () => form.requestSubmit());
    }

    function anaSayfaGecisleri() {
        const anaSayfa = document.querySelector('.mu-home');
        if (!anaSayfa) {
            return;
        }
        const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)');
        const gorunurluk = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('mu-entering');
                    gorunurluk.unobserve(entry.target);
                }
            });
        }, { threshold: .12 });
        anaSayfa.querySelectorAll('[data-reveal]').forEach(bolum => gorunurluk.observe(bolum));

        let hedef = 0;
        let kare = 0;
        let oncekiZaman = 0;

        function kaydirmayiDurdur() {
            window.cancelAnimationFrame(kare);
            kare = 0;
            oncekiZaman = 0;
        }

        function sonrakiKare(zaman) {
            if (hareketAzalt.matches) {
                kaydirmayiDurdur();
                return;
            }
            const fark = hedef - window.scrollY;
            const sure = oncekiZaman ? zaman - oncekiZaman : 16;
            oncekiZaman = zaman;
            if (Math.abs(fark) < 2) {
                window.scrollTo({ top: hedef, behavior: 'instant' });
                kaydirmayiDurdur();
                return;
            }
            const adim = fark * (1 - Math.exp(-sure / 145));
            window.scrollBy({ top: Math.sign(adim) * Math.max(1, Math.abs(adim)), behavior: 'instant' });
            kare = window.requestAnimationFrame(sonrakiKare);
        }

        window.addEventListener('wheel', function (event) {
            const kip = event.deltaMode;
            const tekerlek = kip === 1 || (kip === 0 && Number.isInteger(event.deltaY) && Math.abs(event.deltaY) >= 75);
            if (!tekerlek || hareketAzalt.matches || event.ctrlKey || event.metaKey || event.shiftKey ||
                event.deltaX || !event.cancelable || event.target.closest?.('input, select, textarea, [contenteditable]')) {
                kaydirmayiDurdur();
                return;
            }
            const taban = kare ? hedef : window.scrollY;
            const sinir = Math.max(0, document.scrollingElement.scrollHeight - window.innerHeight);
            hedef = Math.min(sinir, Math.max(0, taban + event.deltaY * (kip === 1 ? 18 : 1)));
            if (hedef !== window.scrollY) {
                event.preventDefault();
                if (!kare) {
                    kare = window.requestAnimationFrame(sonrakiKare);
                }
            }
        }, { passive: false });
        window.addEventListener('pointerdown', kaydirmayiDurdur, { passive: true });
        window.addEventListener('keydown', kaydirmayiDurdur);
    }

    rezervasyonFormunuHazirla();
    kataloguGoster();
    anaSayfaGecisleri();
    window.addEventListener('storage', kataloguGoster);
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            kataloguGoster();
        }
    });
})();
