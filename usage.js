/* ============================================================
   العملاق ترافيل — تتبّع استخدام نماذج التأشيرات
   بيسجّل حدثين بس: «فتح الصفحة» و«تكميل النموذج» (الاسم + الدولة + الطريقة + الوقت).
   مفيش أي بيانات جواز أو رقم قومي بتتبعت.
   ============================================================ */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://rdayrbnpeoariyogdynz.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkYXlyYm5wZW9hcml5b2dkeW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTk4NDksImV4cCI6MjExMzA3NTg0OX0.l9iX2MdjEUNN8ckff1oxCL1tFGKJ8CJq5DQUNNX4F7U';

  // صفحات النماذج → [كود الدولة, الاسم بالعربي]
  var PAGES = {
    sweden:      ['se', 'السويد'],
    hungary:     ['hu', 'المجر'],
    austria:     ['at', 'أوستريا'],
    switzerland: ['ch', 'سويسرا'],
    slovakia:    ['sk', 'سلوفاكيا'],
    croatia:     ['hr', 'كرواتيا'],
    greece:      ['gr', 'اليونان'],
    italy:       ['it', 'إيطاليا'],
    portugal:    ['pt', 'البرتغال'],
    spain:       ['es', 'إسبانيا'],
    france:      ['fr', 'فرنسا'],
    germany:     ['de', 'ألمانيا'],
    netherlands: ['nl', 'هولندا'],
    belgium:     ['be', 'بلجيكا'],
    'czech-republic': ['cz', 'التشيك'],
    poland:      ['pl', 'بولندا'],
    denmark:     ['dk', 'الدنمارك'],
    norway:      ['no', 'النرويج'],
    finland:     ['fi', 'فنلندا']
  };

  // بنسجّل على صفحات النماذج بس، مش على صفحة اختيار الدولة
  var m = location.pathname.match(/\/([a-z-]+)-form\.html$/i);
  var page = m ? PAGES[m[1].toLowerCase()] : null;
  if (!page) return;
  var code = page[0];
  var countryName = page[1];

  function sessionId() {
    try {
      var k = 'alamlaq_sid';
      var v = localStorage.getItem(k);
      if (!v) {
        v = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(k, v);
      }
      return v;
    } catch (e) { return ''; }
  }

  function once(key) {
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
      return true;
    } catch (e) { return true; }
  }

  var sid = sessionId();

  function rpc(fn, body) {
    if (!window.fetch) return;
    try {
      fetch(SUPABASE_URL + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        keepalive: true,
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) {}
  }

  function track(kind, name, method) {
    rpc('alamlaq_form_track', {
      p_country: code,
      p_country_name: countryName,
      p_kind: kind,
      p_name: name || null,
      p_method: method || null,
      p_session: sid
    });
  }

  // 1) فتح الصفحة — مرة واحدة لكل جلسة لكل دولة
  if (once('alamlaq_open_' + code)) track('open');

  // 2) تكميل النموذج — لما الـPDF يبقى جاهز فعلاً واسم صاحب الطلب مكتوب
  var sent = false;
  var tries = 0;

  function nameNow() {
    var s = document.getElementById('surname');
    var f = document.getElementById('first_names');
    var v = ((s && s.value) || '') + ' ' + ((f && f.value) || '');
    return v.replace(/\s+/g, ' ').trim();
  }

  function methodNow() {
    var box = document.getElementById('autofillNotice');
    var used = document.querySelector('.autofilled');
    return (used || (box && !box.hidden)) ? 'mrz' : 'manual';
  }

  function check() {
    if (sent) return true;
    var dl = document.getElementById('downloadLink');
    var nm = nameNow();
    if (!nm) return false;
    if (!dl || dl.hidden || !dl.getAttribute('href')) return false;
    sent = true;
    track('fill', nm, methodNow());
    return true;
  }

  // أزرار الطباعة والتنزيل هي نقطة البداية لتجهيز الـPDF
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (!t.closest('#printBtn, #downloadBtn')) return;
    tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (check() || tries > 30) clearInterval(iv);
    }, 1000);
  }, true);
})();
