/* اختيار الدولة قبل النموذج */
(function () {
  'use strict';
  var READY = { se: true };        // نماذج شغالة جوه الصفحة دي
  // صفحات النماذج الرسمية لكل دولة — كل دولة صفحتها، والباقي بيتضاف هنا لما يجهز:
  // hu: '/hungary-form.html', at: '/austria-form.html', gr: '/greece-form.html',
  // it: '/italy-form.html', sk: '/slovakia-form.html', ch: '/switzerland-form.html', hr: '/croatia-form.html'
  var PAGES = { se: '/sweden-form.html' };

  var picker = document.getElementById('countryPicker');
  var panel = document.getElementById('countryPanel');
  var formWrap = document.getElementById('formWrap');
  var soonBox = document.getElementById('soonBox');
  var panelFlag = document.getElementById('panelFlag');
  var panelName = document.getElementById('panelName');
  var panelNote = document.getElementById('panelNote');
  var soonTitle = document.getElementById('soonTitle');
  var hint = document.getElementById('pickerHint');
  var current = null;

  function show(code, name, en, flagSrc) {
    current = code;
    panelFlag.src = flagSrc;
    panelFlag.alt = 'علم ' + name;
    panelName.textContent = 'نموذج ' + name + ' — ' + en;
    var ready = !!READY[code];
    if (ready) {
      panelNote.textContent = 'النموذج الرسمي الموحّد لتأشيرة شنغن. املأ بياناتك وهنطلعلك PDF مطبوع بنفس النموذج.';
      soonTitle.textContent = '';
    } else {
      panelNote.textContent = 'قريب';
      soonTitle.textContent = 'نموذج ' + name + ' قريب';
    }
    formWrap.hidden = !ready;
    soonBox.hidden = ready;
    picker.hidden = true;
    panel.hidden = false;
    if (hint) hint.textContent = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // لو فيه صفحة رسمية للدولة على الموقع، الكارت يودّي عليها
  function checkPages() {
    Object.keys(PAGES).forEach(function (code) {
      fetch(PAGES[code], { method: 'GET', cache: 'no-store' }).then(function (r) {
        if (!r.ok) return;
        var btn = document.querySelector('.country-btn[data-code="' + code + '"]');
        if (btn) { btn.dataset.href = PAGES[code]; btn.classList.add('has-page'); }
      }).catch(function () {});
    });
  }

  document.querySelectorAll('.country-btn').forEach(function (btn) {
    var img = btn.querySelector('.flag-img');
    if (img) img.src = btn.dataset.flag;
    btn.addEventListener('click', function () {
      if (btn.dataset.href) { window.location.href = btn.dataset.href; return; }
      show(btn.dataset.code, btn.dataset.name, btn.dataset.en, btn.dataset.flag);
    });
  });

  checkPages();

  var change = document.getElementById('changeCountry');
  if (change) change.addEventListener('click', function () {
    panel.hidden = true;
    picker.hidden = false;
    current = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.countryPicker = { current: function () { return current; } };
})();
