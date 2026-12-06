(function () {
    "use strict";

    var form = document.getElementById('feedbackForm');
    if (!form) {
        return;
    }

    var status = document.getElementById('formStatus');
    var fields = {
        baslik: form.elements.baslik,
        email: form.elements.email,
        icerik: form.elements.icerik
    };

    var rules = {
        baslik: function (value) { return value.length > 0; },
        email: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value); },
        icerik: function (value) { return value.length >= 10; }
    };

    function validate(name) {
        var field = fields[name];
        var valid = rules[name](field.value.trim());
        field.classList.toggle('is-invalid', !valid);
        field.setAttribute('aria-invalid', String(!valid));
        return valid;
    }

    function showNotice(type, icon, text) {
        status.innerHTML = '';
        var notice = document.createElement('div');
        notice.className = 'form-notice form-notice-' + type;
        notice.setAttribute('role', type === 'error' ? 'alert' : 'status');

        var symbol = document.createElement('i');
        symbol.className = 'fa ' + icon;
        symbol.setAttribute('aria-hidden', 'true');

        var message = document.createElement('span');
        message.textContent = text;

        notice.appendChild(symbol);
        notice.appendChild(message);
        status.appendChild(notice);
        notice.scrollIntoView({ block: 'nearest' });
    }

    Object.keys(fields).forEach(function (name) {
        fields[name].addEventListener('input', function () {
            if (fields[name].classList.contains('is-invalid')) {
                validate(name);
            }
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        status.innerHTML = '';

        var invalid = Object.keys(fields).filter(function (name) {
            return !validate(name);
        });
        if (invalid.length) {
            fields[invalid[0]].focus();
            return;
        }

        var saved = window.KahveData.addMessage({
            id: Date.now(),
            baslik: fields.baslik.value.trim(),
            email: fields.email.value.trim(),
            icerik: fields.icerik.value.trim(),
            tarih: new Date().toISOString()
        });

        if (!saved) {
            showNotice('error', 'fa-exclamation-circle',
                'Mesajınız kaydedilemedi. Tarayıcınızın depolama iznini kontrol edip tekrar deneyin.');
            return;
        }

        form.reset();
        showNotice('success', 'fa-check-circle',
            'Mesajınız müşteri ilişkileri temsilcimize iletilmek üzere demo yönetim paneline kaydedildi. Teşekkür ederiz.');
    });
})();
