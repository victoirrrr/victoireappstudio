// Password gate for app pages built before release (see wrangler.jsonc "run_worker_first").
// Only /kit itself is gated; /kit/privacy and /kit/support stay open for App Review.
// The password is the KIT_PASSWORD secret: `npx wrangler secret put KIT_PASSWORD`.
// Without the secret, the page stays locked.

const REALM = 'Kit preview';

function denied() {
  return new Response('Password required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

async function same(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(x, y);
}

export default {
  async fetch(request, env) {
    const secret = env.KIT_PASSWORD;
    const header = request.headers.get('Authorization') || '';
    if (!secret || !header.startsWith('Basic ')) return denied();

    let given = '';
    try {
      const decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
      given = decoded.slice(decoded.indexOf(':') + 1); // any user name; only the password counts
    } catch {
      return denied();
    }
    if (!(await same(given, secret))) return denied();

    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  },
};
