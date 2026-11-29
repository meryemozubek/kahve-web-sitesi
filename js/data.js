window.KahveData = (function () {
    "use strict";

    var KEYS = {
        urunler: 'kahve_urunler',
        duyurular: 'kahve_duyurular',
        sayfalar: 'kahve_sayfalar',
        mesajlar: 'kahve_mesajlar'
    };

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

    function addMessage(message) {
        var list = read(KEYS.mesajlar, []);
        if (!Array.isArray(list)) {
            list = [];
        }
        list.push(message);
        return write(KEYS.mesajlar, list);
    }

    return {
        KEYS: KEYS,
        read: read,
        write: write,
        addMessage: addMessage
    };
})();
