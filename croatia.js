/* نموذج فيزا كرواتيا — تعبئة النموذج الرسمي (4 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/croatia/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 30, 255, 9], "surname_birth": [1, 30, 280, 9], "first_names": [1, 30, 306, 9], "dob": [1, 30, 340, 9], "pob": [1, 145, 331, 9], "cob": [1, 145, 366, 9], "nationality": [1, 288, 327.5, 9], "nationality_birth": [1, 288, 348, 9], "other_nationalities": [1, 288, 368.5, 9], "parental": [1, 30, 480, 9], "nid": [1, 30, 520, 9], "doc_number": [1, 30, 600, 9], "issue_date": [1, 190, 600, 9], "valid_until": [1, 277, 600, 9], "issued_by": [1, 379, 600, 9], "eu_surname": [1, 30, 685, 9], "eu_first_names": [1, 260, 685, 9], "eu_dob": [1, 30, 720, 9], "eu_nationality": [1, 178, 720, 9], "eu_doc": [1, 325, 720, 9], "address": [2, 30, 185, 9], "phone": [2, 305, 185, 9], "residence_no": [2, 258, 255, 8], "residence_until": [2, 331, 255, 8], "occupation": [2, 30, 285, 9], "employer": [2, 30, 330, 9], "additional": [2, 27, 485, 9], "dest": [2, 30, 530, 9], "first_entry": [2, 336, 530, 9], "arrival": [2, 30, 625, 9], "departure": [2, 318, 634, 9], "fp_date": [2, 155, 684, 9], "fp_visa": [2, 358, 684, 9], "permit_by": [2, 85, 729, 8], "permit_from": [2, 268, 729, 8], "permit_until": [2, 372, 729, 8], "host_name": [2, 27, 775, 9], "host_addr": [3, 30, 80, 9], "host_phone": [3, 320, 80, 8], "company": [3, 30, 125, 9], "company_contact": [3, 30, 175, 8], "company_phone": [3, 320, 175, 8], "place_date": [4, 27, 345, 9]}, "checks": {"sex": {"Male": [1, 36.0, 396.0], "Female": [1, 36.0, 416.9]}, "civil": {"Single": [1, 95.5, 389.0], "Married": [1, 200.5, 389.0], "Registered partnership": [1, 285.4, 389.0], "Separated": [1, 95.5, 406.1], "Divorced": [1, 200.5, 406.1], "Widow(er)": [1, 285.4, 406.1], "Other": [1, 95.5, 423.1]}, "doc_type": {"Ordinary passport": [1, 38.6, 541.8], "Diplomatic passport": [1, 134.8, 541.8], "Service passport": [1, 250.4, 541.8], "Official passport": [1, 347.8, 541.8], "Special passport": [1, 38.6, 561.7], "Other": [1, 128.1, 561.7]}, "relation": {"Spouse": [2, 38.4, 95.5], "Child": [2, 102.2, 95.5], "Grandchild": [2, 156.4, 95.7], "Dependent ascendant": [2, 234.6, 95.5], "Registered partnership": [2, 355.0, 95.5], "Other": [2, 38.4, 142.5]}, "residence": {"No": [2, 36.0, 218.3], "Yes": [2, 36.0, 238.9]}, "purpose": {"Tourism": [2, 36.0, 381.4], "Business": [2, 119.0, 381.4], "Visiting family or friends": [2, 203.9, 381.4], "Cultural": [2, 324.3, 381.4], "Sports": [2, 395.3, 381.4], "Official visit": [2, 36.0, 402.0], "Medical reasons": [2, 119.0, 402.0], "Study": [2, 227.4, 402.0], "Airport transit": [2, 324.3, 402.0], "Other": [2, 36.0, 429.6]}, "entries": {"Single entry": [2, 50.4, 570.4], "Two entries": [2, 189.7, 570.4], "Multiple entries": [2, 324.3, 570.4]}, "fingerprints": {"No": [2, 36.0, 659.6], "Yes": [2, 36.0, 680.9]}, "payer": {"applicant": [3, 39.3, 260.5], "sponsor": [3, 262.4, 262.4]}, "sponsor_kind": {"referred": [3, 262.4, 281.1], "other": [3, 262.4, 305.3]}}, "support": {"left": {"cash": [3, 39.3, 311.6], "cheques": [3, 39.3, 328.6], "card": [3, 39.3, 345.4], "prepaid_accom": [3, 39.3, 362.7], "prepaid_transport": [3, 39.3, 379.5], "other": [3, 39.3, 396.5]}, "right": {"cash": [3, 262.4, 349.9], "accom_provided": [3, 262.4, 367.0], "all_expenses": [3, 262.4, 384.0], "prepaid_transport": [3, 262.4, 401.0], "other": [3, 262.4, 435.3]}}};

  var MAXW = {"surname": 380, "surname_birth": 380, "first_names": 380, "dob": 90, "pob": 110, "cob": 110, "nationality": 110, "nationality_birth": 110, "other_nationalities": 110, "parental": 430, "nid": 420, "doc_number": 110, "issue_date": 80, "valid_until": 80, "issued_by": 80, "eu_surname": 200, "eu_first_names": 160, "eu_dob": 120, "eu_nationality": 120, "eu_doc": 120, "address": 250, "phone": 130, "residence_no": 60, "residence_until": 70, "occupation": 420, "employer": 420, "additional": 420, "dest": 250, "first_entry": 120, "arrival": 250, "departure": 100, "fp_date": 55, "fp_visa": 105, "permit_by": 130, "permit_from": 72, "permit_until": 88, "host_name": 420, "host_addr": 260, "host_phone": 120, "company": 420, "company_contact": 270, "company_phone": 120, "place_date": 180};
  var EXTRA = {"civil_other": [1, 190, 422, 8, 90], "doc_type_other": [1, 280, 561, 8, 130], "relation_other": [2, 65, 141, 8, 120], "purpose_other": [2, 105, 429, 8, 140], "sponsor_other": [3, 278, 320, 8, 120]};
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
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 1.35;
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
