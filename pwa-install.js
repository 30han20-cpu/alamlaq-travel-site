(function () {
  var wrap = document.getElementById('pwa-install-wrap');
  var button = document.getElementById('pwa-install-btn');
  var hint = document.getElementById('pwa-install-hint');
  if (!wrap || !button) return;

  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);
  var iosSafari = isIOS && isSafari;
  var deferredPrompt = null;
  var displayMode = window.matchMedia ? window.matchMedia('(display-mode: standalone)') : null;

  function installed() {
    return (displayMode && displayMode.matches) || navigator.standalone === true;
  }
  function setVisible(visible) {
    wrap.hidden = !visible;
    document.body.classList.toggle('has-pwa-install', visible);
    var gateway = document.getElementById('auth-gateway');
    if (gateway) gateway.classList.toggle('pwa-install-open', visible);
    if (!visible && hint) hint.hidden = true;
  }
  function hideIfInstalled() { if (installed()) setVisible(false); }

  if (installed()) { setVisible(false); return; }
  if (iosSafari) setVisible(true);

  window.addEventListener('beforeinstallprompt', function (event) {
    if (installed()) return;
    event.preventDefault();
    deferredPrompt = event;
    setVisible(true);
  });
  window.addEventListener('appinstalled', function () { setVisible(false); });

  button.addEventListener('click', async function () {
    if (iosSafari) {
      if (hint) hint.hidden = !hint.hidden;
      return;
    }
    if (!deferredPrompt) return;
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    try {
      await promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      if (choice && (choice.outcome === 'accepted' || choice.outcome === 'dismissed')) setVisible(false);
    } catch (_) { setVisible(false); }
  });

  if (displayMode && displayMode.addEventListener) displayMode.addEventListener('change', hideIfInstalled);
})();
