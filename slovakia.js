/* نموذج فيزا سلوفاكيا — تعبئة النموذج الرسمي (4 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/slovakia/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 64, 250, 9], "surname_birth": [1, 64, 284, 9], "first_names": [1, 64, 317, 9], "dob": [1, 64, 360, 9], "pob": [1, 173, 360, 9], "cob": [1, 173, 404, 9], "nationality": [1, 297, 360, 9], "nationality_birth": [1, 297, 392, 9], "other_nationalities": [1, 297, 424, 9], "parental": [1, 64, 600, 9], "nid": [1, 64, 648, 9], "doc_number": [2, 64, 85, 9], "issue_date": [2, 180, 85, 9], "valid_until": [2, 262, 85, 9], "issued_by": [2, 340, 85, 9], "eu_surname": [2, 64, 180, 9], "eu_first_names": [2, 245, 180, 9], "eu_dob": [2, 64, 235, 9], "eu_nationality": [2, 173, 235, 9], "eu_doc": [2, 297, 235, 9], "address": [2, 64, 400, 9], "phone": [2, 297, 400, 9], "residence_no": [2, 252, 477, 8], "residence_until": [2, 345, 477, 8], "occupation": [2, 64, 527, 9], "employer": [2, 64, 590, 9], "additional": [3, 64, 95, 9], "dest": [3, 64, 130, 9], "first_entry": [3, 268, 130, 9], "arrival": [3, 64, 218, 9], "departure": [3, 64, 243, 9], "fp_date": [3, 120, 283, 9], "fp_visa": [3, 180, 294, 9], "permit_by": [3, 100, 328, 8], "permit_from": [3, 232, 328, 8], "permit_until": [3, 300, 328, 8], "host_name": [3, 64, 370, 9], "host_addr": [3, 64, 440, 9], "host_phone": [3, 290, 440, 8], "company": [3, 64, 525, 9], "company_contact": [3, 64, 580, 8], "company_phone": [3, 290, 580, 8], "filler_name": [4, 64, 85, 9], "filler_addr": [4, 64, 135, 9], "filler_phone": [4, 290, 135, 8], "place_date": [4, 64, 640, 9]}, "checks": {"sex": {"Male": [1, 64.5, 472.4], "Female": [1, 64.5, 485.0], "Other": [1, 64.5, 497.6]}, "civil": {"Single": [1, 173.8, 460.7], "Married": [1, 173.8, 473.5], "Registered partnership": [1, 173.8, 486.1], "Separated": [1, 173.8, 498.7], "Divorced": [1, 173.8, 511.3], "Widow(er)": [1, 173.8, 524.0], "Other": [1, 173.8, 536.6]}, "doc_type": {"Ordinary passport": [1, 64.5, 676.8], "Diplomatic passport": [1, 64.5, 689.5], "Service passport": [1, 64.5, 702.1], "Official passport": [1, 64.5, 714.7], "Special passport": [1, 64.5, 727.3], "Other": [1, 64.5, 740.0]}, "relation": {"Spouse": [2, 64.5, 287.0], "Child": [2, 64.5, 299.6], "Grandchild": [2, 64.5, 312.2], "Dependent ascendant": [2, 64.5, 324.8], "Registered partnership": [2, 64.5, 337.5], "Other": [2, 64.5, 350.1]}, "residence": {"No": [2, 64.5, 473.5], "Yes": [2, 64.5, 486.1]}, "purpose": {"Tourism": [2, 64.2, 654.0], "Business": [2, 64.2, 666.6], "Visiting family or friends": [2, 64.2, 679.3], "Cultural": [2, 64.2, 691.9], "Sports": [2, 64.2, 704.5], "Official visit": [2, 64.2, 717.1], "Medical reasons": [2, 64.2, 729.8], "Study": [2, 64.2, 742.4], "Airport transit": [2, 64.2, 755.0], "Other": [2, 64.2, 767.7]}, "entries": {"Single entry": [3, 64.5, 168.5], "Two entries": [3, 64.5, 181.1], "Multiple entries": [3, 64.5, 193.7]}, "fingerprints": {"No": [3, 64.5, 267.8], "Yes": [3, 122.4, 267.8]}, "payer": {"applicant": [3, 64.5, 635.2], "sponsor": [3, 232.0, 635.2]}, "sponsor_kind": {"referred": [3, 232.0, 669.7], "other": [3, 232.0, 682.4]}}, "support": {"left": {"cash": [3, 64.5, 669.7], "cheques": [3, 64.5, 682.4], "card": [3, 64.5, 695.0], "prepaid_accom": [3, 64.5, 707.6], "prepaid_transport": [3, 64.5, 720.3], "other": [3, 64.5, 732.9]}, "right": {"cash": [3, 232.0, 716.8], "accom_provided": [3, 232.0, 729.5], "all_expenses": [3, 232.0, 742.2], "prepaid_transport": [3, 232.0, 754.8], "other": [3, 232.0, 767.4]}}};

  var MAXW = {"surname": 390, "surname_birth": 390, "first_names": 390, "dob": 100, "pob": 110, "cob": 110, "nationality": 115, "nationality_birth": 115, "other_nationalities": 115, "parental": 390, "nid": 350, "doc_number": 110, "issue_date": 90, "valid_until": 80, "issued_by": 80, "eu_surname": 170, "eu_first_names": 170, "eu_dob": 100, "eu_nationality": 110, "eu_doc": 110, "address": 220, "phone": 130, "residence_no": 80, "residence_until": 70, "occupation": 390, "employer": 390, "additional": 390, "dest": 190, "first_entry": 150, "arrival": 150, "departure": 150, "fp_date": 100, "fp_visa": 140, "permit_by": 110, "permit_from": 60, "permit_until": 70, "host_name": 380, "host_addr": 220, "host_phone": 120, "company": 380, "company_contact": 210, "company_phone": 120, "filler_name": 380, "filler_addr": 220, "filler_phone": 120, "place_date": 220};
  var EXTRA = {"civil_other": [1, 240, 536, 8, 70], "doc_type_other": [1, 215, 741, 8, 120], "relation_other": [2, 110, 349, 8, 140], "purpose_other": [2, 175, 767, 8, 140], "sponsor_other": [3, 240, 652, 8, 140]};
  var DATES = ["dob", "issue_date", "valid_until", "residence_until", "arrival", "departure", "fp_date", "permit_from", "permit_until", "eu_dob"];

  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? String(el.value || '').trim() : ''; }
  function status(msg, kind) {
    var el = $('formStatus');
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-status' + (kind ? ' ' + kind : '');
  }
  function latin(v) { return String(v || '').replace(/[\u0600-\u06FF]/g, '').replace(/\s+/g, ' ').trim(); }

  function normDate(v) {
    if (!v) return '';
    var s = String(v).trim().replace(/[.\/]/g, '-').replace(/\s+/g, '');
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return pad(m[3]) + '-' + pad(m[2]) + '-' + m[1];
    m = s.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (m) return pad(m[1]) + '-' + pad(m[2]) + '-' + m[3];
    return s;
  }
  function pad(n) { return String(n).length === 1 ? '0' + n : String(n); }
  function validDate(v) {
    var m = String(v || '').match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!m) return false;
    var d = +m[1], mo = +m[2], y = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
    var dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
  }

  function radio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }
  function checks(name) {
    return Array.prototype.slice.call(document.querySelectorAll('input[name="' + name + '"]:checked')).map(function (i) { return i.value; });
  }

  function fit(text, font, size, maxW) {
    var t = String(text || '');
    if (!t) return '';
    while (t.length > 1 && font.widthOfTextAtSize(t, size) > maxW) t = t.slice(0, -1);
    return t;
  }

  var euFamily = false;
  function collect() {
    var d = {};
    Object.keys(COORDS.text).forEach(function (k) { d[k] = latin(val(k)); });
    DATES.forEach(function (k) { if (d[k]) d[k] = normDate(d[k]); });
    d.address = latin([val('address'), val('email')].filter(Boolean).join(', '));
    d.phone = latin(val('phone'));
    var c = radio('civil');
    d.civil = c === 'Other' ? 'Other' : c;
    d.civil_other = c === 'Other' ? latin(val('civil_other')) : '';
    var dt = radio('doc_type');
    d.doc_type = dt === 'Other' ? 'Other' : dt;
    d.doc_type_other = dt === 'Other' ? latin(val('doc_type_other')) : '';
    var rel = radio('relation');
    d.relation = rel === 'Other' ? 'Other' : rel;
    d.relation_other = rel === 'Other' ? latin(val('relation_other')) : '';
    d.sex = radio('sex');
    d.residence = radio('residence');
    d.entries = radio('entries');
    d.fingerprints = radio('fingerprints');
    d.payer = radio('payer');
    d.sponsor_kind = radio('sponsor_kind');
    d.purpose = checks('purpose');
    d.support_applicant = checks('support_applicant');
    d.support_sponsor = checks('support_sponsor');
    d.purpose_other = d.purpose.indexOf('Other') >= 0 ? latin(val('purpose_other')) : '';
    d.sponsor_other = d.sponsor_kind === 'other' ? latin(val('sponsor_other_text')) : '';
    d.euFamily = euFamily;
    return d;
  }

  function validate(d) {
    var missing = [];
    var need = [['surname', 'اللقب (1)'], ['first_names', 'الأسماء (3)'], ['dob', 'تاريخ الميلاد (4)'],
      ['doc_number', 'رقم الجواز (13)'], ['valid_until', 'تاريخ انتهاء الجواز (15)'],
      ['dest', 'دولة الوجهة (25)'], ['first_entry', 'أول دولة دخول (26)'],
      ['arrival', 'تاريخ الوصول (27)'], ['departure', 'تاريخ المغادرة (27)']];
    need.forEach(function (p) { if (!d[p[0]]) missing.push(p[1]); });
    if (!d.sex) missing.push('النوع (8)');
    if (!d.civil) missing.push('الحالة الاجتماعية (9)');
    if (!d.doc_type) missing.push('نوع وثيقة السفر (12)');
    if (!d.purpose.length) missing.push('الغرض من الرحلة (23)');
    if (!d.entries) missing.push('عدد الدخولات (27)');
    if (!d.payer) missing.push('مين بيغطي التكاليف (32)');
    if (missing.length) return 'ناقص: ' + missing.join('، ') + '.';
    var bad = DATES.filter(function (k) { return d[k] && !validDate(d[k]); });
    if (bad.length) return 'التواريخ لازم تكون بصيغة يوم-شهر-سنة (DD-MM-YYYY): ' + bad.map(function (k) { return k; }).join(', ') + '.';
    return '';
  }

  function mrzCheck(d) {
    var raw = val('mrzInput');
    if (!raw || !window.MRZ || !window.MRZ.parse) return '';
    var res = window.MRZ.parse(raw);
    if (!res || !res.ok) return '';
    var mrzSurname = (res.data.surname || '').toUpperCase().replace(/\s+/g, ' ').trim();
    var mrzGiven = (res.data.first_names || '').toUpperCase().replace(/\s+/g, ' ').trim();
    var s = d.surname.toUpperCase().replace(/\s+/g, ' ').trim();
    var g = d.first_names.toUpperCase().replace(/\s+/g, ' ').trim();
    if (mrzSurname && s && mrzSurname !== s) return 'اللقب في الخانة 1 مش مطابق للجواز (' + mrzSurname + ').';
    if (mrzGiven && g) {
      var a = mrzGiven.split(' ').filter(Boolean).sort().join(' ');
      var b = g.split(' ').filter(Boolean).sort().join(' ');
      if (a !== b) return 'الأسماء في الخانة 3 مش مطابقة للجواز (' + mrzGiven + ').';
    }
    return '';
  }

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

  function build(d) {
    return loadTemplate().then(function (doc) {
      return doc.embedFont(window.PDFLib.StandardFonts.Helvetica).then(function (font) {
        var pages = doc.getPages();
        var color = window.PDFLib.rgb(0, 0, 0.6);
        Object.keys(COORDS.text).forEach(function (k) {
          var v = d[k];
          if (!v) return;
          if (euFamily && ['occupation', 'employer', 'host_name', 'host_addr', 'host_phone', 'company', 'company_contact', 'company_phone'].indexOf(k) >= 0) return;
          var m = COORDS.text[k];
          var size = m[3];
          pages[m[0] - 1].drawText(fit(v, font, size, MAXW[k] || 200), { x: m[1], y: PAGE_H - m[2], size: size, font: font, color: color });
        });
        Object.keys(EXTRA).forEach(function (k) {
          var v = d[k];
          if (!v) return;
          var e = EXTRA[k];
          pages[e[0] - 1].drawText(fit(v, font, e[3], e[4]), { x: e[1], y: PAGE_H - e[2], size: e[3], font: font, color: color });
        });
        function tick(pos) {
          if (!pos) return;
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 1.25;
          pg.drawLine({ start: { x: cx - s, y: cy - s }, end: { x: cx + s, y: cy + s }, thickness: 0.9, color: color });
          pg.drawLine({ start: { x: cx - s, y: cy + s }, end: { x: cx + s, y: cy - s }, thickness: 0.9, color: color });
        }
        tick((COORDS.checks.sex || {})[d.sex]);
        tick((COORDS.checks.civil || {})[d.civil]);
        tick((COORDS.checks.doc_type || {})[d.doc_type]);
        if (euFamily) tick((COORDS.checks.relation || {})[d.relation]);
        tick((COORDS.checks.residence || {})[d.residence]);
        tick((COORDS.checks.entries || {})[d.entries]);
        tick((COORDS.checks.fingerprints || {})[d.fingerprints]);
        tick((COORDS.checks.payer || {})[d.payer]);
        tick((COORDS.checks.sponsor_kind || {})[d.sponsor_kind]);
        d.purpose.forEach(function (p) { tick((COORDS.checks.purpose || {})[p]); });
        d.support_applicant.forEach(function (p) { tick((COORDS.support.left || {})[p]); });
        d.support_sponsor.forEach(function (p) { tick((COORDS.support.right || {})[p]); });
        return doc.save();
      });
    });
  }

  function generate(openInTab) {
    var d = collect();
    var err = validate(d) || mrzCheck(d);
    if (err) { status(err, 'err'); return; }
    status('بنجهّز النموذج…');
    build(d).then(function (bytes) {
      var blob = new Blob([bytes], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      var name = 'sweden-visa-' + (d.surname || 'applicant').replace(/\s+/g, '-').toLowerCase() + '.pdf';
      var dl = $('downloadLink');
      if (dl) { dl.href = url; dl.download = name; dl.hidden = false; }
      if (openInTab) window.open(url, '_blank');
      status('النموذج جاهز — راجعه ووقّع بالقلم في الصفحة الرابعة.');
    }).catch(function () {
      status('حصلت مشكلة في تجهيز النموذج. جرّب تحديث الصفحة.', 'err');
    });
  }

  function wire() {
    var eu = $('euFamily');
    var euSection = $('euSection');
    var workSection = $('workSection');
    var hostSection = $('hostSection');
    var costSection = $('costSection');
    function syncEu() {
      euFamily = !!(eu && eu.checked);
      [euSection].forEach(function (el) { if (el) el.classList.toggle('is-hidden', !euFamily); });
      [workSection, hostSection, costSection].forEach(function (sec) {
        if (!sec) return;
        sec.classList.toggle('is-hidden', euFamily);
        sec.querySelectorAll('input, select, textarea').forEach(function (i) { i.disabled = euFamily; });
      });
    }
    if (eu) eu.addEventListener('change', syncEu);
    syncEu();

    var civilOther = $('civil_other');
    document.querySelectorAll('input[name="civil"]').forEach(function (r) {
      r.addEventListener('change', function () { if (civilOther) civilOther.classList.toggle('is-hidden', r.value !== 'Other' || !r.checked); });
    });
    var docOther = $('doc_type_other');
    document.querySelectorAll('input[name="doc_type"]').forEach(function (r) {
      r.addEventListener('change', function () { if (docOther) docOther.classList.toggle('is-hidden', r.value !== 'Other' || !r.checked); });
    });
    var relOther = $('relation_other');
    document.querySelectorAll('input[name="relation"]').forEach(function (r) {
      r.addEventListener('change', function () { if (relOther) relOther.classList.toggle('is-hidden', r.value !== 'Other' || !r.checked); });
    });
    var purOther = $('purpose_other');
    document.querySelectorAll('input[name="purpose"]').forEach(function (r) {
      r.addEventListener('change', function () {
        var on = document.querySelector('input[name="purpose"][value="Other"]');
        if (purOther) purOther.classList.toggle('is-hidden', !(on && on.checked));
      });
    });
    var resExtra = $('residenceExtra');
    document.querySelectorAll('input[name="residence"]').forEach(function (r) {
      r.addEventListener('change', function () { if (resExtra) resExtra.hidden = !(r.checked && r.value === 'Yes'); });
    });
    var fpExtra = $('fingerprintExtra');
    document.querySelectorAll('input[name="fingerprints"]').forEach(function (r) {
      r.addEventListener('change', function () { if (fpExtra) fpExtra.hidden = !(r.checked && r.value === 'Yes'); });
    });
    var sponsorExtra = $('sponsorExtra');
    document.querySelectorAll('input[name="payer"]').forEach(function (r) {
      r.addEventListener('change', function () { if (sponsorExtra) sponsorExtra.hidden = !(r.checked && r.value === 'sponsor'); });
    });

    var pickEl = $('passportImage'), pickName = $('passportFileName');
    if (pickEl && pickName) pickEl.addEventListener('change', function () {
      var f = pickEl.files && pickEl.files[0];
      pickName.textContent = f ? f.name : 'مفيش صورة مختارة';
      pickName.classList.toggle('has-file', !!f);
    });

    DATES.forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('blur', function () { if (el.value.trim()) el.value = normDate(el.value); });
    });

    var printBtn = $('printBtn'), dlBtn = $('downloadBtn');
    if (printBtn) printBtn.addEventListener('click', function () { generate(true); });
    if (dlBtn) dlBtn.addEventListener('click', function () { generate(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
