'use strict';
/* إدارة العروض/البوستات من لوحة التحكم: عرض، إضافة، تعديل، حذف، ونشر بإشعار */
const { rest, isAdmin, uploadImage, deleteImage, sendBroadcast, readBody, authOf } = require('./_push');

const MAX = 3000;

function clean(v, n) {
  return String(v == null ? '' : v).trim().slice(0, n);
}

function normLink(v) {
  const s = clean(v, 500);
  if (!s) return '';
  if (s.startsWith('/')) return s;
  if (/^https:\/\//i.test(s)) return s;
  return '';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const body = readBody(req);
  const url = new URL(req.url, 'https://x');
  const auth = authOf(req, body) || String(url.searchParams.get('token') || '').trim();
  if (!(await isAdmin(auth))) return res.status(401).json({ error: 'unauthorized' });

  try {
    if (req.method === 'GET') {
      const rows = await rest('/rest/v1/offers?select=id,title,body,image_url,link_url,visible,created_at,updated_at&order=created_at.desc&limit=200', { service: true });
      return res.status(200).json({ ok: true, offers: Array.isArray(rows) ? rows : [] });
    }

    if (req.method === 'DELETE') {
      const id = parseInt(url.searchParams.get('id') || body.id, 10);
      if (!id) return res.status(400).json({ error: 'id_required' });
      const rows = await rest('/rest/v1/offers?id=eq.' + id + '&select=image_url', { service: true });
      if (rows && rows[0] && rows[0].image_url) await deleteImage(rows[0].image_url);
      await rest('/rest/v1/offers?id=eq.' + id, { method: 'DELETE', service: true });
      return res.status(200).json({ ok: true, deleted: id });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

    const title = clean(body.title, 120);
    const text = clean(body.text, MAX);
    if (!title) return res.status(400).json({ error: 'title_required' });

    let imageUrl = normLink(body.image_url) || '';
    if (body.image_data) imageUrl = await uploadImage(body.image_data, body.image_type);

    const row = {
      title,
      body: text,
      link_url: normLink(body.link_url),
      visible: body.visible !== false,
      image_url: imageUrl || null,
      updated_at: new Date().toISOString()
    };

    let saved;
    if (body.id) {
      const id = parseInt(body.id, 10);
      const prev = await rest('/rest/v1/offers?id=eq.' + id + '&select=image_url', { service: true });
      saved = await rest('/rest/v1/offers?id=eq.' + id, {
        method: 'PATCH',
        service: true,
        headers: { Prefer: 'return=representation' },
        body: row
      });
      if (prev && prev[0] && prev[0].image_url && prev[0].image_url !== row.image_url && body.replace_image) {
        await deleteImage(prev[0].image_url);
      }
    } else {
      saved = await rest('/rest/v1/offers', {
        method: 'POST',
        service: true,
        headers: { Prefer: 'return=representation' },
        body: row
      });
    }

    let notify = null;
    if (body.notify === true && row.visible) {
      notify = await sendBroadcast({
        kind: 'offer',
        title: row.title,
        body: (row.body || 'عرض جديد على موقع العملاق ترافيل').slice(0, 180),
        url: row.link_url || '/#offers'
      });
    }

    return res.status(200).json({ ok: true, offer: (saved && saved[0]) || row, notify });
  } catch (e) {
    return res.status(500).json({ error: 'offers_failed', detail: String(e.message || e).slice(0, 240) });
  }
};
