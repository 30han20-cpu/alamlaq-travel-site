(function () {
  'use strict';

  var WHATSAPP = '201509025388';
  var form = document.getElementById('requestForm');
  var nameEl = document.getElementById('name');
  var phoneEl = document.getElementById('phone');
  var serviceEl = document.getElementById('service');
  var detailsEl = document.getElementById('details');
  var done = document.getElementById('formDone');
  var fallback = document.getElementById('fallbackLink');
  var yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function showError(field, on) {
    var el = form.querySelector('[data-error-for="' + field + '"]');
    if (el) el.hidden = !on;
    var input = document.getElementById(field);
    if (input) {
      if (on) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function normalizePhone(raw) {
    var digits = (raw || '').replace(/[^\d+]/g, '');
    if (digits.indexOf('+20') === 0) digits = '0' + digits.slice(3);
    else if (digits.indexOf('0020') === 0) digits = '0' + digits.slice(4);
    else if (digits.indexOf('20') === 0 && digits.length === 12) digits = '0' + digits.slice(2);
    return digits;
  }

  function validPhone(digits) {
    return /^01[0125]\d{8}$/.test(digits);
  }

  function buildMessage(data) {
    var lines = ['طلب خدمة من موقع العملاق ترافيل', 'الاسم: ' + data.name, 'الموبايل: ' + data.phone, 'الخدمة: ' + data.service];
    if (data.details) lines.push('التفاصيل: ' + data.details);
    return lines.join('\n');
  }

  // لو المستخدم جاي من صفحة الفنادق بزرار «احجز الآن»
  try {
    var qs = new URLSearchParams(window.location.search);
    var hotelName = qs.get('hotel');
    if (hotelName && serviceEl) {
      var cityName = qs.get('city') || '';
      serviceEl.value = 'حجز فنادق';
      if (detailsEl) {
        detailsEl.value = 'عايز أحجز في فندق: ' + hotelName + (cityName ? ' - ' + cityName : '') + '\nالتواريخ: ';
      }
      var target = document.getElementById('request');
      window.setTimeout(function () {
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (nameEl) nameEl.focus({ preventScroll: true });
      }, 250);
    }
  } catch (e) {}

  document.querySelectorAll('[data-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (serviceEl) serviceEl.value = btn.getAttribute('data-service');
      var target = document.getElementById('request');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(function () { if (nameEl) nameEl.focus({ preventScroll: true }); }, 450);
    });
  });

  [nameEl, phoneEl, serviceEl].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () { showError(el.id, false); });
    el.addEventListener('change', function () { showError(el.id, false); });
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = (nameEl.value || '').trim();
      var phone = normalizePhone(phoneEl.value);
      var service = serviceEl.value;
      var details = (detailsEl.value || '').trim();

      var nameOk = name.length >= 2;
      var phoneOk = validPhone(phone);
      var serviceOk = service !== '';
      showError('name', !nameOk);
      showError('phone', !phoneOk);
      showError('service', !serviceOk);
      if (!nameOk || !phoneOk || !serviceOk) {
        var firstBad = !nameOk ? nameEl : (!phoneOk ? phoneEl : serviceEl);
        if (firstBad) firstBad.focus();
        return;
      }

      var text = buildMessage({ name: name, phone: phone, service: service, details: details });
      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
      if (fallback) fallback.href = url;
      if (done) done.hidden = false;
      window.open(url, '_blank', 'noopener');
    });
  }
})();
