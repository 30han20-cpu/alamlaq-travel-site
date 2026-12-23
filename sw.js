/* العملاق ترافيل — service worker
   بيستقبل إشعارات الويب ويعرضها، وبيفتح الموقع لما حد يدوس على الإشعار. */
'use strict';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });

function parsePush(event) {
  var data = {};
  try {
    if (event.data) data = event.data.json();
  } catch (e) {
    try { data = { body: event.data ? event.data.text() : '' }; } catch (e2) { data = {}; }
  }
  if (!data || typeof data !== 'object') data = {};
  return {
    title: data.title || 'العملاق ترافيل',
    body: data.body || 'في جديد على موقع العملاق ترافيل.',
    url: data.url || '/',
    icon: data.icon || '/assets/icon-192.png',
    tag: data.tag || undefined
  };
}

self.addEventListener('push', function (event) {
  var p = parsePush(event);
  event.waitUntil((async function () {
    await self.registration.showNotification(p.title, {
      body: p.body,
      icon: p.icon,
      badge: '/assets/icon-192.png',
      lang: 'ar',
      dir: 'rtl',
      tag: p.tag,
      data: { url: p.url }
    });
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    list.forEach(function (c) {
      try { c.postMessage({ type: 'alamlaq-push', title: p.title, body: p.body, url: p.url }); } catch (e) {}
    });
  })());
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil((async function () {
    var list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if ('focus' in c) {
        try {
          await c.focus();
          if ('navigate' in c) { try { await c.navigate(url); } catch (e) {} }
          return;
        } catch (e) {}
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});
