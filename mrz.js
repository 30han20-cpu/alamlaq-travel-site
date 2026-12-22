/* قراءة بيانات الجواز من الـMRZ — كل الحساب في المتصفح، مفيش أي إرسال لأي سيرفر */
(function () {
  'use strict';

  var OCR_BASE = '/assets/vendor/tesseract/';

  var COUNTRY = {
    EGY:'EGYPT', SAU:'SAUDI ARABIA', ARE:'UNITED ARAB EMIRATES', KWT:'KUWAIT', QAT:'QATAR', BHR:'BAHRAIN',
    OMN:'OMAN', JOR:'JORDAN', LBN:'LEBANON', SYR:'SYRIA', IRQ:'IRAQ', PSE:'PALESTINE', YEM:'YEMEN',
    SDN:'SUDAN', LBY:'LIBYA', TUN:'TUNISIA', DZA:'ALGERIA', MAR:'MOROCCO', TUR:'TURKEY', IRN:'IRAN',
    GBR:'UNITED KINGDOM', USA:'UNITED STATES', FRA:'FRANCE', DEU:'GERMANY', ITA:'ITALY', ESP:'SPAIN',
    NLD:'NETHERLANDS', BEL:'BELGIUM', CHE:'SWITZERLAND', AUT:'AUSTRIA', SWE:'SWEDEN', NOR:'NORWAY',
    DNK:'DENMARK', FIN:'FINLAND', POL:'POLAND', PRT:'PORTUGAL', GRC:'GREECE', CZE:'CZECHIA',
    RUS:'RUSSIA', UKR:'UKRAINE', CHN:'CHINA', IND:'INDIA', PAK:'PAKISTAN', PHL:'PHILIPPINES',
    IDN:'INDONESIA', NGA:'NIGERIA', ZAF:'SOUTH AFRICA', CAN:'CANADA', AUS:'AUSTRALIA', IRL:'IRELAND'
  };

  function cd(s) { // check digit per ICAO 9303
    var w = [7, 3, 1], sum = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i), v;
      if (c >= '0' && c <= '9') v = c.charCodeAt(0) - 48;
      else if (c >= 'A' && c <= 'Z') v = c.charCodeAt(0) - 55;
      else if (c === '<') v = 0;
      else return -1;
      sum += v * w[i % 3];
    }
    return sum % 10;
  }

  function ymd(s) {
    if (!/^\d{6}$/.test(s)) return '';
    var yy = parseInt(s.slice(0, 2), 10), mm = s.slice(2, 4), dd = s.slice(4, 6);
    var now = new Date().getFullYear() % 100;
    var year = yy <= now + 10 ? 2000 + yy : 1900 + yy; // تواريخ الميلاد/الانتهاء القريبة
    return dd + '/' + mm + '/' + year;
  }

  function ymdBirth(s) {
    if (!/^\d{6}$/.test(s)) return '';
    var yy = parseInt(s.slice(0, 2), 10);
    var year = yy > new Date().getFullYear() % 100 ? 1900 + yy : 2000 + yy;
    return s.slice(4, 6) + '/' + s.slice(2, 4) + '/' + year;
  }

  // ترجع {ok:true, data:{...}} أو {ok:false, reason:'...'}
  function parseLines(l1, l2) {
    l1 = (l1 + '                                                                        ').slice(0, 44);
    l2 = (l2 + '                                                                        ').slice(0, 44);
    if (!/^[PIV]/.test(l1)) return { ok: false, reason: 'type' };
    var raw5 = l1.slice(5);
    var sep = raw5.indexOf('<<');
    var surname = sep >= 0 ? raw5.slice(0, sep).replace(/</g, ' ').trim() : raw5.replace(/</g, ' ').trim();
    var given = sep >= 0 ? raw5.slice(sep + 2).replace(/</g, ' ').replace(/\s+/g, ' ').trim() : '';

    var docNo = l2.slice(0, 9).replace(/</g, '');
    var nat = l2.slice(10, 13).replace(/</g, '');
    var dob = l2.slice(13, 19);
    var sex = l2.charAt(20);
    var exp = l2.slice(21, 27);

    var checks = {
      doc: cd(l2.slice(0, 9)) === parseInt(l2.charAt(9), 10),
      dob: cd(dob) === parseInt(l2.charAt(19), 10),
      exp: cd(exp) === parseInt(l2.charAt(27), 10)
    };
    var good = (checks.doc ? 1 : 0) + (checks.dob ? 1 : 0) + (checks.exp ? 1 : 0);
    if (good < 2) return { ok: false, reason: 'checksum', checks: checks };
    if (!surname && !given) return { ok: false, reason: 'names' };
    if (!/^\d{6}$/.test(dob) || !/^\d{6}$/.test(exp)) return { ok: false, reason: 'dates' };
    if (!/^[MFX<]$/.test(sex)) return { ok: false, reason: 'sex' };

    return {
      ok: true,
      checks: checks,
      data: {
        surname: surname,
        first_names: given,
        doc_number: docNo,
        nationality: COUNTRY[nat] || nat,
        dob: ymdBirth(dob),
        valid_until: ymd(exp),
        sex: sex === 'M' ? 'Male' : (sex === 'F' ? 'Female' : ''),
        doc_type: l1.charAt(0) === 'P' ? 'Ordinary passport' : 'Other'
      }
    };
  }

  // تجميع السطور: سطر أول لازم يبدأ بـP/I/V وفيه <<، وسطر تاني فيه رقم الوثيقة + رقم تحقّق في المكان 9
  function normLines(text) {
    return String(text || '').toUpperCase().split(/\r?\n/)
      .map(function (l) { return l.replace(/[^A-Z0-9<]/g, ''); })
      .filter(function (l) { return l.length >= 25; });
  }

  function repair(s) {
    return s.replace(/O/g, '0').replace(/[IL]/g, '1').replace(/S/g, '5').replace(/B/g, '8');
  }

  // قراءة السطر التاني لوحده (رقم الجواز والجنسية والتواريخ والجنس) — من غير الاسم
  function parseSecondLine(l2) {
    l2 = (l2 + '                                                                        ').slice(0, 44);
    if (!/^[A-Z0-9<]{9}\d/.test(l2)) return { ok: false };
    var checks = {
      doc: cd(l2.slice(0, 9)) === parseInt(l2.charAt(9), 10),
      dob: cd(l2.slice(13, 19)) === parseInt(l2.charAt(19), 10),
      exp: cd(l2.slice(21, 27)) === parseInt(l2.charAt(27), 10)
    };
    var good = (checks.doc ? 1 : 0) + (checks.dob ? 1 : 0) + (checks.exp ? 1 : 0);
    if (good < 2) return { ok: false };
    var nat = l2.slice(10, 13).replace(/</g, '');
    return {
      ok: true, partial: true, checks: checks,
      data: {
        surname: '', first_names: '',
        doc_number: l2.slice(0, 9).replace(/</g, ''),
        nationality: COUNTRY[nat] || nat,
        dob: ymdBirth(l2.slice(13, 19)),
        valid_until: ymd(l2.slice(21, 27)),
        sex: l2.charAt(20) === 'M' ? 'Male' : (l2.charAt(20) === 'F' ? 'Female' : ''),
        doc_type: ''
      }
    };
  }

  function parseMRZ(text) {
    if (!text) return { ok: false, reason: 'empty' };
    var lines = normLines(text);
    if (!lines.length) return { ok: false, reason: 'lines' };
    var firsts = [], seconds = [];
    lines.forEach(function (line) {
      for (var i = 0; i < line.length; i++) {
        var rest = line.slice(i);
        if (rest.charAt(0) === 'P' && rest.length >= 25 && rest.indexOf('<<') >= 0 && rest.indexOf('<<') < 44) {
          firsts.push(rest.slice(0, 44));
        }
        if (/^[A-Z0-9<]{9}\d/.test(rest) && rest.length >= 30) {
          seconds.push(rest.slice(0, 44));
        }
      }
    });
    var combos = [];
    firsts.forEach(function (a) { seconds.forEach(function (b) { combos.push([a, b]); }); });
    for (var i = 0; i < combos.length; i++) {
      var r = parseLines(combos[i][0], combos[i][1]);
      if (r.ok) return r;
    }
    for (var k = 0; k < combos.length; k++) {
      var r2 = parseLines(repair(combos[k][0]), repair(combos[k][1]));
      if (r2.ok) return r2;
    }
    for (var m = 0; m < seconds.length; m++) {
      var p1 = parseSecondLine(seconds[m]);
      if (p1.ok) return p1;
      var p2 = parseSecondLine(repair(seconds[m]));
      if (p2.ok) return p2;
    }
    return { ok: false, reason: 'nomatch' };
  }

  var FILL_MAP = ['surname', 'first_names', 'doc_number', 'nationality', 'dob', 'valid_until', 'sex', 'doc_type'];

  function setStatus(msg, kind) {
    var el = document.getElementById('mrzStatus');
    if (!el) return;
    el.textContent = msg;
    el.className = 'note mrz-status ' + (kind || '');
  }

  function fill(data) {
    var filled = [], kept = [];
    FILL_MAP.forEach(function (id) {
      var v = data[id];
      if (!v) return;
      var el = document.getElementById(id);
      if (!el) return;
      if (el.value && el.value.trim()) { kept.push(id); return; }
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.classList.add('autofilled');
      filled.push(id);
    });
    var box = document.getElementById('autofillNotice');
    if (box && filled.length) box.hidden = false;
    return { filled: filled, kept: kept };
  }

  function apply(raw, source) {
    var res = parseMRZ(raw);
    if (!res.ok) {
      setStatus('مقدرناش نقرأ بيانات الجواز بشكل موثوق. اكتب البيانات يدويًا في الخانات تحت.', 'warn');
      return false;
    }
    var r = fill(res.data);
    if (!r.filled.length) {
      setStatus('البيانات اللي في الجواز موجودة عندك بالفعل في الفورم — راجعها قبل الطباعة.', 'ok');
    } else if (res.partial) {
      setStatus('تم استخراج رقم الجواز والجنسية وتاريخ الميلاد والانتهاء والجنس من ' + source + '. اكتب اللقب والأسماء بنفسك من الجواز، وراجع كل البيانات قبل الطباعة.', 'ok');
    } else {
      setStatus('تم استخراج البيانات من ' + source + ' — راجع البيانات المستخرجة قبل الطباعة، وأي خانة تقدر تعدّلها.', 'ok');
    }
    return true;
  }

  var ocrPromise = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function getWorker() {
    if (ocrPromise) return ocrPromise;
    ocrPromise = loadScript(OCR_BASE + 'tesseract.min.js').then(function () {
      return window.Tesseract.createWorker('eng', 1, {
        workerPath: OCR_BASE + 'worker.min.js',
        corePath: OCR_BASE + 'core/tesseract-core-simd-lstm.wasm.js',
        langPath: OCR_BASE + 'lang',
        workerBlobURL: false,
        gzip: true
      });
    }).then(function (worker) {
      return worker.setParameters({
        tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<',
        tessedit_pageseg_mode: '6'
      }).then(function () { return worker; });
    });
    return ocrPromise;
  }

  function toCanvas(img) {
    var scale = Math.min(2, Math.max(1, 1600 / (img.naturalWidth || img.width)));
    var c = document.createElement('canvas');
    c.width = Math.round((img.naturalWidth || img.width) * scale);
    c.height = Math.round((img.naturalHeight || img.height) * scale);
    var ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  function readImage(file) {
    setStatus('جاري قراءة الصورة على جهازك… (أول مرة بتحمّل أداة القراءة، ممكن تاخد ثواني)', 'busy');
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var canvas = toCanvas(img);
      URL.revokeObjectURL(url);
      getWorker().then(function (worker) {
        return worker.recognize(canvas).then(function (res) {
          var txt = (res && res.data && res.data.text) || '';
          var res2 = parseMRZ(txt);
          if (res2.ok) return apply(txt, 'صورة الجواز');
          setStatus('مقدرناش نقرأ الـMRZ من الصورة. جرّب صورة أوضح للجزء اللي تحت في الجواز، أو الصق السطور يدويًا.', 'warn');
          return false;
        });
      }).catch(function (err) {
        if (window.console && console.warn) console.warn('mrz-ocr', err && (err.message || err));
        setStatus('أداة القراءة مش اتحمّلت. تقدر تلصق سطور الـMRZ يدويًا أو تكتب البيانات بنفسك.', 'warn');
      });
    };
    img.onerror = function () { setStatus('الصورة مش مقروءة. جرّب صورة تانية.', 'warn'); };
    img.src = url;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var file = document.getElementById('passportImage');
    var btn = document.getElementById('readPassportBtn');
    var mrz = document.getElementById('mrzInput');
    var parseBtn = document.getElementById('parseMrzBtn');
    if (btn && file) btn.addEventListener('click', function () {
      if (!file.files || !file.files[0]) { setStatus('اختار صورة الجواز الأول.', 'warn'); return; }
      readImage(file.files[0]);
    });
    if (parseBtn && mrz) parseBtn.addEventListener('click', function () {
      if (!mrz.value.trim()) { setStatus('الصق سطري الـMRZ الأول.', 'warn'); return; }
      apply(mrz.value, 'سطور الـMRZ');
    });
  });

  window.MRZ = { parse: parseMRZ };
})();
