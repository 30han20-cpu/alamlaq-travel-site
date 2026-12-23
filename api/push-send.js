'use strict';
const { isAdmin, sameSecret, sendBroadcast, listSubs, rest, readBody, authOf } = require('./_push');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const url = new URL(req.url, 'https://x');

  if (req.method === 'GET') {
    const token = String(url.searchParams.get('token') || req.headers['x-push-token'] || '').trim();
    if (!(await isAdmin(token))) return res.status(401).json({ error: 'unauthorized' });
    try {
      const subs = await listSubs();
      const log = await rest('/rest/v1/push_log?select=id,kind,title,sent,failed,removed,created_at&order=created_at.desc&limit=8', { service: true });
      return res.status(200).json({ ok: true, count: subs.length, log: Array.isArray(log) ? log : [] });
    } catch (e) {
      return res.status(500).json({ error: 'stats_failed', detail: String(e.message || e).slice(0, 200) });
    }
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const body = readBody(req);
  const auth = authOf(req, body);
  const secret = process.env.PUSH_SENDER_SECRET || '';
  const bySecret = secret && sameSecret(auth, secret);
  if (!bySecret && !(await isAdmin(auth))) return res.status(401).json({ error: 'unauthorized' });

  const title = String(body.title || '').trim().slice(0, 120);
  const text = String(body.body || '').trim().slice(0, 400);
  if (!title || !text) return res.status(400).json({ error: 'title_and_body_required' });
  let link = String(body.url || '/').trim();
  if (!link.startsWith('/') && !/^https:\/\/alamlaq-travel-site\.vercel\.app\//.test(link)) link = '/';

  try {
    const out = await sendBroadcast({ kind: String(body.kind || 'manual').slice(0, 30), title, body: text, url: link });
    return res.status(200).json(Object.assign({ ok: true }, out));
  } catch (e) {
    return res.status(500).json({ error: 'send_failed', detail: String(e.message || e).slice(0, 200) });
  }
};
