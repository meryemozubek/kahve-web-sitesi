(function ($) {
    "use strict";

    var Data = window.KahveData;
    var MAX_FILE_SIZE = 5 * 1024 * 1024;
    var MAX_IMAGE_SIDE = 900;
    var SAVE_ERROR = 'Kaydedilemedi. Tarayıcı depolaması dolu veya kapalı olabilir.';

    function byId(id) {
        return document.getElementById(id);
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    }

    function notify(text, type) {
        var isError = type === 'error';
        var toast = el('div', 'form-notice admin-toast form-notice-' + (isError ? 'error' : 'success'));
        toast.setAttribute('role', isError ? 'alert' : 'status');
        var icon = el('i', 'fa ' + (isError ? 'fa-exclamation-circle' : 'fa-check-circle'));
        icon.setAttribute('aria-hidden', 'true');
        toast.appendChild(icon);
        toast.appendChild(el('span', '', text));
        byId('toastStack').appendChild(toast);
        window.setTimeout(function () {
            toast.remove();
        }, isError ? 7000 : 4000);
    }

    var pendingAction = null;

    function askConfirm(text, action) {
        pendingAction = action;
        byId('confirmText').textContent = text;
        $('#confirmModal').modal('show');
    }

    byId('confirmButton').addEventListener('click', function () {
        var action = pendingAction;
        pendingAction = null;
        $('#confirmModal').modal('hide');
        if (action) {
            action();
        }
    });

    function actionButton(label, style, onClick) {
        var button = el('button', 'btn btn-sm ' + style, label);
        button.type = 'button';
        button.addEventListener('click', onClick);
        return button;
    }

    function formatDate(value, withTime) {
        var date = new Date(String(value).length === 10 ? value + 'T00:00:00' : value);
        if (isNaN(date.getTime())) {
            return '-';
        }
        var options = { day: '2-digit', month: 'long', year: 'numeric' };
        if (withTime) {
            options.hour = '2-digit';
            options.minute = '2-digit';
        }
        return date.toLocaleString('tr-TR', options);
    }

    function today() {
        var now = new Date();
        return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }

    function without(list, id) {
        return list.filter(function (item) {
            return item.id !== id;
        });
    }

    function removeRecord(label, id, getList, saveList, editor) {
        askConfirm('“' + label + '” kaydı silinsin mi? Bu işlem geri alınamaz.', function () {
            if (!saveList(without(getList(), id))) {
                notify(SAVE_ERROR, 'error');
                return;
            }
            if (editor) {
                editor.forget(id);
            }
            renderAll();
            notify('Kayıt silindi.');
        });
    }

    /* ---------- Listeler ---------- */

    function emptyItem(text) {
        return el('li', 'admin-card text-center', text);
    }

    function listItem(image, title, meta, text, onEdit, onDelete) {
        var item = el('li', 'admin-card admin-item');
        if (image) {
            var img = el('img', 'admin-thumb');
            img.src = image;
            img.alt = '';
            item.appendChild(img);
        }
        var body = el('div', 'admin-item-body');
        body.appendChild(el('h3', 'h5 mb-1', title));
        body.appendChild(el('div', 'small text-primary mb-1', meta));
        body.appendChild(el('p', 'small mb-2 admin-clamp', text));
        var edit = actionButton('Düzenle', 'btn-outline-primary mr-2', onEdit);
        edit.setAttribute('aria-label', title + ' kaydını düzenle');
        body.appendChild(edit);
        var button = actionButton('Sil', 'btn-outline-danger', onDelete);
        button.setAttribute('aria-label', title + ' kaydını sil');
        body.appendChild(button);
        item.appendChild(body);
        return item;
    }

    function renderDuyurular() {
        var list = Data.getDuyurular();
        var container = byId('duyuruListesi');
        container.textContent = '';
        byId('countDuyurular').textContent = list.length;

        if (!list.length) {
            container.appendChild(emptyItem('Henüz duyuru yok.'));
        }
        list.forEach(function (duyuru) {
            var meta = [formatDate(duyuru.tarih)];
            if (duyuru.pdfAdi) {
                meta.push('PDF: ' + duyuru.pdfAdi);
            }
            if (duyuru.wordAdi) {
                meta.push('Word: ' + duyuru.wordAdi);
            }
            container.appendChild(listItem(duyuru.gorsel, duyuru.baslik, meta.join(' · '), duyuru.icerik, function () {
                duyuruEditor.edit(duyuru);
            }, function () {
                removeRecord(duyuru.baslik, duyuru.id, Data.getDuyurular, Data.saveDuyurular, duyuruEditor);
            }));
        });
    }

    function renderUrunler() {
        var list = Data.getUrunler();
        var container = byId('urunListesi');
        container.textContent = '';
        byId('countUrunler').textContent = list.length;

        if (!list.length) {
            container.appendChild(emptyItem('Henüz ürün yok.'));
        }
        list.forEach(function (urun) {
            var meta = (Data.KATEGORILER[urun.kategori] || urun.kategori) + ' · ' +
                Number(urun.fiyat).toLocaleString('tr-TR') + ' TL';
            container.appendChild(listItem(urun.gorsel, urun.ad, meta, urun.aciklama, function () {
                urunEditor.edit(urun);
            }, function () {
                removeRecord(urun.ad, urun.id, Data.getUrunler, Data.saveUrunler, urunEditor);
            }));
        });
    }

    function toggleRead(id) {
        var list = Data.getMesajlar();
        list.forEach(function (message) {
            if (message.id === id) {
                message.okundu = !message.okundu;
            }
        });
        if (!Data.saveMesajlar(list)) {
            notify(SAVE_ERROR, 'error');
            return;
        }
        renderMesajlar();
        notify('Mesaj durumu güncellendi.');
    }

    function renderMesajlar() {
        var list = Data.getMesajlar().sort(function (a, b) {
            return String(b.tarih).localeCompare(String(a.tarih));
        });
        var body = byId('mesajListesi');
        body.textContent = '';
        byId('countMesajlar').textContent = list.filter(function (m) {
            return !m.okundu;
        }).length;

        if (!list.length) {
            var emptyRow = el('tr');
            var cell = el('td', 'text-center py-4', 'Henüz mesaj yok. İletişim sayfasındaki formdan gönderilen mesajlar burada görünür.');
            cell.colSpan = 5;
            emptyRow.appendChild(cell);
            body.appendChild(emptyRow);
            return;
        }

        list.forEach(function (message) {
            var row = el('tr', message.okundu ? '' : 'message-unread');

            var statusCell = el('td');
            statusCell.appendChild(el('span', 'badge ' + (message.okundu ? 'badge-light border' : 'badge-primary'),
                message.okundu ? 'Okundu' : 'Yeni'));
            row.appendChild(statusCell);
            row.appendChild(el('td', 'small', formatDate(message.tarih, true)));
            row.appendChild(el('td', 'small text-break', message.email));

            var content = el('td', 'message-content');
            content.appendChild(el('strong', 'd-block', message.baslik));
            content.appendChild(el('span', 'small', message.icerik));
            row.appendChild(content);

            var actions = el('td', 'text-nowrap');
            actions.appendChild(actionButton(message.okundu ? 'Okunmadı yap' : 'Okundu yap', 'btn-outline-secondary mr-2', function () {
                toggleRead(message.id);
            }));
            actions.appendChild(actionButton('Sil', 'btn-outline-danger', function () {
                removeRecord(message.baslik, message.id, Data.getMesajlar, Data.saveMesajlar);
            }));
            row.appendChild(actions);
            body.appendChild(row);
        });
    }

    function renderAll() {
        renderDuyurular();
        renderUrunler();
        renderMesajlar();
    }

    /* ---------- Doğrulama ve dosyalar ---------- */

    function markField(field, valid) {
        field.classList.toggle('is-invalid', !valid);
        field.setAttribute('aria-invalid', String(!valid));
        if (field.name === 'sutDurumu') {
            byId('urunSutUyari').hidden = valid;
        }
    }

    // Yalnızca boşluktan oluşan metinler de geçersiz sayılır
    function validateForm(form) {
        var firstInvalid = null;
        Array.prototype.forEach.call(form.querySelectorAll('[required], input[type="email"]'), function (field) {
            var value = field.value.trim();
            var valid = value === '' ? !field.required : field.checkValidity();
            if (valid && value && field.type === 'email') {
                valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
            }
            if (valid && field.type === 'tel') {
                valid = /^\+?[\d\s()-]{7,}$/.test(value);
            }
            markField(field, valid);
            if (!valid && !firstInvalid) {
                firstInvalid = field;
            }
        });
        if (firstInvalid) {
            firstInvalid.focus();
        }
        return !firstInvalid;
    }

    function checkFile(input, extensions) {
        var file = input.files[0];
        if (!file) {
            return true;
        }
        var extension = file.name.split('.').pop().toLowerCase();
        var problem = '';
        if (extensions.indexOf(extension) === -1) {
            problem = 'Geçersiz dosya türü. İzin verilenler: ' + extensions.join(', ');
        } else if (file.size > MAX_FILE_SIZE) {
            problem = '“' + file.name + '” 5 MB sınırını aşıyor.';
        }
        if (problem) {
            input.value = '';
            notify(problem, 'error');
            return false;
        }
        return true;
    }

    // Görseli küçültüp JPEG veri adresine çevirir (localStorage kotasını korur)
    function resizeImage(file) {
        return new Promise(function (resolve, reject) {
            var url = URL.createObjectURL(file);
            var image = new Image();
            image.onload = function () {
                var scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(image.width, image.height));
                var canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(image.width * scale));
                canvas.height = Math.max(1, Math.round(image.height * scale));
                var context = canvas.getContext('2d');
                context.fillStyle = '#ffffff';
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                URL.revokeObjectURL(url);
                resolve(canvas.toDataURL('image/jpeg', 0.78));
            };
            image.onerror = function () {
                URL.revokeObjectURL(url);
                reject(new Error('image'));
            };
            image.src = url;
        });
    }

    function imageField(inputId, previewId) {
        var input = byId(inputId);
        var preview = byId(previewId);
        var current = Promise.resolve('');
        var selection = 0;
        // Düzenlenen kaydın mevcut görseli
        var saved = '';

        function show(src) {
            if (src) {
                preview.src = src;
            } else {
                preview.removeAttribute('src');
            }
            preview.classList.toggle('d-none', !src);
        }

        function clear() {
            selection += 1;
            current = Promise.resolve('');
            show(saved);
        }

        input.addEventListener('change', function () {
            clear();
            if (!input.files[0] || !checkFile(input, ['jpg', 'jpeg', 'png', 'webp'])) {
                return;
            }
            var ticket = selection;
            current = resizeImage(input.files[0]).then(function (dataUrl) {
                if (ticket === selection) {
                    show(dataUrl);
                    markField(input, true);
                }
                return dataUrl;
            }).catch(function () {
                if (ticket === selection) {
                    input.value = '';
                    notify('Görsel okunamadı. Başka bir dosya seçin.', 'error');
                }
                return '';
            });
        });

        return {
            value: function () {
                return current;
            },
            setSaved: function (src) {
                saved = src || '';
                clear();
            }
        };
    }

    function fileName(input) {
        return input.files[0] ? input.files[0].name : '';
    }

    /* ---------- Formlar ---------- */

    var duyuruForm = byId('duyuruForm');
    var urunForm = byId('urunForm');
    var duyuruImage = imageField('duyuruGorsel', 'duyuruOnizleme');
    var urunImage = imageField('urunGorsel', 'urunOnizleme');
    var sutAlani = byId('urunSutAlani');

    function icecekKategorisi(kategori) {
        return kategori === 'sicak' || kategori === 'soguk';
    }

    function sutAlaniGuncelle() {
        var gorunur = icecekKategorisi(urunForm.elements.kategori.value);
        sutAlani.hidden = !gorunur;
        Array.prototype.forEach.call(urunForm.elements.sutDurumu, function (secenek) {
            secenek.disabled = !gorunur;
            secenek.required = gorunur;
            markField(secenek, true);
        });
    }

    urunForm.elements.kategori.addEventListener('change', sutAlaniGuncelle);
    sutAlani.addEventListener('change', function () {
        Array.prototype.forEach.call(urunForm.elements.sutDurumu, function (secenek) {
            markField(secenek, true);
        });
    });

    byId('duyuruPdf').addEventListener('change', function () {
        checkFile(this, ['pdf']);
    });
    byId('duyuruWord').addEventListener('change', function () {
        checkFile(this, ['doc', 'docx']);
    });

    // Aynı form hem yeni kayıt ekler hem de seçilen kaydı günceller
    function recordEditor(config) {
        var form = config.form;
        var image = config.image;
        var submit = form.querySelector('[type="submit"]');
        var cancel = form.querySelector('[data-cancel]');
        var title = form.querySelector('[data-form-title]');
        var addTitle = title.textContent;
        var addLabel = submit.textContent;
        var imageRequired = form.elements.gorsel.required;
        var editing = null;

        function setMode(record) {
            editing = record;
            form.reset();
            Array.prototype.forEach.call(form.querySelectorAll('.is-invalid'), function (field) {
                markField(field, true);
            });
            title.textContent = record ? config.editTitle : addTitle;
            submit.textContent = record ? 'Güncelle' : addLabel;
            cancel.classList.toggle('d-none', !record);
            form.classList.toggle('is-editing', !!record);
            // Mevcut görseli olan kayıtta yeni görsel seçmek zorunlu değildir
            form.elements.gorsel.required = imageRequired && !(record && record.gorsel);
            image.setSaved(record ? record.gorsel : '');
            config.fill(form.elements, record);
        }

        cancel.addEventListener('click', function () {
            setMode(null);
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (submit.disabled || !validateForm(form)) {
                return;
            }
            var target = editing;
            submit.disabled = true;
            image.value().then(function (gorsel) {
                submit.disabled = false;
                // Okuma sürerken başka bir kayda geçildiyse işlem iptal edilir
                if (target !== editing) {
                    return;
                }
                // Görsel zorunluysa ve okunamadıysa kayıt yapılmaz
                if (form.elements.gorsel.required && !gorsel) {
                    markField(form.elements.gorsel, false);
                    return;
                }
                var list = config.getList();
                var record = config.build(form.elements, gorsel, target);
                if (target) {
                    var index = list.map(function (item) {
                        return item.id;
                    }).indexOf(target.id);
                    if (index === -1) {
                        setMode(null);
                        renderAll();
                        notify('Düzenlenen kayıt artık bulunamıyor.', 'error');
                        return;
                    }
                    list[index] = record;
                } else {
                    list.unshift(record);
                }
                if (!config.saveList(list)) {
                    notify(SAVE_ERROR, 'error');
                    return;
                }
                setMode(null);
                renderAll();
                notify(target ? config.updated : config.added);
            });
        });

        return {
            edit: function (record) {
                setMode(record);
                form.scrollIntoView({ block: 'start' });
                form.querySelector('input').focus({ preventScroll: true });
            },
            reset: function () {
                setMode(null);
            },
            // Silinen kayıt formda açıksa form yeni kayıt moduna döner
            forget: function (id) {
                if (editing && editing.id === id) {
                    setMode(null);
                }
            }
        };
    }

    function showCurrentFile(boxId, name) {
        var box = byId(boxId);
        box.classList.toggle('d-none', !name);
        box.querySelector('[data-file-name]').textContent = name || '';
    }

    // Yeni dosya seçilirse onun adı, "kaldır" işaretliyse boş, aksi halde eski ad
    function keptFile(input, removeBox, oldName) {
        return fileName(input) || (removeBox.checked ? '' : oldName || '');
    }

    var duyuruEditor = recordEditor({
        form: duyuruForm,
        image: duyuruImage,
        getList: Data.getDuyurular,
        saveList: Data.saveDuyurular,
        editTitle: 'Duyuruyu Düzenle',
        added: 'Duyuru eklendi.',
        updated: 'Duyuru güncellendi.',
        fill: function (fields, record) {
            fields.tarih.value = record ? record.tarih || '' : today();
            if (record) {
                fields.baslik.value = record.baslik || '';
                fields.icerik.value = record.icerik || '';
            }
            byId('duyuruGorselKaldirKutu').classList.toggle('d-none', !(record && record.gorsel));
            showCurrentFile('duyuruPdfMevcut', record && record.pdfAdi);
            showCurrentFile('duyuruWordMevcut', record && record.wordAdi);
        },
        build: function (fields, gorsel, old) {
            var previous = old || {};
            return {
                id: old ? old.id : Date.now(),
                baslik: fields.baslik.value.trim(),
                icerik: fields.icerik.value.trim(),
                tarih: fields.tarih.value,
                gorsel: gorsel || (fields.gorselKaldir.checked ? '' : previous.gorsel || ''),
                pdfAdi: keptFile(fields.pdf, fields.pdfKaldir, previous.pdfAdi),
                wordAdi: keptFile(fields.word, fields.wordKaldir, previous.wordAdi)
            };
        }
    });

    var urunEditor = recordEditor({
        form: urunForm,
        image: urunImage,
        getList: Data.getUrunler,
        saveList: Data.saveUrunler,
        editTitle: 'Ürünü Düzenle',
        added: 'Ürün eklendi.',
        updated: 'Ürün güncellendi.',
        fill: function (fields, record) {
            if (!record) {
                sutAlaniGuncelle();
                return;
            }
            fields.ad.value = record.ad || '';
            fields.kategori.value = record.kategori || '';
            fields.fiyat.value = record.fiyat;
            fields.aciklama.value = record.aciklama || '';
            var ozellikler = [].concat(record.ozellikler || []);
            sutAlaniGuncelle();
            if (icecekKategorisi(fields.kategori.value)) {
                var sutDurumu = Data.getSutDurumu(ozellikler);
                Array.prototype.forEach.call(fields.sutDurumu, function (secenek) {
                    secenek.checked = secenek.value === sutDurumu;
                });
                ozellikler = ozellikler.filter(function (ozellik) { return !Data.sutEtiketi(ozellik); });
            }
            fields.ozellikler.value = ozellikler.join('\n');
        },
        build: function (fields, gorsel, old) {
            var ozellikler = fields.ozellikler.value.split('\n').map(function (line) {
                return line.trim();
            }).filter(Boolean);
            if (icecekKategorisi(fields.kategori.value)) {
                ozellikler = ozellikler.filter(function (ozellik) { return !Data.sutEtiketi(ozellik); });
                ozellikler.push(fields.sutDurumu.value);
            }

            return {
                id: old ? old.id : Date.now(),
                ad: fields.ad.value.trim(),
                kategori: fields.kategori.value,
                fiyat: Number(fields.fiyat.value),
                aciklama: fields.aciklama.value.trim(),
                ozellikler: ozellikler,
                gorsel: gorsel || (old ? old.gorsel : ''),
                tarih: old ? old.tarih : today()
            };
        }
    });

    // Başka sekmede gönderilen mesajlar listeye yansır
    window.addEventListener('storage', renderAll);

    Object.keys(Data.KATEGORILER).forEach(function (key) {
        var option = el('option', '', Data.KATEGORILER[key]);
        option.value = key;
        byId('urunKategori').appendChild(option);
    });

    duyuruEditor.reset();
    urunEditor.reset();
    renderAll();
})(jQuery);
