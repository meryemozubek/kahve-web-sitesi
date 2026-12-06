/**
 * M&U Coffee - Ortak Navbar ve Footer
 * Kullanım: <div id="site-header"></div> ve <div id="site-footer"></div>
 * Bu dosya jQuery/Bootstrap'ten sonra, js/main.js'ten ÖNCE yüklenmelidir.
 * fetch kullanılmaz; sayfa dosyadan (file://) açıldığında da çalışır.
 */
(function () {
    "use strict";

    var page = window.location.pathname.split('/').pop() || 'index.html';

    // Menüde karşılığı olmayan alt sayfalar hangi bölüme ait?
    var PARENT_PAGES = { 'urun-detay.html': 'menu.html' };
    var activePage = PARENT_PAGES[page] || page;

    var MENU = [
        { label: 'Ana Sayfa', href: 'index.html' },
        {
            label: 'Ürünlerimiz', href: 'menu.html', children: [
                { label: 'Sıcak Kahveler', href: 'menu.html#sicak' },
                { label: 'Soğuk Kahveler', href: 'menu.html#soguk' },
                { label: 'Çekirdek Kahveler', href: 'menu.html#cekirdek' },
                { label: 'Demleme Ekipmanları', href: 'menu.html#ekipman' }
            ]
        },
        { label: 'Hakkımızda', href: 'about.html' },
        { label: 'Misyon-Vizyon', href: 'about.html#misyon-vizyon' },
        {
            label: 'Birimlerimiz', href: 'service.html', children: [
                { label: 'Kavurma Atölyesi', href: 'service.html#kavurma' },
                { label: 'Barista Akademisi', href: 'service.html#akademi' },
                { label: 'Toptan Satış', href: 'service.html#toptan' }
            ]
        },
        { label: 'Duyurular', href: 'duyurular.html' },
        { label: 'İletişim', href: 'contact.html' }
    ];

    var FOOTER_LINKS = [
        { label: 'Hizmetlerimiz', href: 'service.html' },
        { label: 'Menü', href: 'menu.html' },
        { label: 'Rezervasyon', href: 'reservation.html' },
        { label: 'Duyurular', href: 'duyurular.html' },
        { label: 'İstatistikler', href: 'istatistik.html' },
        { label: 'Yönetim Paneli (Demo)', href: 'admin.html' }
    ];

    var SOCIAL = [
        { label: 'Instagram: @mucoffee', href: 'https://www.instagram.com/mucoffee', icon: 'fab fa-instagram' },
        // Font Awesome 5.10'da X logosu olmadığı için metin kullanılır
        { label: 'X: @mucoffee', href: 'https://x.com/mucoffee', text: '𝕏' },
        { label: 'LinkedIn: M&U Coffee', href: 'https://www.linkedin.com/company/mucoffee', icon: 'fab fa-linkedin-in' }
    ];

    // "about.html" ve "about.html#misyon-vizyon" ayrı ayrı işaretlenir
    function isActive(href) {
        var parts = href.split('#');
        if (parts[0] !== activePage) {
            return false;
        }
        if (activePage === 'about.html') {
            var onMission = window.location.hash === '#misyon-vizyon';
            return onMission === (parts[1] === 'misyon-vizyon');
        }
        return true;
    }

    function navItem(item) {
        if (!item.children) {
            return '<a href="' + item.href + '" class="nav-item nav-link' +
                (isActive(item.href) ? ' active' : '') + '">' + item.label + '</a>';
        }

        var parentActive = isActive(item.href);
        var dropdownId = item.href.split('.')[0] + '-alt-menu';
        var links = item.children.map(function (child) {
            var current = child.href === page + window.location.hash;
            return '<a href="' + child.href + '" class="dropdown-item' +
                (current ? ' active' : '') + '">' + child.label + '</a>';
        }).join('');

        return '<div class="nav-item dropdown">' +
            '<a href="' + item.href + '" class="nav-link d-inline-block pr-1' + (parentActive ? ' active' : '') +
            '">' + item.label + '</a>' +
            '<button type="button" class="nav-link dropdown-toggle d-inline-block border-0 bg-transparent pl-1" ' +
            'data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" aria-controls="' + dropdownId +
            '" aria-label="' + item.label + ' alt menüsü"></button>' +
            '<div class="dropdown-menu" id="' + dropdownId + '">' + links + '</div>' +
            '</div>';
    }

    function headerHtml() {
        return '<div class="container-fluid p-0 nav-bar" lang="tr">' +
            '<nav class="navbar navbar-expand-xl bg-none navbar-dark py-3">' +
            '<a href="index.html" class="navbar-brand px-xl-4 m-0">' +
            '<span class="brand-name">M&amp;U</span>' +
            '<span class="brand-sub">COFFEE</span>' +
            '</a>' +
            '<button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse" ' +
            'aria-controls="navbarCollapse" aria-expanded="false" aria-label="Menüyü aç/kapat">' +
            '<span class="navbar-toggler-icon"></span>' +
            '</button>' +
            '<div class="collapse navbar-collapse" id="navbarCollapse">' +
            '<div class="navbar-nav ml-auto py-3 px-3 py-xl-0">' + MENU.map(navItem).join('') + '</div>' +
            '</div>' +
            '</nav>' +
            '</div>';
    }

    // Yönetim panelinde değiştirilen iletişim bilgileri footer'a da yansır
    function contactInfo() {
        var info = {
            adres: 'Yahyakaptan Mah. Şehit Ali İhsan Çakmak Sok. No:24, İzmit / Kocaeli',
            telefon: '+90 (262) 311 45 60',
            email: ''
        };
        try {
            var saved = JSON.parse(window.localStorage.getItem('kahve_sayfalar')) || {};
            Object.keys(info).forEach(function (field) {
                if (typeof saved[field] === 'string' && saved[field].trim()) {
                    info[field] = saved[field];
                }
            });
            if (info.email === 'merhaba@vesperacoffee.com.tr') {
                info.email = '';
            }
        } catch (e) {
            return info;
        }
        return info;
    }

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return '&#' + c.charCodeAt(0) + ';';
        });
    }

    function footerHtml() {
        var info = contactInfo();
        var tel = info.telefon.replace(/[^\d+]/g, '');

        var quickLinks = FOOTER_LINKS.map(function (link) {
            return '<li class="mb-1"><a href="' + link.href + '">' + link.label + '</a></li>';
        }).join('');

        var social = SOCIAL.map(function (s) {
            return '<a class="btn btn-outline-light btn-lg-square social-link mr-2" href="' + s.href + '" ' +
                'target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '" title="' + s.label + '">' +
                (s.icon ? '<i class="' + s.icon + '" aria-hidden="true"></i>' : '<span aria-hidden="true">' + s.text + '</span>') +
                '</a>';
        }).join('');

        var email = info.email ? '<p class="m-0"><i class="fa fa-envelope mr-3" aria-hidden="true"></i>' +
            '<a href="mailto:' + escapeHtml(info.email) + '">' + escapeHtml(info.email) + '</a></p>' : '';

        return '<footer class="container-fluid footer mt-5 pt-5 px-0" lang="tr">' +
            '<div class="row mx-0 px-sm-3 px-lg-5">' +

            '<div class="col-lg-4 col-md-6 mb-5">' +
            '<div class="footer-brand mb-3">M&amp;U Coffee</div>' +
            '<p>M&amp;U Coffee, İzmit\'te nitelikli çekirdekleri küçük partiler hâlinde kavuran bir kahve kavurucusudur.</p>' +
            '<div class="d-flex">' + social + '</div>' +
            '</div>' +

            '<div class="col-lg-4 col-md-6 mb-5">' +
            '<h2 class="footer-title">İletişim</h2>' +
            '<p class="d-flex"><i class="fa fa-map-marker-alt mt-2 mr-3" aria-hidden="true"></i>' +
            '<span>' + escapeHtml(info.adres) + '</span></p>' +
            '<p><i class="fa fa-phone-alt mr-3" aria-hidden="true"></i><a href="tel:' + tel + '">' + escapeHtml(info.telefon) + '</a></p>' +
            email +
            '</div>' +

            '<div class="col-lg-4 col-md-12 mb-5">' +
            '<h2 class="footer-title">Hızlı Bağlantılar</h2>' +
            '<ul class="list-unstyled m-0">' + quickLinks + '</ul>' +
            '</div>' +

            '</div>' +
            '<div class="footer-bottom text-center py-4 px-3">' +
            '<p class="mb-1">&copy; ' + new Date().getFullYear() + ' M&amp;U Coffee. Tüm hakları saklıdır.</p>' +
            '<p class="mb-2">Site Tasarımı: Meryem Özübek &amp; Umut Kahyaoğlu</p>' +
            '<p class="m-0 footer-credit">Şablon: <a href="https://htmlcodex.com" target="_blank" rel="noopener noreferrer">HTML Codex</a></p>' +
            '</div>' +
            '</footer>';
    }

    function mount(id, html) {
        var placeholder = document.getElementById(id);
        if (placeholder) {
            placeholder.outerHTML = html;
        }
    }

    function renderHeader() {
        var current = document.querySelector('.nav-bar');
        if (current) {
            current.outerHTML = headerHtml();
        }
    }

    mount('site-header', headerHtml());
    mount('site-footer', footerHtml());

    // Yönetim paneli kaydettikten sonra footer'ı yeniler
    window.addEventListener('kahve:sayfalar', function () {
        var footer = document.querySelector('footer.footer');
        if (footer) {
            footer.outerHTML = footerHtml();
        }
    });

    // Aynı sayfada #bölüm bağlantısına tıklanınca aktif menü öğesi güncellensin
    window.addEventListener('hashchange', renderHeader);
})();
