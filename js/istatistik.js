(function () {
    "use strict";

    var Data = window.KahveData;

    // Örnek sektör verileri (gerçek ölçüm değildir)
    var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var KAVRUM_KG = [620, 640, 690, 710, 680, 610, 590, 630, 720, 790, 860, 940];
    var YILLAR = ['2021', '2022', '2023', '2024', '2025'];
    var MEMNUNIYET = [86, 88, 89, 92, 94];
    var SUBE_SAYISI = [1, 1, 2, 2, 3];
    var KURUMSAL_ORTAK = 48;

    // Her kategori kendi rengini korur (renk körlüğüne karşı doğrulanmış üçlü)
    var KATEGORI_RENKLERI = { cekirdek: '#9C5A2B', ekipman: '#0F7C9C', soguk: '#D09A12' };
    var ANA_RENK = '#9C5A2B';
    var YUZEY_RENGI = '#FBF9F5';
    var IZGARA_RENGI = '#E6DACA';

    var charts = {};
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function byId(id) {
        return document.getElementById(id);
    }

    function format(value) {
        return Number(value).toLocaleString('tr-TR', { maximumFractionDigits: 0 });
    }

    function countUp(id, target) {
        var element = byId(id);
        var duration = 1200;
        var start = null;
        var done = false;

        function finish() {
            done = true;
            element.textContent = format(target);
        }

        if (reduceMotion || !window.requestAnimationFrame) {
            finish();
            return;
        }

        function step(time) {
            if (done) {
                return;
            }
            if (start === null) {
                start = time;
            }
            var progress = Math.min(1, (time - start) / duration);
            element.textContent = format(target * (1 - Math.pow(1 - progress, 3)));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                finish();
            }
        }

        window.requestAnimationFrame(step);
        // Arka plan sekmesinde animasyon durursa son değer yine de yazılır
        window.setTimeout(finish, duration + 300);
    }

    function fillTable(id, headings, rows) {
        var table = byId(id);
        table.textContent = '';

        function addRow(parent, cells, tag) {
            var row = document.createElement('tr');
            cells.forEach(function (text) {
                var cell = document.createElement(tag);
                cell.textContent = text;
                row.appendChild(cell);
            });
            parent.appendChild(row);
        }

        var head = table.createTHead();
        addRow(head, headings, 'th');
        var body = table.createTBody();
        rows.forEach(function (cells) {
            addRow(body, cells, 'td');
        });
    }

    function productSummary() {
        var products = Data.getUrunler();
        return Object.keys(Data.KATEGORILER).map(function (key) {
            var items = products.filter(function (product) {
                return product.kategori === key;
            });
            var total = items.reduce(function (sum, product) {
                return sum + (Number(product.fiyat) || 0);
            }, 0);
            return {
                key: key,
                label: Data.KATEGORILER[key],
                count: items.length,
                average: items.length ? Math.round(total / items.length) : 0
            };
        });
    }

    function toggleEmpty(canvasId, empty) {
        var canvas = byId(canvasId);
        canvas.classList.toggle('d-none', empty);
        canvas.parentNode.querySelector('.chart-empty').classList.toggle('d-none', !empty);
    }

    // Grafik varsa verisini günceller, yoksa oluşturur
    function draw(canvasId, config) {
        if (!window.Chart) {
            return;
        }
        if (charts[canvasId]) {
            charts[canvasId].data = config.data;
            charts[canvasId].update();
            return;
        }
        charts[canvasId] = new window.Chart(byId(canvasId), config);
    }

    function axisOptions(options) {
        var settings = options || {};
        return {
            x: { grid: { display: false } },
            y: {
                beginAtZero: settings.beginAtZero !== false,
                min: settings.min,
                max: settings.max,
                grid: { color: IZGARA_RENGI },
                ticks: { precision: 0 }
            }
        };
    }

    function barDataset(label, values, colors) {
        return {
            label: label,
            data: values,
            backgroundColor: colors,
            borderRadius: 4,
            maxBarThickness: 48
        };
    }

    function baseOptions(extra) {
        var options = {
            responsive: true,
            maintainAspectRatio: false,
            animation: reduceMotion ? false : { duration: 900 },
            plugins: { legend: { display: false } }
        };
        Object.keys(extra || {}).forEach(function (key) {
            options[key] = extra[key];
        });
        return options;
    }

    function renderLive() {
        var summary = productSummary();
        var total = summary.reduce(function (sum, item) {
            return sum + item.count;
        }, 0);
        var colors = summary.map(function (item) {
            return KATEGORI_RENKLERI[item.key];
        });

        fillTable('kategoriTablo', ['Kategori', 'Ürün sayısı'], summary.map(function (item) {
            return [item.label, format(item.count)];
        }));
        fillTable('fiyatTablo', ['Kategori', 'Ortalama fiyat'], summary.map(function (item) {
            return [item.label, item.count ? format(item.average) + ' TL' : '-'];
        }));
        toggleEmpty('kategoriChart', !total);
        toggleEmpty('fiyatChart', !total);

        draw('kategoriChart', {
            type: 'doughnut',
            data: {
                labels: summary.map(function (item) {
                    return item.label + ' (' + item.count + ')';
                }),
                datasets: [{
                    label: 'Ürün sayısı',
                    data: summary.map(function (item) {
                        return item.count;
                    }),
                    backgroundColor: colors,
                    borderColor: YUZEY_RENGI,
                    borderWidth: 2
                }]
            },
            options: baseOptions({
                cutout: '62%',
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 14, padding: 16 } } }
            })
        });

        draw('fiyatChart', {
            type: 'bar',
            data: {
                labels: summary.map(function (item) {
                    return item.label;
                }),
                datasets: [barDataset('Ortalama fiyat (TL)', summary.map(function (item) {
                    return item.average;
                }), colors)]
            },
            options: baseOptions({ scales: axisOptions() })
        });
    }

    function renderSector() {
        fillTable('kavrumTablo', ['Ay', 'Kavrum (kg)'], AYLAR.map(function (month, i) {
            return [month, format(KAVRUM_KG[i])];
        }));
        fillTable('memnuniyetTablo', ['Yıl', 'Memnuniyet'], YILLAR.map(function (year, i) {
            return [year, '%' + MEMNUNIYET[i]];
        }));
        fillTable('subeTablo', ['Yıl', 'Şube sayısı'], YILLAR.map(function (year, i) {
            return [year, String(SUBE_SAYISI[i])];
        }));

        draw('kavrumChart', {
            type: 'bar',
            data: { labels: AYLAR, datasets: [barDataset('Kavrum (kg)', KAVRUM_KG, ANA_RENK)] },
            options: baseOptions({ scales: axisOptions() })
        });

        draw('memnuniyetChart', {
            type: 'line',
            data: {
                labels: YILLAR,
                datasets: [{
                    label: 'Memnuniyet (%)',
                    data: MEMNUNIYET,
                    borderColor: ANA_RENK,
                    backgroundColor: ANA_RENK,
                    borderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.25
                }]
            },
            options: baseOptions({
                interaction: { mode: 'index', intersect: false },
                scales: axisOptions({ beginAtZero: false, min: 80, max: 100 })
            })
        });

        // Farklı ölçekte olduğu için şube sayısı ikinci eksen yerine ayrı grafiktedir
        draw('subeChart', {
            type: 'bar',
            data: { labels: YILLAR, datasets: [barDataset('Şube sayısı', SUBE_SAYISI, ANA_RENK)] },
            options: baseOptions({ scales: axisOptions() })
        });
    }

    function beanCount() {
        return Data.getUrunler().filter(function (product) {
            return product.kategori === 'cekirdek';
        }).length;
    }

    if (window.Chart) {
        window.Chart.defaults.font.family = "'Inter', sans-serif";
        window.Chart.defaults.color = '#514640';
    } else {
        byId('chartError').classList.remove('d-none');
        Array.prototype.forEach.call(document.querySelectorAll('.chart-box'), function (box) {
            box.classList.add('d-none');
        });
        Array.prototype.forEach.call(document.querySelectorAll('.chart-data'), function (details) {
            details.open = true;
        });
    }

    countUp('statKavrum', KAVRUM_KG.reduce(function (sum, kg) {
        return sum + kg;
    }, 0));
    countUp('statCesit', beanCount());
    countUp('statOrtak', KURUMSAL_ORTAK);
    countUp('statMemnuniyet', MEMNUNIYET[MEMNUNIYET.length - 1]);
    renderSector();
    renderLive();

    // Başka sekmede ürünler değişirse canlı grafikler yenilenir
    window.addEventListener('storage', function () {
        byId('statCesit').textContent = format(beanCount());
        renderLive();
    });
})();
