/* لوحة التحكم — إشعارات الويب + العروض */
(function () {
  'use strict';

  var TOKEN_KEY = 'alamlaq_admin_token';
  var $ = function (id) { return document.getElementById(id); };
  var token = '';
  var offers = [];
  var editingId = 0;
  var loaded = false;
  var armNotify = 0;
  var armDelete = 0;

  function getToken() {
    try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function api(path, opts) {
    var o = opts || {};
    o.headers = Object.assign({ 'Content-Type': 'application/json' }, o.headers || {});
    return fetch(path, o).then(function (r) {
      return r.text().then(function (t) {
        var data = null;
        try { data = t ? JSON.parse(t) : null; } catch (e) { data = { raw: t }; }
        if (!r.ok) {
          var err = new Error((data && (data.error || data.detail)) || ('http ' + r.status));
          err.status = r.status;
          throw err;
        }
        return data;
      });
    });
  }

  /* ---------- إشعارات الويب ---------- */
  function loadPush() {
    return api('/api/push-send?token=' + encodeURIComponent(token)).then(function (d) {
      $('pushCount').textContent = (d.count || 0) + ' مشترك';
      var log = d.log || [];
      $('pushLog').innerHTML = log.length
        ? log.map(function (r) {
            var when = String(r.created_at || '').replace('T', ' ').slice(0, 16);
            return '<div class="dash-log-row"><span>' + esc(r.title || '—') + '</span>' +
              '<b>' + (r.sent || 0) + ' وصل</b>' +
              '<small>' + esc(when) + (r.removed ? ' · اتحذف ' + r.removed : '') + '</small></div>';
          }).join('')
        : '<p class="dash-empty">لسه مفيش إشعارات اتبعتت.</p>';
    }).catch(function (e) {
      $('pushCount').textContent = '—';
      $('pushStatus').textContent = 'مش قادر أقرأ بيانات الإشعارات (' + e.message + ')';
    });
  }

  function sendPush() {
    var title = $('pushTitle').value.trim();
    var body = $('pushBody').value.trim();
    var link = $('pushUrl').value.trim() || '/';
    var status = $('pushStatus');
    if (!title || !body) { status.textContent = 'اكتب العنوان والنص الأول.'; return; }
    var btn = $('pushSendBtn');
    if (Date.now() > armNotify) {
      armNotify = Date.now() + 6000;
      btn.textContent = 'متأكد؟ اضغط تاني للإرسال لكل المشتركين';
      setTimeout(function () { if (Date.now() > armNotify - 1) { armNotify = 0; btn.textContent = 'ابعت لكل المشتركين'; } }, 6100);
      return;
    }
    armNotify = 0;
    btn.textContent = 'ابعت لكل المشتركين';
    btn.disabled = true;
    status.textContent = 'ببعت…';
    api('/api/push-send', { method: 'POST', body: JSON.stringify({ token: token, title: title, body: body, url: link, kind: 'manual' }) })
      .then(function (d) {
        status.textContent = 'اتبعت لـ ' + (d.sent || 0) + ' من ' + (d.total || 0) + ' مشترك' +
          (d.removed ? ' · اتحذف ' + d.removed + ' اشتراك ميت' : '') + '.';
        $('pushTitle').value = '';
        $('pushBody').value = '';
        $('pushUrl').value = '';
        loadPush();
      })
      .catch(function (e) { status.textContent = 'فشل الإرسال: ' + e.message; })
      .then(function () { btn.disabled = false; });
  }

  /* ---------- العروض ---------- */
  function renderOffers() {
    $('offersCount').textContent = offers.length ? offers.length + ' عرض' : '';
    $('offersEmpty').hidden = offers.length > 0;
    $('offersList').innerHTML = offers.map(function (o) {
      var when = String(o.created_at || '').replace('T', ' ').slice(0, 16);
      var thumb = o.image_url
        ? '<img src="' + esc(o.image_url) + '" alt="">'
        : '<span class="dash-offer-noimg">بدون صورة</span>';
      return '<div class="dash-offer-row">' +
        '<div class="dash-offer-thumb">' + thumb + '</div>' +
        '<div class="dash-offer-main">' +
          '<strong>' + esc(o.title) + '</strong>' +
          '<small>' + esc(when) + ' · ' + (o.visible ? 'ظاهر على الموقع' : 'مخفي') + '</small>' +
        '</div>' +
        '<div class="dash-offer-actions">' +
          '<button type="button" class="dash-btn dash-btn-ghost" data-edit="' + o.id + '">تعديل</button>' +
          '<button type="button" class="dash-btn dash-btn-ghost" data-del="' + o.id + '">حذف</button>' +
        '</div></div>';
    }).join('');
  }

  function loadOffers() {
    return api('/api/offers?token=' + encodeURIComponent(token)).then(function (d) {
      offers = d.offers || [];
      renderOffers();
    }).catch(function () {
      $('offersEmpty').hidden = false;
      $('offersEmpty').textContent = 'مش قادر أقرأ العروض. حدّث الصفحة.';
    });
  }

  function openForm(o) {
    editingId = o ? o.id : 0;
    $('offerTitle').value = o ? o.title : '';
    $('offerBody').value = o ? (o.body || '') : '';
    $('offerLink').value = o ? (o.link_url || '') : '';
    $('offerVisible').checked = o ? !!o.visible : true;
    $('offerImage').value = '';
    $('offerErr').hidden = true;
    $('offerFormTitle').textContent = o ? 'تعديل عرض' : 'عرض جديد';
    $('offerCurrentImg').hidden = !(o && o.image_url);
    if (o && o.image_url) $('offerCurrentImg').src = o.image_url;
    $('offerForm').hidden = false;
    $('offerTitle').focus();
  }
  function closeForm() {
    $('offerForm').hidden = true;
    editingId = 0;
  }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return resolve(null);
      if (!/^image\//.test(file.type)) return reject(new Error('الملف مش صورة.'));
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('مش قادر أقرأ الصورة.')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('الصورة مش واضحة أو مش مدعومة.')); };
        img.onload = function () {
          var maxW = 1400;
          var scale = Math.min(1, maxW / img.width);
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          var q = 0.82;
          var out = canvas.toDataURL('image/jpeg', q);
          var guard = 0;
          while (out.length > 900000 && guard < 4) {
            q -= 0.15;
            out = canvas.toDataURL('image/jpeg', Math.max(0.4, q));
            guard++;
          }
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function saveOffer(notify) {
    var title = $('offerTitle').value.trim();
    var err = $('offerErr');
    if (!title) { err.textContent = 'اكتب عنوان للعرض.'; err.hidden = false; return; }
    if (notify && $('offerVisible').checked === false) $('offerVisible').checked = true;
    var visible = $('offerVisible').checked;
    var btn = notify ? $('offerSaveNotifyBtn') : $('offerSaveBtn');
    if (notify && Date.now() > armNotify) {
      armNotify = Date.now() + 6000;
      btn.textContent = 'متأكد؟ اضغط تاني للنشر والإرسال';
      setTimeout(function () {
        if (Date.now() > armNotify - 1) { armNotify = 0; $('offerSaveNotifyBtn').textContent = 'انشر وبعت إشعار'; }
      }, 6100);
      return;
    }
    armNotify = 0;
    $('offerSaveNotifyBtn').textContent = 'انشر وبعت إشعار';
    btn.disabled = true;
    err.hidden = true;
    var file = $('offerImage').files && $('offerImage').files[0];
    fileToDataUrl(file).then(function (dataUrl) {
      var payload = {
        token: token,
        id: editingId || undefined,
        title: title,
        text: $('offerBody').value.trim(),
        link_url: $('offerLink').value.trim(),
        visible: visible,
        notify: !!notify
      };
      if (dataUrl) { payload.image_data = dataUrl; payload.image_type = 'image/jpeg'; }
      return api('/api/offers', { method: 'POST', body: JSON.stringify(payload) });
    }).then(function (d) {
      closeForm();
      var msg = 'اتحفظ ✓';
      if (d.notify) msg += ' واتبعت لـ ' + (d.notify.sent || 0) + ' مشترك.';
      $('offersNote').textContent = msg;
      $('offersNote').hidden = false;
      setTimeout(function () { $('offersNote').hidden = true; }, 6000);
      if (d.notify) loadPush();
      return loadOffers();
    }).catch(function (e) {
      err.textContent = 'فشل الحفظ: ' + e.message;
      err.hidden = false;
    }).then(function () { btn.disabled = false; });
  }

  function deleteOffer(id) {
    if (Date.now() > armDelete) {
      armDelete = Date.now() + 6000;
      var row = document.querySelector('[data-del="' + id + '"]');
      if (row) {
        row.textContent = 'متأكد؟';
        setTimeout(function () { if (row) row.textContent = 'حذف'; armDelete = 0; }, 6100);
      }
      return;
    }
    armDelete = 0;
    api('/api/offers?id=' + id + '&token=' + encodeURIComponent(token), { method: 'DELETE' })
      .then(loadOffers)
      .catch(function (e) { alert('فشل الحذف: ' + e.message); });
  }

  /* ---------- التهيئة ---------- */
  function init() {
    if (!$('pushPanel')) return;
    $('pushSendBtn').addEventListener('click', sendPush);
    $('pushRefreshBtn').addEventListener('click', loadPush);
    $('offerNewBtn').addEventListener('click', function () { openForm(null); });
    $('offerCancelBtn').addEventListener('click', closeForm);
    $('offerSaveBtn').addEventListener('click', function () { saveOffer(false); });
    $('offerSaveNotifyBtn').addEventListener('click', function () { saveOffer(true); });
    $('offersList').addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.getAttribute) return;
      var ed = t.getAttribute('data-edit');
      var del = t.getAttribute('data-del');
      if (ed) {
        var o = offers.filter(function (x) { return String(x.id) === String(ed); })[0];
        if (o) openForm(o);
      }
      if (del) deleteOffer(del);
    });

    setInterval(function () {
      var t = getToken();
      if (!t) { token = ''; loaded = false; return; }
      if (t === token && loaded) return;
      token = t;
      loaded = true;
      $('pushPanel').hidden = false;
      $('offersPanel').hidden = false;
      loadPush();
      loadOffers();
    }, 800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
