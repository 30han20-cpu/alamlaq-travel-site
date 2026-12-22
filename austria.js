/* نموذج فيزا النمسا — تعبئة النموذج الرسمي (4 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/austria/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 24, 222, 9], "surname_birth": [1, 24, 258, 9], "first_names": [1, 24, 287, 9], "dob": [1, 24, 355, 9], "pob": [1, 181, 325, 9], "cob": [1, 181, 372, 9], "nationality": [1, 286, 320, 8], "nationality_birth": [1, 286, 356, 8], "other_nationalities": [1, 286, 386, 8], "parental": [1, 24, 520, 9], "nid": [1, 24, 558, 9], "doc_number": [1, 24, 684, 9], "issue_date": [1, 165, 684, 9], "valid_until": [1, 254, 684, 9], "issued_by": [1, 337, 684, 9], "eu_surname": [1, 130, 757, 9], "eu_first_names": [1, 322, 757, 9], "eu_dob": [1, 24, 795, 9], "eu_nationality": [1, 181, 795, 9], "eu_doc": [1, 337, 795, 9], "address": [2, 24, 180, 9], "phone": [2, 337, 180, 9], "occupation": [2, 24, 285, 9], "employer": [2, 24, 330, 9], "residence_no": [2, 50, 245, 8], "residence_until": [2, 96, 258, 8], "additional": [2, 24, 480, 9], "dest": [2, 24, 525, 9], "first_entry": [2, 337, 525, 9], "arrival": [2, 24, 605, 9], "departure": [2, 24, 632, 9], "fp_date": [2, 156, 682, 8], "fp_visa": [2, 226, 700, 8], "permit_by": [2, 235, 740, 8], "permit_from": [2, 88, 752, 8], "permit_until": [2, 178, 752, 8], "host_name": [2, 24, 800, 9], "host_addr": [3, 24, 50, 9], "host_phone": [3, 430, 50, 9], "company": [3, 24, 105, 9], "company_contact": [3, 24, 155, 9], "filler_name": [3, 24, 395, 9], "filler_addr": [3, 24, 480, 9], "filler_phone": [3, 430, 485, 9], "place_date": [4, 24, 346, 9]}, "checks": {"sex": {"Male": [1, 23.8, 406.7], "Female": [1, 23.8, 416.1], "Other": [1, 23.8, 425.5]}, "civil": {"Single": [1, 180.7, 406.7], "Married": [1, 180.7, 416.1], "Registered partnership": [1, 180.7, 425.5], "Separated": [1, 180.7, 434.5], "Divorced": [1, 180.7, 443.5], "Widow(er)": [1, 180.7, 452.8], "Other": [1, 180.7, 462.2]}, "doc_type": {"Ordinary passport": [1, 24.1, 590.7], "Diplomatic passport": [1, 24.1, 599.7], "Service passport": [1, 24.1, 609.0], "Official passport": [1, 24.1, 618.0], "Special passport": [1, 24.1, 627.4], "Other": [1, 24.1, 636.4]}, "relation": {"Spouse": [2, 23.9, 64.8], "Child": [2, 23.9, 75.2], "Grandchild": [2, 23.9, 86.0], "Dependent ascendant": [2, 23.9, 96.5], "Registered partnership": [2, 23.9, 107.3], "Other": [2, 23.9, 117.7]}, "residence": {"No": [2, 23.8, 207.3], "Yes": [2, 24.1, 216.3]}, "purpose": {"Tourism": [2, 24.1, 356.0], "Business": [2, 24.1, 365.0], "Visiting family or friends": [2, 24.1, 374.3], "Cultural": [2, 24.1, 383.3], "Sports": [2, 24.1, 392.7], "Official visit": [2, 24.1, 402.1], "Medical reasons": [2, 24.1, 411.1], "Study": [2, 24.1, 420.4], "Airport transit": [2, 24.1, 429.8]}, "entries": {"Single entry": [2, 23.8, 553.6], "Two entries": [2, 23.8, 563.0], "Multiple entries": [2, 24.1, 572.0]}, "fingerprints": {"No": [2, 23.8, 664.8], "Yes": [2, 110.9, 664.8]}, "payer": {"applicant": [3, 23.8, 190.8], "sponsor": [3, 264.9, 190.8]}, "sponsor_kind": {"referred": [3, 284.5, 218.5], "other": [3, 284.5, 227.8]}}, "support": {"left": {"cash": [3, 37.4, 218.5], "cheques": [3, 37.4, 227.5], "card": [3, 37.4, 236.8], "prepaid_accom": [3, 37.4, 246.2], "prepaid_transport": [3, 37.4, 255.2], "other": [3, 37.4, 264.6]}, "right": {"cash": [3, 284.5, 255.2], "accom_provided": [3, 284.5, 264.6], "all_expenses": [3, 284.5, 273.6], "prepaid_transport": [3, 284.5, 282.9], "other": [3, 284.5, 292.3]}}};

  var MAXW = {"surname": 400, "surname_birth": 400, "first_names": 400, "dob": 60, "pob": 95, "cob": 95, "nationality": 145, "nationality_birth": 145, "other_nationalities": 145, "parental": 400, "nid": 300, "doc_number": 130, "issue_date": 80, "valid_until": 75, "issued_by": 95, "eu_surname": 115, "eu_first_names": 105, "eu_dob": 130, "eu_nationality": 100, "eu_doc": 95, "address": 290, "phone": 80, "occupation": 400, "employer": 405, "residence_no": 45, "residence_until": 70, "additional": 400, "dest": 300, "first_entry": 95, "arrival": 400, "departure": 400, "fp_date": 80, "fp_visa": 180, "permit_by": 130, "permit_from": 90, "permit_until": 90, "host_name": 480, "host_addr": 380, "host_phone": 130, "company": 480, "company_contact": 460, "filler_name": 460, "filler_addr": 380, "filler_phone": 130, "place_date": 200};
  var EXTRA = {"civil_other": [1, 300, 464, 8, 140], "doc_type_other": [1, 195, 636, 8, 150], "relation_other": [2, 100, 116, 8, 200], "purpose_other": [2, 200, 437, 8, 200], "sponsor_other": [3, 420, 240, 7, 150]};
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
          pg.drawLine({ start: { x: cx - s, y: cy - s }, end: { x: cx + s, y: cy + s }, thickness: 0.6, color: color });
          pg.drawLine({ start: { x: cx - s, y: cy + s }, end: { x: cx + s, y: cy - s }, thickness: 0.6, color: color });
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
