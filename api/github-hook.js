'use strict';
/* GitHub webhook: لما حد يعدّل data/hotels.json في الريبو، نبعت إشعار واحد بس */
const crypto = require('crypto');
const { sameSecret, readBody } = require('./_push');
const { notifyHotels } = require('./push-hotels');

function hmacOk(secret, raw, header) {
  if (!secret || !header || !raw) return false;
  const want = 'sha256=' + crypto.createHmac('sha256', secret).update(raw).digest('hex');
  return sameSecret(want, String(header));
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const url = new URL(req.url, 'https://x');
  const key = String(url.searchParams.get('key') || req.headers['x-push-secret'] || '').trim();
  const secret = process.env.PUSH_SENDER_SECRET || '';
  const hookSecret = process.env.GITHUB_WEBHOOK_SECRET || '';
  const byKey = secret && sameSecret(key, secret);

  const body = readBody(req);
  let byHmac = false;
  if (!byKey && hookSecret) {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    byHmac = hmacOk(hookSecret, raw, req.headers['x-hub-signature-256']);
  }
  if (!byKey && !byHmac) return res.status(401).json({ error: 'unauthorized' });

  const event = String(req.headers['x-github-event'] || '');
  if (event && event !== 'push') return res.status(200).json({ ok: true, ignored: 'event:' + event });

  const commits = Array.isArray(body.commits) ? body.commits : [];
  const touched = commits.some((c) =>
    [].concat(c.added || [], c.modified || [], c.removed || []).some((f) => String(f).indexOf('data/hotels.json') >= 0)
  );
  if (!touched) return res.status(200).json({ ok: true, ignored: 'no-hotel-change' });

  try {
    const out = await notifyHotels(false);
    return res.status(200).json(Object.assign({ ok: true }, out));
  } catch (e) {
    return res.status(500).json({ error: 'send_failed', detail: String(e.message || e).slice(0, 200) });
  }
};
