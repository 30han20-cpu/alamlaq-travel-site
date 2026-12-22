/* نموذج فيزا المجر — تعبئة النموذج الرسمي (6 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/hungary/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 207, 263, 9], "surname_birth": [1, 292, 323, 9], "first_names": [1, 236, 383, 9], "dob": [1, 75, 453, 9], "pob": [1, 187, 440, 9], "cob": [1, 187, 497, 9], "nationality": [1, 324, 450, 9], "nationality_birth": [1, 324, 528, 9], "other_nationalities": [1, 324, 585, 9], "parental": [1, 75, 762, 8], "nid": [2, 75, 145, 9], "doc_number": [2, 75, 335, 9], "issue_date": [2, 187, 335, 9], "valid_until": [2, 261, 335, 9], "issued_by": [2, 314, 335, 9], "eu_surname": [2, 195, 488, 9], "eu_first_names": [2, 261, 502, 9], "eu_dob": [2, 75, 584, 9], "eu_nationality": [2, 187, 584, 9], "eu_doc": [2, 314, 584, 9], "address": [3, 75, 100, 9], "phone": [3, 314, 100, 9], "residence_no": [3, 120, 250, 9], "residence_until": [3, 300, 250, 9], "occupation": [3, 192, 270, 9], "employer": [3, 75, 375, 8], "additional": [3, 298, 552, 9], "dest": [3, 75, 672, 9], "first_entry": [3, 261, 645, 9], "arrival": [4, 75, 116, 9], "departure": [4, 75, 172, 9], "fp_date": [4, 75, 265, 9], "fp_visa": [4, 200, 265, 9], "permit_by": [4, 151, 329, 9], "permit_from": [4, 207, 329, 9], "permit_until": [4, 262, 329, 9], "host_name": [4, 75, 410, 9], "host_addr": [4, 75, 515, 8], "host_phone": [4, 261, 490, 9], "company": [4, 75, 610, 9], "company_contact": [4, 75, 725, 8], "company_phone": [4, 261, 700, 9], "filler_name": [5, 75, 418, 9], "filler_addr": [5, 75, 470, 8], "filler_phone": [5, 261, 460, 9], "place_date": [6, 75, 515, 9]}, "checks": {"sex": {"Male": [1, 122.8, 647.3], "Female": [1, 122.8, 669.2], "Other": [1, 122.8, 691.2]}, "civil": {"Single": [1, 196.6, 647.3], "Married": [1, 240.8, 647.3], "Registered partnership": [1, 295.6, 647.3], "Separated": [1, 196.6, 663.1], "Divorced": [1, 260.3, 663.1], "Widow(er)": [1, 321.5, 663.1], "Other": [1, 390.2, 663.1]}, "doc_type": {"Ordinary passport": [2, 90.7, 206.3], "Diplomatic passport": [2, 190.4, 206.3], "Service passport": [2, 303.8, 206.3], "Official passport": [2, 398.9, 206.3], "Special passport": [2, 173.9, 222.5], "Other": [2, 90.7, 244.4]}, "relation": {"Spouse": [2, 90.7, 691.2], "Child": [2, 136.8, 691.2], "Grandchild": [2, 177.1, 691.2], "Dependent ascendant": [2, 244.8, 691.2], "Registered partnership": [2, 90.7, 713.2], "Other": [2, 208.4, 713.2]}, "residence": {"No": [3, 90.7, 205.6], "Yes": [3, 90.7, 227.5]}, "purpose": {"Tourism": [3, 75.6, 458.3], "Business": [3, 129.6, 458.3], "Visiting family or friends": [3, 188.6, 458.3], "Cultural": [3, 327.6, 458.3], "Sports": [3, 383.0, 458.3], "Official visit": [3, 109.4, 474.5], "Medical reasons": [3, 186.8, 474.5], "Study": [3, 281.2, 474.5], "Airport transit": [3, 325.8, 474.5], "Other": [3, 75.6, 490.3]}, "entries": {"Single entry": [3, 90.7, 757.1], "Two entries": [3, 162.4, 757.1], "Multiple entries": [3, 235.8, 757.1]}, "fingerprints": {"No": [4, 166.0, 227.2], "Yes": [4, 196.9, 227.2]}, "payer": {"applicant": [5, 75.6, 121.3], "sponsor": [5, 262.1, 124.2]}, "sponsor_kind": {"referred": [5, 284.4, 157.7], "other": [5, 285.8, 193.7]}}, "support": {"left": {"cash": [5, 75.6, 163.1], "cheques": [5, 75.6, 185.0], "card": [5, 75.6, 207.0], "prepaid_accom": [5, 75.6, 229.0], "prepaid_transport": [5, 75.6, 250.9], "other": [5, 75.6, 272.9]}, "right": {"cash": [5, 262.1, 252.0], "accom_provided": [5, 262.1, 274.0], "all_expenses": [5, 262.1, 295.9], "prepaid_transport": [5, 262.1, 329.8], "other": [5, 262.1, 351.7]}}, "extra": {"civil_other": [1, 225, 690, 8], "doc_type_other": [2, 290, 249, 8], "relation_other": [2, 244, 721, 8], "purpose_other": [3, 200, 498, 8], "sponsor_other": [5, 270, 215, 8], "support_left_other": [5, 200, 280, 8], "support_right_other": [5, 270, 365, 8]}, "maxw": {"surname": 200, "surname_birth": 110, "first_names": 170, "dob": 90, "pob": 110, "cob": 110, "nationality": 80, "nationality_birth": 80, "other_nationalities": 80, "parental": 330, "nid": 320, "doc_number": 100, "issue_date": 65, "valid_until": 56, "issued_by": 88, "eu_surname": 55, "eu_first_names": 140, "eu_dob": 130, "eu_nationality": 115, "eu_doc": 90, "address": 225, "phone": 88, "residence_no": 170, "residence_until": 100, "occupation": 210, "employer": 325, "additional": 105, "dest": 170, "first_entry": 140, "arrival": 320, "departure": 320, "fp_date": 115, "fp_visa": 200, "permit_by": 52, "permit_from": 48, "permit_until": 42, "host_name": 320, "host_addr": 170, "host_phone": 140, "company": 325, "company_contact": 170, "company_phone": 140, "filler_name": 310, "filler_addr": 170, "filler_phone": 140, "place_date": 320}};
  var MAXW = COORDS.maxw;
  var EXTRA = COORDS.extra;
  var DATES = ['dob', 'issue_date', 'valid_until', 'residence_until', 'arrival', 'departure', 'fp_date', 'permit_from', 'permit_until', 'eu_dob'];
  var EU_SKIP = ['occupation', 'employer', 'host_name', 'host_addr', 'host_phone', 'company', 'company_contact', 'company_phone'];

  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? String(el.value || '').trim() : ''; }
  function status(msg, kind) {
    var el = $('formStatus');
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-status' + (kind ? ' ' + kind : '');
  }
  function latin(v) { return String(v || '').replace(/[\u0600-\u06FF]/g, '').replace(/\s+/g, ' ').trim(); }
  function pad(n) { return String(n).length === 1 ? '0' + n : String(n); }

  function normDate(v) {
    if (!v) return '';
    var s = String(v).trim().replace(/[.\/]/g, '-').replace(/\s+/g, '');
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return pad(m[3]) + '-' + pad(m[2]) + '-' + m[1];
    m = s.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (m) return pad(m[1]) + '-' + pad(m[2]) + '-' + m[3];
    return s;
  }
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
    d.support_left_other = d.support_applicant.indexOf('other') >= 0 ? latin(val('support_left_other_text')) : '';
    d.support_right_other = d.support_sponsor.indexOf('other') >= 0 ? latin(val('support_right_other_text')) : '';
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
    if (!d.payer && !euFamily) missing.push('مين بيغطي التكاليف (32)');
    if (missing.length) return 'ناقص: ' + missing.join('، ') + '.';
    var bad = DATES.filter(function (k) { return d[k] && !validDate(d[k]); });
    if (bad.length) return 'التواريخ لازم تكون بصيغة يوم-شهر-سنة (DD-MM-YYYY): ' + bad.join(', ') + '.';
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
          if (euFamily && EU_SKIP.indexOf(k) >= 0) return;
          var m = COORDS.text[k];
          pages[m[0] - 1].drawText(fit(v, font, m[3], MAXW[k] || 200), { x: m[1], y: PAGE_H - m[2], size: m[3], font: font, color: color });
        });
        Object.keys(EXTRA).forEach(function (k) {
          var v = d[k];
          if (!v) return;
          var e = EXTRA[k];
          pages[e[0] - 1].drawText(fit(v, font, e[3], 130), { x: e[1], y: PAGE_H - e[2], size: e[3], font: font, color: color });
        });
        function tick(c) {
          if (!c) return;
          var pg = pages[c[0] - 1];
          var cx = c[1], cy = PAGE_H - c[2], s = 2.2;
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
        if (!euFamily) {
          tick((COORDS.checks.payer || {})[d.payer]);
          tick((COORDS.checks.sponsor_kind || {})[d.sponsor_kind]);
          d.support_applicant.forEach(function (p) { tick((COORDS.support.left || {})[p]); });
          d.support_sponsor.forEach(function (p) { tick((COORDS.support.right || {})[p]); });
        }
        d.purpose.forEach(function (p) { tick((COORDS.checks.purpose || {})[p]); });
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
      var name = 'hungary-visa-' + (d.surname || 'applicant').replace(/\s+/g, '-').toLowerCase() + '.pdf';
      var dl = $('downloadLink');
      if (dl) { dl.href = url; dl.download = name; dl.hidden = false; }
      if (openInTab) window.open(url, '_blank');
      status('النموذج جاهز — راجعه ووقّع بالقلم في الصفحة السادسة.');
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
      if (euSection) euSection.classList.toggle('is-hidden', !euFamily);
      [workSection, hostSection, costSection].forEach(function (sec) {
        if (!sec) return;
        sec.classList.toggle('is-hidden', euFamily);
        sec.querySelectorAll('input, select, textarea').forEach(function (i) { i.disabled = euFamily; });
      });
    }
    if (eu) eu.addEventListener('change', syncEu);
    syncEu();

    [['civil', 'civil_other'], ['doc_type', 'doc_type_other'], ['relation', 'relation_other']].forEach(function (pair) {
      var box = $(pair[1]);
      document.querySelectorAll('input[name="' + pair[0] + '"]').forEach(function (r) {
        r.addEventListener('change', function () { if (box) box.classList.toggle('is-hidden', r.value !== 'Other' || !r.checked); });
      });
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
    [['support_applicant', 'supportLeftOther'], ['support_sponsor', 'supportRightOther']].forEach(function (pair) {
      var box = $(pair[1]);
      document.querySelectorAll('input[name="' + pair[0] + '"]').forEach(function (r) {
        r.addEventListener('change', function () {
          var on = document.querySelector('input[name="' + pair[0] + '"][value="other"]');
          if (box) box.classList.toggle('is-hidden', !(on && on.checked));
        });
      });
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
