(function () {
  'use strict';
  var PDF_URL = '/assets/schengen/visa-form.pdf';
  var PAGE_H = 841.92;

  // إحداثيات الخانات في النموذج الرسمي (من أعلى الصفحة، بالنقط)
  var TEXT = {
    surname:      [1, 58, 252, 9],
    surname_birth:[1, 58, 288, 9],
    first_names:  [1, 58, 324, 9],
    dob:          [1, 58, 392, 9],
    pob:          [1, 166, 372, 9],
    cob:          [1, 166, 404, 9],
    nationality:  [1, 292, 362, 9],
    nid:          [1, 58, 612, 9],
    doc_number:   [1, 58, 736, 9],
    issue_date:   [1, 185, 736, 9],
    valid_until:  [1, 275, 736, 9],
    issued_by:    [1, 352, 746, 9],
    address:      [2, 58, 312, 8.5],
    email:        [2, 58, 324, 8.5],
    phone:        [2, 366, 312, 8.5],
    occupation:   [2, 58, 432, 8.5],
    employer:     [2, 58, 482, 8.5],
    destination:  [2, 58, 650, 8.5],
    first_entry:  [2, 285, 628, 8.5],
    arrival:      [2, 58, 732, 8.5],
    departure:    [2, 58, 768, 8.5],
    hotel_name:   [3, 58, 232, 8.5],
    hotel_addr:   [3, 58, 286, 8.5]
  };
  var BOXES = {
    sex: { Male: [1, 45.2, 452.9], Female: [1, 45.2, 465.2], Other: [1, 45.2, 477.6] },
    civil: { Single: [1, 158.5, 452.9], Married: [1, 212.3, 452.9], 'Registered partnership': [1, 280.1, 452.9],
             Separated: [1, 158.5, 465.4], Divorced: [1, 236.2, 465.4], 'Widow(er)': [1, 304.4, 465.4], Other: [1, 378.1, 465.4] },
    doc_type: { 'Ordinary passport': [1, 45.2, 653.9], 'Diplomatic passport': [1, 175.8, 652.9], 'Service passport': [1, 328.0, 652.9],
                'Official passport': [1, 85.1, 665.5], 'Special passport': [1, 213.8, 665.5], Other: [1, 45.2, 678.0] },
    entries: { 'Single entry': [2, 46.3, 683.2], 'Two entries': [2, 155.0, 682.2], 'Multiple entries': [2, 271.7, 682.2] },
    payer: { applicant: [3, 48.5, 494], sponsor: [3, 256.5, 494] }
  };
  var FIELDS = ['surname','surname_birth','first_names','dob','pob','cob','nationality','nid','doc_number','issue_date',
                'valid_until','issued_by','address','email','phone','occupation','employer','destination','first_entry',
                'arrival','departure','hotel_name','hotel_addr'];
  var MAXW = { surname:[170], surname_birth:[170], first_names:[170], dob:[110], pob:[110], cob:[110], nationality:[130],
               nid:[380], doc_number:[100], issue_date:[70], valid_until:[60], issued_by:[70],
               address:[280], email:[280], phone:[100], occupation:[300], employer:[300], destination:[200], first_entry:[150],
               arrival:[200], departure:[200], hotel_name:[300], hotel_addr:[300] };

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }

  function toLatin(v) { return v.replace(/[\u0600-\u06FF]/g, '').trim(); }

  function fit(text, font, size, maxW) {
    if (!text) return '';
    var t = text;
    while (t.length > 1 && font.widthOfTextAtSize(t, size) > maxW) t = t.slice(0, -1);
    return t === text ? t : t.slice(0, -1) + '.';
  }

  function collect() {
    var data = {};
    FIELDS.forEach(function (k) { data[k] = toLatin(val(k)); });
    data.sex = val('sex');
    data.civil = val('civil');
    data.doc_type = val('doc_type');
    data.entries = val('entries');
    data.payer = val('payer');
    return data;
  }

  function status(msg) { var el = document.getElementById('formStatus'); if (el) el.textContent = msg; }

  var templatePromise = null;
  function loadTemplate() {
    if (!templatePromise) {
      templatePromise = fetch(PDF_URL).then(function (r) {
        if (!r.ok) throw new Error('template ' + r.status);
        return r.arrayBuffer();
      }).then(function (buf) { return window.PDFLib.PDFDocument.load(buf); });
    }
    return templatePromise;
  }

  function build(data) {
    return loadTemplate().then(function (doc) {
      var font = null;
      return doc.embedFont(window.PDFLib.StandardFonts.Helvetica).then(function (f) {
        font = f;
        var pages = doc.getPages();
        Object.keys(TEXT).forEach(function (k) {
          var v = data[k];
          if (!v) return;
          var m = TEXT[k];
          var page = pages[m[0] - 1];
          var size = m[3];
          var text = fit(v, font, size, MAXW[k][0]);
          page.drawText(text, { x: m[1], y: PAGE_H - m[2], size: size, font: font, color: window.PDFLib.rgb(0, 0, 0.55) });
        });
        function tick(group, choice) {
          var pos = BOXES[group] && BOXES[group][choice];
          if (!pos) return;
          pages[pos[0] - 1].drawText('X', { x: pos[1] + 2, y: PAGE_H - (pos[2] + 6.5), size: 9, font: font, color: window.PDFLib.rgb(0, 0, 0.55) });
        }
        tick('sex', data.sex);
        tick('civil', data.civil);
        tick('doc_type', data.doc_type);
        tick('entries', data.entries);
        tick('payer', data.payer);
        return doc.save();
      });
    });
  }

  function generate(openInTab) {
    var data = collect();
    if (!data.surname || !data.first_names) {
      status('اكتب اللقب والأسماء الأول (زي ما هم في الجواز) قبل الطباعة.');
      var el = document.getElementById('surname'); if (el) el.focus();
      return;
    }
    status('بنجهّز النموذج…');
    build(data).then(function (bytes) {
      var blob = new Blob([bytes], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      var name = 'schengen-form-' + (data.surname || 'applicant').replace(/\s+/g, '-') + '.pdf';
      var dl = document.getElementById('downloadLink');
      if (dl) { dl.href = url; dl.download = name; dl.hidden = false; }
      if (openInTab) window.open(url, '_blank');
      status('النموذج جاهز — التوقيع يدوي في آخر صفحة.');
    }).catch(function (e) {
      status('حصلت مشكلة في تجهيز النموذج. جرّب تحديث الصفحة.');
    });
  }

  document.getElementById('printBtn').addEventListener('click', function () { generate(true); });
  document.getElementById('downloadBtn').addEventListener('click', function () { generate(false); });
})();
