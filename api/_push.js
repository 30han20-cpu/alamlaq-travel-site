'use strict';
/* أدوات مشتركة: Supabase + إرسال إشعارات الويب */
const webpush = require('web-push');

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://rdayrbnpeoariyogdynz.supabase.co';
const SUPABASE_ANON = process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkYXlyYm5wZW9hcml5b2dkeW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTk4NDksImV4cCI6MjExMzA3NTg0OX0.l9iX2MdjEUNN8ckff1oxCL1tFGKJ8CJq5DQUNNX4F7U';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

function key(service) {
  return service ? (SERVICE_KEY || SUPABASE_ANON) : SUPABASE_ANON;
}

async function rest(path, opts) {
  const o = opts || {};
  const headers = Object.assign({
    apikey: key(o.service !== false),
    Authorization: 'Bearer ' + key(o.service !== false)
  }, o.headers || {});
  if (o.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  const r = await fetch(SUPABASE_URL + path, {
    method: o.method || 'GET',
    headers,
    body: o.body ? (typeof o.body === 'string' ? o.body : JSON.stringify(o.body)) : undefined
  });
  const text = await r.text();
  if (!r.ok) {
    const err = new Error('rest ' + path + ' ' + r.status + ' ' + text.slice(0, 300));
    err.status = r.status;
    throw err;
  }
  if (!text) return null;
  try { return JSON.parse(text); } catch (e) { return text; }
}

async function rpc(fn, body, service) {
  const r = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: {
      apikey: key(service),
      Authorization: 'Bearer ' + key(service),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body || {})
  });
  const text = await r.text();
  if (!r.ok) {
    const err = new Error('rpc ' + fn + ' ' + r.status + ' ' + text.slice(0, 300));
    err.status = r.status;
    throw err;
  }
  if (!text) return null;
  try { return JSON.parse(text); } catch (e) { return text; }
}

async function isAdmin(token) {
  const t = String(token || '').trim();
  if (t.length < 6) return false;
  try {
    const ok = await rpc('push_is_admin', { p_token: t });
    return ok === true;
  } catch (e) {
    return false;
  }
}

function sameSecret(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function listSubs() {
  const rows = await rest('/rest/v1/push_subs?select=endpoint,p256dh,auth&order=created_at.desc&limit=20000', { service: true });
  return Array.isArray(rows) ? rows : [];
}

async function purgeSubs(endpoints) {
  let removed = 0;
  for (const ep of endpoints || []) {
    try {
      await rest('/rest/v1/push_subs?endpoint=eq.' + encodeURIComponent(ep), { method: 'DELETE', service: true });
      removed++;
    } catch (e) { /* تجاهل */ }
  }
  return removed;
}

let vapidSet = false;
function setupVapid() {
  if (vapidSet) return;
  const pub = process.env.VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) throw new Error('vapid-missing');
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'mailto:alemlaqtravel@outlook.sa', pub, priv);
  vapidSet = true;
}

async function sendToSubs(subs, payload) {
  setupVapid();
  const body = typeof payload === 'string' ? payload : JSON.stringify(payload);
  let sent = 0;
  let failed = 0;
  const dead = [];
  await Promise.all((subs || []).map(async (s) => {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        body,
        { TTL: 60 * 60 * 24 }
      );
      sent++;
    } catch (e) {
      const code = e && e.statusCode;
      if (code === 404 || code === 410 || code === 403) dead.push(s.endpoint);
      else failed++;
    }
  }));
  return { sent, failed, dead };
}

async function logSend(row) {
  try {
    await rest('/rest/v1/push_log', { method: 'POST', service: true, body: row });
  } catch (e) { /* السجل مش حرج */ }
}

async function lastSentAt(kind) {
  try {
    const rows = await rest('/rest/v1/push_log?select=created_at&kind=eq.' + encodeURIComponent(kind) +
      '&order=created_at.desc&limit=1', { service: true });
    return rows && rows[0] ? rows[0].created_at : null;
  } catch (e) { return null; }
}

async function sendBroadcast(opts) {
  const o = opts || {};
  const subs = await listSubs();
  if (!subs.length) {
    await logSend({ kind: o.kind || 'manual', title: o.title, body: o.body, sent: 0, failed: 0, removed: 0 });
    return { total: 0, sent: 0, failed: 0, removed: 0 };
  }
  const payload = {
    title: String(o.title || 'العملاق ترافيل').slice(0, 120),
    body: String(o.body || '').slice(0, 400),
    url: String(o.url || '/'),
    icon: o.icon || '/assets/icon-192.png'
  };
  const res = await sendToSubs(subs, payload);
  const removed = await purgeSubs(res.dead);
  await logSend({
    kind: o.kind || 'manual',
    title: payload.title,
    body: payload.body,
    sent: res.sent,
    failed: res.failed,
    removed
  });
  return { total: subs.length, sent: res.sent, failed: res.failed, removed };
}

async function uploadImage(base64, contentType) {
  const m = String(base64 || '').match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  const data = m ? m[2] : String(base64 || '');
  const type = m ? m[1] : (contentType || 'image/jpeg');
  const buf = Buffer.from(data, 'base64');
  if (!buf.length) throw new Error('empty-image');
  if (buf.length > 4 * 1024 * 1024) throw new Error('image-too-big');
  const ext = type.indexOf('png') >= 0 ? 'png' : (type.indexOf('webp') >= 0 ? 'webp' : 'jpg');
  const name = 'offer-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
  const r = await fetch(SUPABASE_URL + '/storage/v1/object/offers/' + name, {
    method: 'POST',
    headers: {
      apikey: key(true),
      Authorization: 'Bearer ' + key(true),
      'Content-Type': type,
      'x-upsert': 'false',
      'cache-control': '31536000'
    },
    body: buf
  });
  const text = await r.text();
  if (!r.ok) throw new Error('upload ' + r.status + ' ' + text.slice(0, 200));
  return SUPABASE_URL + '/storage/v1/object/public/offers/' + name;
}

async function deleteImage(url) {
  const marker = '/storage/v1/object/public/offers/';
  const i = String(url || '').indexOf(marker);
  if (i < 0) return false;
  const name = String(url).slice(i + marker.length);
  try {
    await fetch(SUPABASE_URL + '/storage/v1/object/offers/' + encodeURIComponent(name), {
      method: 'DELETE',
      headers: { apikey: key(true), Authorization: 'Bearer ' + key(true) }
    });
    return true;
  } catch (e) { return false; }
}

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return {}; }
  }
  return req.body;
}

function authOf(req, body) {
  return String(
    (req.headers && req.headers['x-push-secret']) ||
    (body && body.token) || ''
  ).trim();
}

module.exports = {
  SUPABASE_URL,
  rest,
  rpc,
  isAdmin,
  sameSecret,
  listSubs,
  purgeSubs,
  sendToSubs,
  sendBroadcast,
  logSend,
  lastSentAt,
  uploadImage,
  deleteImage,
  readBody,
  authOf
};
