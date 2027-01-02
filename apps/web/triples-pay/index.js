// Triple S checkout: starts a Ziina payment and reports whether it was paid.
// Goes live when prices.json has a price (AED) for every piece and the site has
// ZIINA_API_KEY set. Payments stay in Ziina's test mode until ZIINA_LIVE is "yes".
const prices = require('./prices.json');

const API = process.env.ZIINA_API_URL || 'https://api-v2.ziina.com/api';
const PAGE = 'https://www.falahstudios.com/triples/';
const NAMES = { velvet: 'Purple velvet', lace: 'Taupe and black lace', satin: 'Satin lapel', print: 'Print and stripe', burg: 'Burgundy and lace', dash: 'Black and ivory', fur: 'Black floral, fur cuffs' };
const RANGE = { len: [48, 64], slv: [20, 30], bst: [32, 56] };

const key = () => (process.env.ZIINA_API_KEY || '').trim();
const live = () => process.env.ZIINA_LIVE === 'yes';
const ready = () => Boolean(key()) && Object.keys(NAMES).every((k) => Number.isFinite(prices[k]) && prices[k] >= 2);

const send = (res, code, body) => {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
};

const ziina = async (path, options = {}) => {
  const r = await fetch(API + path, {
    ...options,
    headers: { Authorization: `Bearer ${key()}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error(`Ziina answered ${r.status}`);
  return r.json();
};

const validItem = (i) => i && Object.hasOwn(NAMES, i.p)
  && Object.entries(RANGE).every(([k, [a, b]]) => typeof i[k] === 'number' && i[k] >= a && i[k] <= b);

module.exports = async (req, res) => {
  const id = new URL(req.url, PAGE).searchParams.get('id');
  try {
    if (req.method === 'GET' && !id) return send(res, 200, ready() ? { ready: true, test: !live(), prices } : { ready: false });
    if (!ready()) return send(res, 503, { error: 'not_ready' });

    if (req.method === 'GET') {
      if (!/^[\w-]{8,64}$/.test(id)) return send(res, 400, { error: 'bad_id' });
      const p = await ziina(`/payment_intent/${id}`);
      return send(res, 200, { status: p.status });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const items = body && body.items;
      if (!Array.isArray(items) || !items.length || items.length > 10 || !items.every(validItem)) return send(res, 400, { error: 'bad_order' });
      // The price always comes from here, never from the visitor's browser.
      const total = items.reduce((sum, i) => sum + prices[i.p], 0);
      const message = ('Triple S: ' + items.map((i) => `${NAMES[i.p]} (length ${i.len}, sleeve ${i.slv}, bust ${i.bst} in)`).join('; ')).slice(0, 400);
      const p = await ziina('/payment_intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: Math.round(total * 100), // fils
          currency_code: 'AED',
          message,
          success_url: `${PAGE}?pay=done&id={PAYMENT_INTENT_ID}`,
          cancel_url: `${PAGE}?pay=cancel`,
          failure_url: `${PAGE}?pay=fail`,
          test: !live(),
        }),
      });
      const url = new URL(p.redirect_url);
      if (url.protocol !== 'https:' || !(url.hostname === 'ziina.com' || url.hostname.endsWith('.ziina.com'))) throw new Error('Unexpected payment address');
      return send(res, 200, { url: url.href });
    }
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'method' });
  } catch (e) {
    console.error('triples-pay:', e.message);
    return send(res, 502, { error: 'ziina' });
  }
};
