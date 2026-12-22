/* اختيار الدولة قبل النموذج */
(function () {
  'use strict';
  var READY = { se: true }; // النماذج الجاهزة؛ الباقي بيظهر «قريب»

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
      panelNote.textContent = 'النموذج الرسمي الموحّد لتأشيرة شنغن (5 صفحات). املأ بياناتك وهنطلعلك PDF مطبوع بنفس النموذج.';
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

  document.querySelectorAll('.country-btn').forEach(function (btn) {
    var img = btn.querySelector('.flag-img');
    if (img) img.src = btn.dataset.flag;
    btn.addEventListener('click', function () {
      show(btn.dataset.code, btn.dataset.name, btn.dataset.en, btn.dataset.flag);
    });
  });

  var change = document.getElementById('changeCountry');
  if (change) change.addEventListener('click', function () {
    panel.hidden = true;
    picker.hidden = false;
    current = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.countryPicker = { current: function () { return current; } };
})();
