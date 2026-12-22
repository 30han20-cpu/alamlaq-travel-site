/* لوحة متابعة النماذج — العملاق ترافيل */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://rdayrbnpeoariyogdynz.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkYXlyYm5wZW9hcml5b2dkeW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTk4NDksImV4cCI6MjExMzA3NTg0OX0.l9iX2MdjEUNN8ckff1oxCL1tFGKJ8CJq5DQUNNX4F7U';
  var TOKEN_KEY = 'alamlaq_admin_token';
  var NAMES = {
    se: 'السويد', hu: 'المجر', at: 'أوستريا', sk: 'سلوفاكيا', ch: 'سويسرا', hr: 'كرواتيا',
    gr: 'اليونان', it: 'إيطاليا', pt: 'البرتغال', es: 'إسبانيا', fr: 'فرنسا', de: 'ألمانيا',
    nl: 'هولندا', be: 'بلجيكا', cz: 'التشيك', pl: 'بولندا', dk: 'الدنمارك', no: 'النرويج',
    fi: 'فنلندا', schengen: 'شنغن — النموذج العام'
  };

  var $ = function (id) { return document.getElementById(id); };
  var state = { token: '', data: null };

  function rpc(fn, body) {
    return fetch(SUPABASE_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function countryName(row) {
    return NAMES[row.country_code] || row.country_name || String(row.country_code || '').toUpperCase();
  }

  function pct(a, b) {
    if (!b) return '—';
    return Math.round((a / b) * 100) + '%';
  }

  /* ---------- الدخول ---------- */
  function showLogin() {
    $('loginView').hidden = false;
    $('dashView').hidden = true;
    $('topActions').hidden = true;
  }

  function showDash() {
    $('loginView').hidden = true;
    $('dashView').hidden = false;
    $('topActions').hidden = false;
  }

  function login(pw) {
    var btn = $('loginBtn');
    btn.disabled = true;
    $('loginError').hidden = true;
    return rpc('alamlaq_admin_login', { p_password: pw }).then(function (token) {
      if (!token) throw new Error('bad-password');
      state.token = token;
      try { sessionStorage.setItem(TOKEN_KEY, token); } catch (e) {}
      $('pw').value = '';
      showDash();
      return load();
    }).catch(function (err) {
      $('loginError').hidden = false;
      if (String(err.message) === 'bad-password') $('loginError').textContent = 'كلمة السر غلط. جرّب تاني.';
      else $('loginError').textContent = 'مش قادر أوصل للسيرفر. جرّب تاني بعد شوية.';
      showLogin();
    }).then(function () { btn.disabled = false; });
  }

  function logout() {
    state.token = '';
    state.data = null;
    try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) {}
    showLogin();
  }

  /* ---------- التحميل ---------- */
  function load() {
    if (!state.token) return Promise.resolve();
    $('refreshBtn').disabled = true;
    return rpc('alamlaq_admin_data', { p_token: state.token }).then(function (d) {
      state.data = d;
      render();
    }).catch(function () {
      // التوكن انتهت صلاحيته أو حصل خطأ
      state.token = '';
      try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) {}
      showLogin();
      $('loginError').hidden = false;
      $('loginError').textContent = 'انتهت الجلسة. ادخل بكلمة السر تاني.';
    }).then(function () { $('refreshBtn').disabled = false; });
  }

  /* ---------- العرض ---------- */
  function render() {
    var d = state.data || {};
    var t = d.totals || {};
    $('updated').textContent = d.generated_at ? 'آخر تحديث ' + d.generated_at : '';

    $('cards').innerHTML = [
      card(t.fills, 'كمّل النموذج', 'إجمالي', true),
      card(t.opens, 'فتح الصفحة', 'إجمالي'),
      card(t.visitors, 'زائر', 'أجهزة مختلفة'),
      card(pct(t.fills, t.opens), 'نسبة الإكمال', 'من الفتح للتكميل'),
      card(t.today, 'النهاردة', 'تكميل'),
      card(t.week, 'آخر ٧ أيام', 'تكميل')
    ].join('');

    // حسب الدولة
    var rows = d.countries || [];
    var tb = $('countryTable').querySelector('tbody');
    tb.innerHTML = rows.map(function (r) {
      return '<tr>' +
        '<td><strong>' + esc(countryName(r)) + '</strong></td>' +
        '<td>' + (r.opens || 0) + '</td>' +
        '<td>' + (r.fills || 0) + '</td>' +
        '<td>' + pct(r.fills, r.opens) + '</td>' +
        '<td>' + (r.mrz || 0) + '</td>' +
        '<td class="dash-mono">' + esc(r.last_seen || '—') + '</td>' +
        '</tr>';
    }).join('');
    $('countryEmpty').hidden = rows.length > 0;

    // طريقة الملء
    var mrz = t.mrz || 0, manual = t.manual || 0, all = mrz + manual;
    $('methodBox').innerHTML =
      methodRow('قراءة صورة الجواز', mrz, all, '') +
      methodRow('كتابة يدوية', manual, all, 'gold');

    // الأسماء
    renderFills();
  }

  function card(value, label, sub, accent) {
    return '<div class="dash-card' + (accent ? ' accent' : '') + '">' +
      '<b>' + (value == null ? 0 : value) + '</b>' +
      '<span>' + esc(label) + '</span>' +
      '<small>' + esc(sub || '') + '</small></div>';
  }

  function methodRow(label, value, total, cls) {
    var w = total ? Math.round((value / total) * 100) : 0;
    return '<div class="dash-method-row">' +
      '<div class="dash-method-top"><span>' + esc(label) + '</span><b>' + value + ' (' + pct(value, total) + ')</b></div>' +
      '<div class="dash-bar"><i class="' + cls + '" style="width:' + w + '%"></i></div></div>';
  }

  function renderFills() {
    var q = ($('search').value || '').trim().toLowerCase();
    var rows = (state.data && state.data.fills) || [];
    var shown = rows.filter(function (r) {
      if (!q) return true;
      return String(r.full_name || '').toLowerCase().indexOf(q) >= 0 ||
             countryName(r).toLowerCase().indexOf(q) >= 0 ||
             String(r.country_code || '').toLowerCase().indexOf(q) >= 0;
    });

    var tb = $('fillsTable').querySelector('tbody');
    tb.innerHTML = shown.map(function (r, i) {
      var meth = r.method === 'mrz'
        ? '<span class="dash-pill mrz">قراءة الجواز</span>'
        : '<span class="dash-pill manual">يدوي</span>';
      return '<tr>' +
        '<td class="dash-mono">' + (i + 1) + '</td>' +
        '<td class="dash-name">' + esc(r.full_name || '—') + '</td>' +
        '<td>' + esc(countryName(r)) + '</td>' +
        '<td>' + meth + '</td>' +
        '<td class="dash-mono">' + esc(r.at || '') + '</td>' +
        '</tr>';
    }).join('');

    $('fillsEmpty').hidden = shown.length > 0;
    $('fillCount').textContent = rows.length ? (shown.length + ' من ' + rows.length) : '';
  }

  /* ---------- CSV ---------- */
  function downloadCsv() {
    var rows = (state.data && state.data.fills) || [];
    var lines = [['الاسم', 'الدولة', 'طريقة الملء', 'التاريخ والوقت']];
    rows.forEach(function (r) {
      lines.push([
        r.full_name || '',
        countryName(r),
        r.method === 'mrz' ? 'قراءة الجواز' : 'كتابة يدوية',
        r.at || ''
      ]);
    });
    var csv = lines.map(function (line) {
      return line.map(function (cell) {
        var v = String(cell == null ? '' : cell);
        return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }).join(',');
    }).join('\r\n');

    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    var d = new Date();
    var stamp = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    a.href = URL.createObjectURL(blob);
    a.download = 'alamlaq-forms-' + stamp + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- التهيئة ---------- */
  function init() {
    $('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var pw = $('pw').value;
      if (pw) login(pw);
    });
    $('refreshBtn').addEventListener('click', load);
    $('logoutBtn').addEventListener('click', logout);
    $('csvBtn').addEventListener('click', downloadCsv);
    $('search').addEventListener('input', renderFills);

    try {
      var saved = sessionStorage.getItem(TOKEN_KEY);
      if (saved) { state.token = saved; showDash(); load(); return; }
    } catch (e) {}
    showLogin();
    setTimeout(function () { var el = $('pw'); if (el && !$('loginView').hidden) el.focus(); }, 50);

    setInterval(function () { if (state.token) load(); }, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
