/* نموذج فيزا اليونان — تعبئة النموذج الرسمي (9 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/greece/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 60, 382, 10], "surname_birth": [1, 60, 428, 10], "first_names": [1, 60, 468, 10], "dob": [2, 60, 100, 10], "pob": [2, 192, 100, 10], "cob": [2, 192, 175, 10], "nationality": [2, 340, 100, 10], "nationality_birth": [2, 340, 205, 10], "other_nationalities": [2, 405, 250, 9], "parental": [2, 60, 520, 9], "nid": [2, 60, 599, 10], "doc_number": [3, 60, 120, 10], "issue_date": [3, 158, 120, 10], "valid_until": [3, 255, 120, 10], "issued_by": [3, 352, 120, 10], "eu_surname": [3, 60, 285, 10], "eu_first_names": [3, 250, 285, 10], "eu_dob": [3, 60, 345, 10], "eu_nationality": [3, 180, 345, 10], "eu_doc": [3, 327, 345, 10], "address": [3, 60, 570, 10], "phone": [3, 350, 570, 10], "residence_no": [3, 246, 651, 9], "residence_until": [3, 196, 668, 9], "occupation": [4, 60, 76, 9], "employer": [4, 60, 130, 10], "additional": [4, 60, 345, 10], "dest": [4, 60, 445, 10], "first_entry": [4, 315, 420, 10], "arrival": [4, 60, 630, 10], "departure": [4, 60, 698, 10], "fp_date": [5, 135, 117, 9], "fp_visa": [5, 60, 145, 9], "permit_by": [5, 105, 243, 9], "permit_from": [5, 120, 261, 9], "permit_until": [5, 280, 261, 9], "host_name": [5, 60, 375, 10], "host_addr": [5, 60, 485, 10], "host_phone": [5, 350, 465, 9], "company": [6, 60, 185, 10], "company_contact": [6, 60, 210, 10], "company_phone": [6, 350, 150, 9], "place_date": [8, 60, 560, 10]}, "checks": {"sex": {"Male": [2, 60.3, 306.9], "Female": [2, 119.2, 306.9]}, "civil": {"Single": [2, 196.2, 293.1], "Married": [2, 196.2, 306.9], "Registered partnership": [2, 196.2, 320.7], "Separated": [2, 196.2, 334.5], "Divorced": [2, 196.2, 348.3], "Widow(er)": [2, 196.2, 362.1], "Other": [2, 196.2, 375.9]}, "doc_type": {"Ordinary passport": [2, 60.3, 625.1], "Diplomatic passport": [2, 60.3, 638.9], "Service passport": [2, 60.3, 652.7], "Official passport": [2, 60.3, 666.5], "Special passport": [2, 60.3, 680.3], "Other": [2, 60.3, 694.1]}, "relation": {"Spouse": [3, 60.3, 446.5], "Child": [3, 60.3, 460.3], "Grandchild": [3, 60.3, 474.1], "Dependent ascendant": [3, 60.3, 487.9], "Registered partnership": [3, 60.3, 501.7], "Other": [3, 60.3, 515.5]}, "residence": {"No": [3, 60.3, 636.1], "Yes": [3, 60.3, 649.9]}, "purpose": {"Tourism": [4, 60.3, 172.4], "Business": [4, 60.3, 186.2], "Visiting family or friends": [4, 60.3, 200.0], "Cultural": [4, 60.3, 213.8], "Sports": [4, 60.3, 227.6], "Official visit": [4, 60.3, 241.4], "Medical reasons": [4, 60.3, 255.2], "Study": [4, 60.3, 269.0], "Airport transit": [4, 60.3, 282.8], "Other": [4, 60.3, 296.6]}, "entries": {"Single entry": [4, 60.3, 546.5], "Two entries": [4, 60.3, 560.3], "Multiple entries": [4, 60.3, 574.1]}, "fingerprints": {"No": [5, 60.3, 85.6], "Yes": [5, 60.3, 99.4]}, "payer": {"applicant": [6, 60.3, 308.0], "sponsor": [6, 279.3, 308.0]}, "sponsor_kind": {"referred": [6, 279.3, 377.0], "other": [6, 279.3, 432.2]}}, "support": {"left": {"cash": [6, 60.3, 363.2], "cheques": [6, 60.3, 377.0], "card": [6, 60.3, 390.8], "prepaid_accom": [6, 60.3, 404.6], "prepaid_transport": [6, 60.3, 418.4], "other": [6, 60.3, 432.2]}, "right": {"cash": [6, 279.3, 487.4], "accom_provided": [6, 279.3, 501.2], "all_expenses": [6, 279.3, 528.8], "prepaid_transport": [6, 279.3, 570.2], "other": [6, 279.3, 597.8]}}};

  var MAXW = {"surname": 430, "surname_birth": 430, "first_names": 430, "dob": 100, "pob": 120, "cob": 120, "nationality": 120, "nationality_birth": 120, "other_nationalities": 120, "parental": 430, "nid": 430, "doc_number": 90, "issue_date": 80, "valid_until": 80, "issued_by": 85, "eu_surname": 170, "eu_first_names": 170, "eu_dob": 120, "eu_nationality": 130, "eu_doc": 130, "address": 270, "phone": 120, "residence_no": 90, "residence_until": 80, "occupation": 430, "employer": 430, "additional": 430, "dest": 240, "first_entry": 140, "arrival": 200, "departure": 200, "fp_date": 140, "fp_visa": 180, "permit_by": 190, "permit_from": 140, "permit_until": 160, "host_name": 430, "host_addr": 270, "host_phone": 120, "company": 430, "company_contact": 270, "company_phone": 120, "place_date": 200};
  var EXTRA = {"civil_other": [2, 300, 378, 9, 90], "doc_type_other": [2, 250, 703, 9, 140], "relation_other": [3, 90, 511, 9, 120], "purpose_other": [4, 120, 299, 9, 140], "sponsor_other": [6, 290, 442, 9, 110]};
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
  function fitSize(text, font, size, maxW) {
    var s = size, t = String(text || '');
    while (s > 5.5 && font.widthOfTextAtSize(t, s) > maxW) s = Math.round((s - 0.5) * 10) / 10;
    return s;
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
          var w = MAXW[k] || 200;
          var size = fitSize(v, font, m[3], w);
          pages[m[0] - 1].drawText(fit(v, font, size, w), { x: m[1], y: PAGE_H - m[2], size: size, font: font, color: color });
        });
        Object.keys(EXTRA).forEach(function (k) {
          var v = d[k];
          if (!v) return;
          var e = EXTRA[k];
          pages[e[0] - 1].drawText(fit(v, font, e[3], e[4]), { x: e[1], y: PAGE_H - e[2], size: e[3], font: font, color: color });
        });
        function tick(pos) {
          if (!pos) return;
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 1.35;
          pg.drawLine({ start: { x: cx - s, y: cy - s }, end: { x: cx + s, y: cy + s }, thickness: 1.0, color: color });
          pg.drawLine({ start: { x: cx - s, y: cy + s }, end: { x: cx + s, y: cy - s }, thickness: 1.0, color: color });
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
      status('النموذج جاهز — راجعه ووقّع بالقلم في الصفحة الثامنة.');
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
