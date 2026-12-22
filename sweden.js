/* نموذج فيزا السويد — تعبئة النموذج الرسمي (3 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/sweden/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 158.4, 167.8, 9], "surname_birth": [1, 219.7, 193.8, 9], "first_names": [1, 179.8, 219.8, 9], "dob": [1, 59.8, 263, 9], "pob": [1, 140.2, 260.3, 9], "cob": [1, 140.2, 286.3, 9], "nationality": [1, 284.4, 260.3, 9], "nationality_birth": [1, 284.4, 286.3, 9], "other_nationalities": [1, 284.4, 312.3, 9], "parental": [1, 59.8, 418, 9], "nid": [1, 227.9, 435.1, 9], "doc_number": [1, 60, 512, 9], "issue_date": [1, 192, 512, 9], "valid_until": [1, 266, 512, 9], "issued_by": [1, 341, 512, 9], "eu_surname": [1, 149.5, 548.1, 9], "eu_first_names": [1, 379.8, 548.1, 9], "eu_dob": [1, 60, 583, 9], "eu_nationality": [1, 173, 583, 9], "eu_doc": [1, 300, 583, 9], "address": [1, 60, 663, 9], "phone": [1, 335, 663, 9], "residence_no": [1, 238.0, 723.1, 9], "residence_until": [1, 372.1, 723.1, 9], "occupation": [1, 148.9, 734.7, 9], "employer": [2, 64.0, 72, 9], "additional": [2, 222.1, 139.5, 9], "dest": [2, 60, 186, 9], "first_entry": [2, 308, 186, 9], "arrival": [2, 311.0, 229.0, 9], "departure": [2, 342.6, 243.6, 9], "fp_date": [2, 238.2, 270.0, 9], "fp_visa": [2, 177.3, 285.6, 9], "permit_by": [2, 98.1, 309.1, 9], "permit_from": [2, 283.5, 309.1, 9], "permit_until": [2, 361.8, 309.1, 9], "host_name": [2, 64.0, 360, 9], "host_addr": [2, 59.8, 388, 9], "host_phone": [2, 343.1, 388, 9], "company": [2, 64.0, 440, 9], "company_contact": [2, 59.8, 470, 9], "company_phone": [2, 343.1, 470, 9], "filler_name": [2, 417.5, 649.7, 9], "filler_phone": [2, 497.5, 649.7, 9], "filler_addr": [2, 310.5, 675.7, 9], "place_date": [3, 59.8, 505, 9]}, "checks": {"sex": {"Male": [1, 65.5, 334.7], "Female": [1, 65.5, 349.3], "Other": [1, 65.5, 363.7]}, "civil": {"Single": [1, 146.0, 334.7], "Married": [1, 238.7, 334.7], "Registered partnership": [1, 326.2, 334.7], "Separated": [1, 146.0, 349.3], "Divorced": [1, 238.7, 349.3], "Widow(er)": [1, 326.2, 349.3], "Other": [1, 146.0, 363.7]}, "doc_type": {"Ordinary passport": [1, 65.5, 472.1], "Diplomatic passport": [1, 157.3, 472.1], "Service passport": [1, 263.5, 472.1], "Official passport": [1, 356.1, 472.1], "Special passport": [1, 65.5, 486.8], "Other": [1, 157.3, 486.8]}, "relation": {"Spouse": [1, 65.5, 620.0], "Child": [1, 177.5, 620.0], "Grandchild": [1, 254.2, 620.0], "Dependent ascendant": [1, 340.9, 620.0], "Registered partnership": [1, 65.5, 634.1], "Other": [1, 177.5, 634.1]}, "residence": {"No": [1, 65.5, 706.1], "Yes": [1, 65.5, 720.1]}, "purpose": {"Tourism": [2, 65.5, 96.2], "Business": [2, 141.9, 96.2], "Visiting family or friends": [2, 226.8, 96.2], "Cultural": [2, 362.9, 96.2], "Sports": [2, 65.5, 110.3], "Official visit": [2, 141.9, 110.3], "Medical reasons": [2, 226.8, 110.3], "Study": [2, 362.9, 110.3], "Airport transit": [2, 65.5, 124.5], "Other": [2, 141.9, 124.5]}, "entries": {"Single entry": [2, 65.5, 211.1], "Two entries": [2, 181.8, 211.1], "Multiple entries": [2, 313.9, 211.1]}, "fingerprints": {"No": [2, 65.5, 267.6], "Yes": [2, 115.9, 267.6]}, "payer": {"applicant": [2, 65.5, 515.3], "sponsor": [2, 292.3, 515.3]}, "sponsor_kind": {"referred": [2, 306.6, 529.3], "other": [2, 306.6, 543.7]}}, "support": {"left": {"cash": [2, 65.5, 558.1], "cheques": [2, 65.5, 572.5], "card": [2, 65.5, 586.6], "prepaid_accom": [2, 65.5, 600.6], "prepaid_transport": [2, 65.5, 615.0], "other": [2, 65.5, 629.0]}, "right": {"cash": [2, 292.3, 572.5], "accom_provided": [2, 292.3, 586.6], "all_expenses": [2, 292.3, 600.6], "prepaid_transport": [2, 292.3, 615.0], "other": [2, 292.3, 629.0]}}};

  var MAXW = {
    surname: 200, surname_birth: 150, first_names: 200, dob: 80, pob: 105, cob: 105,
    nationality: 125, nationality_birth: 125, other_nationalities: 125, parental: 480, nid: 170,
    doc_number: 60, issue_date: 55, valid_until: 55, issued_by: 70,
    eu_surname: 90, eu_first_names: 110, eu_dob: 70, eu_nationality: 100, eu_doc: 110,
    address: 250, phone: 95, residence_no: 90, residence_until: 55, occupation: 240, employer: 470,
    additional: 320, dest: 200, first_entry: 170, arrival: 130, departure: 130,
    fp_date: 85, fp_visa: 95, permit_by: 150, permit_from: 85, permit_until: 85,
    host_name: 270, host_addr: 260, host_phone: 85, company: 270, company_contact: 260, company_phone: 85,
    filler_name: 190, filler_phone: 70, filler_addr: 240, place_date: 200
  };
  var EXTRA = {
    civil_other: [1, 250, 366.6, 9, 150],
    doc_type_other: [1, 270, 489.8, 9, 120],
    relation_other: [1, 260, 637.0, 9, 120],
    purpose_other: [2, 300, 127.3, 9, 150],
    sponsor_other: [2, 430, 546.4, 9, 120]
  };
  var DATES = ['dob', 'issue_date', 'valid_until', 'residence_until', 'arrival', 'departure', 'fp_date', 'permit_from', 'permit_until', 'eu_dob'];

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
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 2.2;
          pg.drawLine({ start: { x: cx - s, y: cy - s }, end: { x: cx + s, y: cy + s }, thickness: 1.15, color: color });
          pg.drawLine({ start: { x: cx - s, y: cy + s }, end: { x: cx + s, y: cy - s }, thickness: 1.15, color: color });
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
      status('النموذج جاهز — راجعه ووقّع بالقلم في الصفحة الثالثة.');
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
