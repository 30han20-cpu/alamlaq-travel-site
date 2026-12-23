/* العملاق ترافيل — تفعيل إشعارات الويب
   بيسجّل service worker، وبيطلب إذن الإشعارات لما الزائر يدوس الزرار، وبيحفظ الاشتراك. */
(function () {
  'use strict';

  var VAPID_PUBLIC = 'BNbRnzuCxSn4tW2YivCseZ3EUJvvCf51jxWiYXb40gkgE3TfW9R_4KWpoWOCzewifsCDMplMJfiYex5GzNwEYx0';
  var SUPABASE_URL = 'https://rdayrbnpeoariyogdynz.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkYXlyYm5wZW9hcml5b2dkeW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTk4NDksImV4cCI6MjExMzA3NTg0OX0.l9iX2MdjEUNN8ckff1oxCL1tFGKJ8CJq5DQUNNX4F7U';
  var DISMISS_KEY = 'alamlaq_push_dismiss';
  var DISMISS_DAYS = 21;

  var strip = document.getElementById('notifyStrip');
  var msgEl = document.getElementById('notifyMsg');
  var enableBtn = document.querySelector('[data-push-enable]');
  var dismissBtn = document.querySelector('[data-push-dismiss]');
  var toast = null;
  var toastTimer = 0;

  function supported() {
    return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  }
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function b64ToBytes(base64) {
    var pad = '='.repeat((4 - (base64.length % 4)) % 4);
    var s = (base64 + pad).replace(/-/g, '+').replace(/_/g, '/');
    var raw = atob(s);
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function bytesToB64(buf) {
    var bytes = new Uint8Array(buf);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function rpc(fn, body) {
    return fetch(SUPABASE_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error('rpc ' + r.status);
      return r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }
  function setText(t) { if (msgEl) msgEl.textContent = t; }
  function showStrip() { if (strip) strip.hidden = false; }
  function hideStrip() { if (strip) strip.hidden = true; }
  function dismissed() {
    try {
      var v = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10);
      return v && (Date.now() - v) < DISMISS_DAYS * 864e5;
    } catch (e) { return false; }
  }
  function showToast(title, body) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'push-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '';
    var b = document.createElement('b');
    b.textContent = title || 'العملاق ترافيل';
    var s = document.createElement('span');
    s.textContent = body || '';
    toast.appendChild(b);
    toast.appendChild(s);
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 9000);
  }
  function registerSW() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    return navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () { return null; });
  }
  function currentSub() {
    return navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); });
  }
  function saveSub(sub) {
    var j = sub.toJSON ? sub.toJSON() : null;
    var keys = j && j.keys ? j.keys : null;
    var p256dh = keys && keys.p256dh ? keys.p256dh : bytesToB64(sub.getKey('p256dh'));
    var auth = keys && keys.auth ? keys.auth : bytesToB64(sub.getKey('auth'));
    return rpc('push_subscribe', {
      p_endpoint: sub.endpoint,
      p_p256dh: p256dh,
      p_auth: auth,
      p_ua: (navigator.userAgent || '').slice(0, 190)
    });
  }
  function stateOn() {
    setText('الإشعارات مفعلة على الجهاز ده ✓ أول ما ننزل أسعار أو عروض جديدة هيوصلك خبر.');
    if (enableBtn) {
      enableBtn.textContent = 'الإشعارات مفعلة ✓';
      enableBtn.disabled = true;
      enableBtn.classList.add('is-on');
    }
    showStrip();
  }
  function iosHint() {
    return 'على الآيفون: ضيف الموقع للشاشة الرئيسية الأول (زر المشاركة ← «إضافة إلى الشاشة الرئيسية»)، وبعدها افتحه من الأيقونة وفعّل الإشعارات.';
  }
  function stateBlocked() {
    setText(isIOS() && !standalone()
      ? iosHint()
      : 'الإشعارات مقفولة من إعدادات المتصفح. افتح إعدادات الموقع في المتصفح واسمح بالإشعارات، وبعدها ارجع هنا.');
    if (enableBtn) enableBtn.hidden = true;
    showStrip();
  }
  function stateIdle() {
    setText(isIOS() && !standalone()
      ? iosHint()
      : 'فعّل الإشعارات، ووصلك خبر أول ما ننزل أسعار فنادق جديدة أو عرض جديد على الموقع.');
    if (enableBtn) { enableBtn.hidden = false; enableBtn.disabled = false; }
    showStrip();
  }
  function enable() {
    if (!supported()) {
      setText('المتصفح ده مش بيدعم الإشعارات. جرّب Chrome أو متصفح أحدث.');
      if (enableBtn) enableBtn.hidden = true;
      showStrip();
      return Promise.resolve();
    }
    if (enableBtn) { enableBtn.disabled = true; enableBtn.textContent = 'لحظة…'; }
    return registerSW().then(function () {
      return Notification.requestPermission();
    }).then(function (perm) {
      if (perm !== 'granted') {
        if (enableBtn) { enableBtn.disabled = false; enableBtn.textContent = 'فعّل الإشعارات'; }
        stateBlocked();
        return null;
      }
      return navigator.serviceWorker.ready.then(function (reg) {
        return reg.pushManager.getSubscription().then(function (sub) {
          if (sub) return sub;
          return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(VAPID_PUBLIC) });
        });
      }).then(function (sub) {
        return saveSub(sub).then(function () {
          try { localStorage.removeItem(DISMISS_KEY); } catch (e) {}
          stateOn();
        });
      });
    }).catch(function () {
      if (enableBtn) { enableBtn.disabled = false; enableBtn.textContent = 'فعّل الإشعارات'; }
      setText('مش قادر أفعّل الإشعارات دلوقتي. جرّب تاني بعد شوية.');
      showStrip();
    });
  }
  function init() {
    if (!strip) return;
    registerSW();
    if (enableBtn) enableBtn.addEventListener('click', function (e) { e.preventDefault(); enable(); });
    if (dismissBtn) {
      dismissBtn.addEventListener('click', function (e) {
        e.preventDefault();
        try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (err) {}
        hideStrip();
      });
    }
    if (!supported()) {
      setText('المتصفح ده مش بيدعم الإشعارات. جرّب Chrome أو متصفح أحدث.');
      if (enableBtn) enableBtn.hidden = true;
      showStrip();
    } else if (Notification.permission === 'denied') {
      stateBlocked();
    } else if (Notification.permission === 'granted') {
      currentSub().then(function (sub) {
        if (sub) { saveSub(sub).catch(function () {}); stateOn(); }
        else stateIdle();
      }).catch(stateIdle);
    } else if (dismissed()) {
      hideStrip();
    } else {
      stateIdle();
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', function (event) {
        var d = event.data || {};
        if (d.type === 'alamlaq-push') showToast(d.title, d.body);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.alamlaqPush = { enable: enable };
})();
