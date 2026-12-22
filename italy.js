/* نموذج فيزا إيطاليا — تعبئة النموذج الرسمي (5 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/italy/visa-form.pdf';
  var PAGE_H = 841.92;
  var COORDS = {"text": {"surname": [1, 60, 356, 10], "surname_birth": [1, 60, 390, 10], "first_names": [1, 60, 420, 10], "dob": [1, 60, 452, 10], "pob": [1, 195, 452, 10], "nationality": [1, 300, 452, 10], "nationality_birth": [1, 230, 500, 10], "other_nationalities": [1, 230, 545, 10], "parental": [1, 60, 690, 9], "nid": [1, 60, 778, 10], "doc_number": [2, 60, 228, 10], "issue_date": [2, 200, 200, 10], "valid_until": [2, 280, 200, 10], "issued_by": [2, 345, 230, 10], "eu_surname": [2, 60, 305, 10], "eu_first_names": [2, 200, 305, 10], "eu_dob": [2, 60, 355, 10], "eu_nationality": [2, 200, 355, 10], "eu_doc": [2, 285, 355, 10], "phone": [2, 270, 498, 10], "address": [2, 60, 520, 10], "residence_no": [2, 210, 594, 9], "residence_until": [2, 210, 606, 9], "occupation": [2, 60, 630, 10], "employer": [2, 60, 668, 9], "additional": [2, 60, 745, 10], "first_entry": [2, 250, 780, 10], "dest": [2, 60, 815, 10], "arrival": [3, 60, 160, 10], "departure": [3, 300, 168, 10], "fp_date": [3, 60, 235, 10], "fp_visa": [3, 250, 235, 10], "permit_by": [3, 180, 298, 9], "permit_from": [3, 200, 298, 9], "permit_until": [3, 90, 308, 9], "host_name": [3, 60, 355, 10], "host_phone": [3, 285, 390, 9], "host_addr": [3, 60, 435, 10], "company": [3, 60, 470, 10], "company_phone": [3, 330, 512, 9], "company_contact": [3, 60, 535, 10], "filler_name": [3, 60, 782, 10], "filler_addr": [4, 60, 120, 10], "filler_phone": [4, 285, 90, 9], "place_date": [4, 60, 745, 10]}, "checks": {"sex": {"Male": [1, 42.8, 573.9], "Female": [1, 42.8, 584.2], "Other": [1, 42.8, 594.6]}, "civil": {"Single": [1, 141.0, 573.9], "Married": [1, 241.3, 573.9], "Separated": [1, 338.2, 573.9], "Divorced": [1, 141.0, 584.2], "Widow(er)": [1, 228.4, 584.2], "Other": [1, 306.6, 584.2]}, "doc_type": {"Ordinary": [2, 44.4, 101.3], "Diplomatic": [2, 44.4, 111.6], "Service": [2, 44.4, 121.9], "Official": [2, 44.4, 132.2], "Special": [2, 44.4, 142.7], "Other": [2, 44.4, 153.0]}, "purpose": {"Tourism": [2, 62.0, 686.0], "Business": [2, 125.5, 686.0], "Visiting family/friends": [2, 173.5, 686.0], "Cultural": [2, 347.3, 686.0], "Sports": [2, 62.0, 696.3], "Official visit": [2, 125.6, 696.3], "Medical": [2, 231.7, 696.3], "Study": [2, 344.7, 696.3], "Airport transit": [2, 62.0, 706.6], "Other": [2, 62.0, 716.9]}, "entries": {"One": [2, 436.1, 629.0], "Two": [2, 436.1, 640.8], "Multiple": [2, 433.8, 652.8]}, "payer": {"applicant": [3, 48.7, 603.3], "sponsor": [3, 240.1, 602.4]}}, "support": {"left": {"cash": [3, 48.7, 624.6], "cheques": [3, 48.7, 636.0], "card": [3, 48.7, 657.1], "prepaid_accom": [3, 48.7, 668.5], "prepaid_transport": [3, 48.7, 680.0], "other": [3, 48.7, 691.4]}, "right": {"cash": [3, 240.1, 637.6], "accom_provided": [3, 240.1, 658.8], "all_expenses": [3, 240.1, 678.2], "prepaid_transport": [3, 240.1, 688.7], "other": [3, 240.1, 699.3]}}};

  var MAXW = {"surname": 430, "surname_birth": 430, "first_names": 430, "dob": 100, "pob": 120, "nationality": 120, "nationality_birth": 150, "other_nationalities": 150, "parental": 430, "nid": 300, "doc_number": 120, "issue_date": 90, "valid_until": 90, "issued_by": 120, "eu_surname": 130, "eu_first_names": 130, "eu_dob": 120, "eu_nationality": 100, "eu_doc": 130, "phone": 140, "address": 430, "residence_no": 120, "residence_until": 120, "occupation": 300, "employer": 330, "additional": 430, "first_entry": 140, "dest": 250, "arrival": 220, "departure": 220, "fp_date": 150, "fp_visa": 150, "permit_by": 100, "permit_from": 80, "permit_until": 80, "host_name": 350, "host_phone": 130, "host_addr": 350, "company": 350, "company_phone": 120, "company_contact": 330, "filler_name": 300, "filler_addr": 430, "filler_phone": 140, "place_date": 220};
  var EXTRA = {"civil_other": [1, 320, 600, 9, 90], "doc_type_other": [2, 200, 168, 9, 180], "purpose_other": [2, 140, 730, 9, 160], "support_other_left": [3, 150, 700, 9, 90], "support_other_right": [3, 300, 710, 9, 90]};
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
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 1.25;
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
