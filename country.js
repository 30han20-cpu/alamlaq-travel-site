/* اختيار الدولة — الصفحة دي اختيار بس، وكل دولة ليها صفحة نموذجها */
(function () {
  'use strict';

  // صفحات النماذج الرسمية لكل دولة — الباقي بيتضاف هنا لما يجهز:
  // hu: '/hungary-form.html', at: '/austria-form.html', gr: '/greece-form.html',
  // it: '/italy-form.html', sk: '/slovakia-form.html', ch: '/switzerland-form.html', hr: '/croatia-form.html'
  var PAGES = { se: '/sweden-form.html', hu: '/hungary-form.html', at: '/austria-form.html' };

  var picker = document.getElementById('countryPicker');
  var soonBox = document.getElementById('soonBox');
  var soonTitle = document.getElementById('soonTitle');
  var back = document.getElementById('changeCountry');

  function showSoon(name) {
    if (soonTitle) soonTitle.textContent = 'نموذج ' + name + ' قريب';
    if (soonBox) soonBox.hidden = false;
    if (back) back.hidden = false;
    if (picker) picker.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showPicker() {
    if (picker) picker.hidden = false;
    if (soonBox) soonBox.hidden = true;
    if (back) back.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // لو صفحة الدولة موجودة على الموقع، الكارت يودّي عليها
  function checkPages() {
    Object.keys(PAGES).forEach(function (code) {
      fetch(PAGES[code], { method: 'GET', cache: 'no-store' }).then(function (r) {
        if (!r.ok) return;
        var btn = document.querySelector('.country-btn[data-code="' + code + '"]');
        if (btn) btn.dataset.href = PAGES[code];
      }).catch(function () {});
    });
  }

  document.querySelectorAll('.country-btn').forEach(function (btn) {
    var img = btn.querySelector('.flag-img');
    if (img) img.src = btn.dataset.flag;
    btn.addEventListener('click', function () {
      if (btn.dataset.href) { window.location.href = btn.dataset.href; return; }
      showSoon(btn.dataset.name);
    });
  });

  if (back) back.addEventListener('click', showPicker);

  checkPages();
})();
