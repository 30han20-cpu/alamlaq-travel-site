/* نموذج فيزا سويسرا — تعبئة النموذج الرسمي (6 صفحات) في المتصفح باستخدام pdf-lib */
(function () {
  'use strict';

  var PDF_URL = '/assets/switzerland/visa-form.pdf';
  var PAGE_H = 842.52;
  var CHECK_FIELDS = [[1, 56, 634.7, "Male  männlich"], [1, 56, 654.6, "Female  weiblich"], [1, 55.9, 677.9, "Divers  divers"], [1, 245, 636.5, "Single ledig"], [1, 245, 652.3, "Married"], [1, 245, 677.4, "Separated"], [1, 245, 702.6, "Divorced"], [1, 245, 727.8, "Widower"], [1, 321.4, 636.6, "Registered Partnership"], [1, 321.4, 661.9, "Other please specify"], [2, 70.2, 637.7, "Spouse  Ehegatte"], [2, 70.2, 650.7, "Child  Kind"], [2, 70.2, 663.6, "Grandchild  Enkelkind"], [2, 209.3, 638.9, "Dependent ascendant"], [2, 209.3, 660.9, "Registered Partnership  eingetragener Partner"], [2, 209.3, 673.8, "Other  Sonstiges"], [3, 70.1, 185.5, "No  Nein"], [3, 70.1, 204.6, "Yes Residence permit or equivalent  Ja Aufenthaltstitel oder gleichwertiges Dokument"], [3, 71.8, 422.7, "Visit of family or friends  Besuch von Familienangehörigen oder Freunden"], [3, 71.8, 442.3, "Tourism  Tourismus"], [3, 71.8, 458.3, "Business  Geschäftsreise"], [3, 71.8, 474.2, "Cultural  Kultur"], [3, 71.8, 490.1, "Official visit  Offizieller Besuch"], [3, 71.8, 505.9, "Study  Studium"], [3, 245.9, 442.8, "Medical reasons  Gesundheitliche Gründe"], [3, 245.9, 458.5, "Sports  Sport"], [3, 245.9, 474.2, "Airport transit  Flughafentransit"], [3, 245.9, 489.9, "Other please specify  Sonstiges bitte nähere"], [3, 71.2, 722.1, "Single entry  Einmalige Einreise"], [3, 71.2, 735.1, "Two entries  Zweimalige Einreise"], [3, 71.2, 748.1, "Multiple entries  Mehrfache Einreise"], [4, 56.8, 645.6, "by the applicant himselfherself"], [4, 57.4, 702.6, "Cash  Bargeld"], [4, 57.1, 717.3, "Travellers cheques  Reiseschecks"], [4, 57.1, 733.2, "Credit Card  Kreditkarte"], [4, 57.1, 748.7, "Prepaid accommodation  Im Voraus bezahlte Unterkunft"], [4, 57.1, 764.4, "Prepaid transport  Im Voraus bezahlte Beförderung"], [4, 57.1, 781.2, "Other please specify  Sonstiges bitte nähere Angaben"], [5, 75, 72.3, "by a sponsor host company organisation please specify"], [5, 75, 125.1, "referred to in field 31 or 32"], [5, 75, 157.4, "other please specify"], [5, 75, 256.3, "Cash  Bargeld_2"], [5, 75, 274.3, "Accommodation provided"], [5, 75, 300.2, "All expenses covered during the stay"], [5, 75, 333.3, "Prepaid transport  Im Voraus bezahlte Beförderung_2"], [5, 75, 350.6, "Other please specify  Sonstiges bitte nähere Angaben_2"], [2, 70.6, 237.8, "Kontrollkästchen3"], [2, 70.7, 251.1, "Kontrollkästchen4"], [2, 70.5, 263.9, "Kontrollkästchen5"], [2, 253.5, 238.8, "Kontrollkästchen6"], [2, 253.5, 250.9, "Kontrollkästchen7"], [2, 253.6, 263.6, "Kontrollkästchen8"], [4, 72.2, 177.5, "Kontrollkästchen9"], [4, 170, 177.2, "Kontrollkästchen10"]];
  var COORDS = {"text": {"surname": [1, 53, 350, 9], "surname_birth": [1, 53, 400, 9], "first_names": [1, 53, 440, 9], "dob": [1, 53, 520, 9], "pob": [1, 205, 490, 9], "cob": [1, 205, 580, 9], "nationality": [1, 328, 490, 9], "nationality_birth": [1, 328, 545, 9], "other_nationalities": [1, 328, 600, 9], "parental": [2, 53, 120, 9], "nid": [2, 53, 200, 9], "doc_number": [2, 66, 370, 9], "issue_date": [2, 190, 370, 9], "valid_until": [2, 290, 370, 9], "issued_by": [2, 390, 370, 9], "eu_surname": [2, 66, 480, 9], "eu_first_names": [2, 250, 480, 9], "eu_dob": [2, 66, 545, 9], "eu_nationality": [2, 250, 545, 9], "eu_doc": [2, 328, 545, 9], "address": [3, 53, 120, 9], "phone": [3, 340, 120, 9], "residence_no": [3, 82, 245, 8], "residence_until": [3, 250, 245, 8], "occupation": [3, 53, 285, 9], "employer": [3, 53, 380, 9], "additional": [3, 53, 600, 9], "dest": [3, 66, 690, 9], "first_entry": [3, 350, 690, 9], "arrival": [4, 53, 135, 9], "departure": [4, 300, 135, 9], "fp_date": [4, 212, 198, 9], "fp_visa": [4, 315, 214, 9], "permit_by": [4, 66, 280, 8], "permit_from": [4, 190, 280, 8], "permit_until": [4, 290, 280, 8], "host_name": [4, 66, 360, 9], "host_addr": [4, 66, 425, 9], "host_phone": [4, 400, 425, 8], "company": [4, 66, 500, 9], "company_contact": [4, 66, 585, 8], "company_phone": [4, 400, 585, 8], "filler_name": [5, 53, 425, 9], "filler_addr": [5, 53, 520, 9], "filler_phone": [5, 300, 520, 8], "place_date": [6, 53, 725, 9]}, "checks": {"sex": {"Male": [1, 56.1, 634.5], "Female": [1, 56.0, 654.4], "Other": [1, 56.0, 677.6]}, "civil": {"Single": [1, 245.1, 636.3], "Married": [1, 245.1, 652.1], "Registered partnership": [1, 321.2, 636.4], "Separated": [1, 245.1, 677.3], "Divorced": [1, 245.1, 702.5], "Widow(er)": [1, 245.1, 727.7], "Other": [1, 321.4, 661.8]}, "doc_type": {"Ordinary passport": [2, 70.7, 237.7], "Diplomatic passport": [2, 253.5, 238.8], "Service passport": [2, 70.5, 250.1], "Official passport": [2, 253.5, 250.1], "Special passport": [2, 70.5, 262.3], "Other": [2, 253.5, 262.3]}, "relation": {"Spouse": [2, 70.2, 637.5], "Child": [2, 70.2, 650.7], "Grandchild": [2, 70.2, 663.4], "Dependent ascendant": [2, 209.1, 638.8], "Registered partnership": [2, 209.1, 660.7], "Other": [2, 209.1, 673.7]}, "residence": {"No": [3, 70.2, 185.3], "Yes": [3, 70.0, 204.6]}, "purpose": {"Visiting family or friends": [3, 71.6, 422.5], "Tourism": [3, 71.6, 442.3], "Business": [3, 71.6, 458.1], "Cultural": [3, 71.8, 474.1], "Official visit": [3, 71.6, 490.0], "Study": [3, 71.6, 505.8], "Medical reasons": [3, 245.8, 442.6], "Sports": [3, 245.8, 458.5], "Airport transit": [3, 245.8, 474.1], "Other": [3, 245.8, 489.8]}, "entries": {"Single entry": [3, 71.3, 721.9], "Two entries": [3, 71.3, 734.9], "Multiple entries": [3, 71.3, 747.8]}, "fingerprints": {"No": [4, 72.2, 177.9], "Yes": [4, 170.0, 177.9]}, "payer": {"applicant": [4, 56.7, 645.4], "sponsor": [5, 74.8, 72.3]}, "sponsor_kind": {"referred": [5, 74.8, 125.2], "other": [5, 74.8, 157.4]}}, "support": {"left": {"cash": [4, 57.2, 702.5], "cheques": [4, 57.2, 717.2], "card": [4, 57.2, 733.1], "prepaid_accom": [4, 57.2, 748.5], "prepaid_transport": [4, 57.2, 764.2], "other": [4, 57.2, 780.9]}, "right": {"cash": [5, 74.8, 256.2], "accom_provided": [5, 74.8, 274.2], "all_expenses": [5, 74.8, 300.1], "prepaid_transport": [5, 74.8, 333.2], "other": [5, 74.8, 350.5]}}};

  var MAXW = {"surname": 390, "surname_birth": 390, "first_names": 390, "dob": 130, "pob": 110, "cob": 110, "nationality": 115, "nationality_birth": 115, "other_nationalities": 115, "parental": 400, "nid": 350, "doc_number": 110, "issue_date": 90, "valid_until": 80, "issued_by": 55, "eu_surname": 170, "eu_first_names": 170, "eu_dob": 170, "eu_nationality": 70, "eu_doc": 115, "address": 300, "phone": 100, "residence_no": 150, "residence_until": 90, "occupation": 390, "employer": 390, "additional": 390, "dest": 280, "first_entry": 95, "arrival": 230, "departure": 140, "fp_date": 100, "fp_visa": 150, "permit_by": 110, "permit_from": 90, "permit_until": 70, "host_name": 380, "host_addr": 320, "host_phone": 90, "company": 380, "company_contact": 250, "company_phone": 90, "filler_name": 380, "filler_addr": 240, "filler_phone": 100, "place_date": 230};
  var EXTRA = {"civil_other": [1, 400, 668, 8, 50], "doc_type_other": [2, 350, 272, 8, 90], "relation_other": [2, 300, 677, 8, 140], "purpose_other": [3, 330, 493, 8, 110], "sponsor_other": [5, 300, 163, 8, 140]};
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
        var form = null;
        try { form = doc.getForm(); } catch (e) { form = null; }
        function tick(pos) {
          if (!pos) return;
          if (form) {
            var best = null, bd = 99;
            for (var i = 0; i < CHECK_FIELDS.length; i++) {
              var f = CHECK_FIELDS[i];
              if (f[0] !== pos[0]) continue;
              var dd = Math.abs(f[1] - pos[1]) + Math.abs(f[2] - pos[2]);
              if (dd < bd) { bd = dd; best = f; }
            }
            if (false && best && bd <= 6) {
              try { form.getCheckBox(best[3]).check(); return; } catch (e) {}
            }
          }
          var pg = pages[pos[0] - 1], cx = pos[1], cy = PAGE_H - pos[2], s = 2.4;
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
