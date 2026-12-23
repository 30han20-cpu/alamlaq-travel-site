'use strict';
const { sameSecret, isAdmin, sendBroadcast, lastSentAt, readBody } = require('./_push');

const THROTTLE_MIN = parseInt(process.env.PUSH_THROTTLE_MINUTES || '45', 10);

async function notifyHotels(force) {
  if (!force) {
    const last = await lastSentAt('hotels');
    if (last) {
      const mins = (Date.now() - new Date(last).getTime()) / 60000;
      if (mins >= 0 && mins < THROTTLE_MIN) {
        return { skipped: true, reason: 'throttled', last_sent_at: last, throttle_minutes: THROTTLE_MIN };
      }
    }
  }
  return sendBroadcast({
    kind: 'hotels',
    title: 'أسعار الفنادق اتحدثت',
    body: 'في تحديث جديد في أسعار الفنادق على الموقع — شوف اللي يناسبك.',
    url: '/hotels.html'
  });
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const body = readBody(req);
  const url = new URL(req.url, 'https://x');
  const key = String(req.headers['x-push-secret'] || url.searchParams.get('key') || body.token || '').trim();
  const secret = process.env.PUSH_SENDER_SECRET || '';
  const ok = (secret && sameSecret(key, secret)) || (await isAdmin(key));
  if (!ok) return res.status(401).json({ error: 'unauthorized' });
  try {
    const out = await notifyHotels(false);
    return res.status(200).json(Object.assign({ ok: true }, out));
  } catch (e) {
    return res.status(500).json({ error: 'send_failed', detail: String(e.message || e).slice(0, 200) });
  }
};
module.exports.notifyHotels = notifyHotels;
