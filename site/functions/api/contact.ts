// Cloudflare Pages Function: POST /api/contact
// Required env (Cloudflare dashboard, or .dev.vars locally): RESEND_API_KEY, CONTACT_TO, CONTACT_FROM
// Optional: TURNSTILE_SECRET (enables spam verification; pair with PUBLIC_TURNSTILE_SITEKEY at build time)

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  TURNSTILE_SECRET?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }

  // Honeypot: pretend success so bots learn nothing
  if (clean(body.website_url)) return json({ ok: true });

  const name = clean(body.name, 120);
  const business = clean(body.business, 160);
  const email = clean(body.email, 200);
  const category = clean(body.category, 80);
  const link = clean(body.link, 300);
  const message = clean(body.message, 3000);
  const services = Array.isArray(body.services) ? body.services.map((s) => clean(s, 80)).filter(Boolean).slice(0, 10) : [];

  if (!name || !business || !category || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Please fill in all required fields with a valid email.' }, 400);
  }

  if (env.TURNSTILE_SECRET) {
    const token = clean(body['cf-turnstile-response'], 4096);
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: request.headers.get('CF-Connecting-IP') || '' }),
    });
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) return json({ error: 'Spam check failed. Please try again.' }, 400);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    console.error('Contact form is not configured: missing RESEND_API_KEY, CONTACT_TO or CONTACT_FROM');
    return json({ error: 'The form is not set up yet.' }, 503);
  }

  const html = `<h2>New free sample post request</h2>
<p><b>Name:</b> ${esc(name)}<br><b>Business:</b> ${esc(business)}<br><b>Email:</b> ${esc(email)}<br>
<b>Website/social:</b> ${esc(link) || '-'}<br><b>Category:</b> ${esc(category)}<br>
<b>Needs:</b> ${services.map(esc).join(', ') || '-'}</p><p>${esc(message).replace(/\n/g, '<br>') || '-'}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: `Free sample request: ${business}`, html }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ error: 'We could not send your message.' }, 502);
  }
  return json({ ok: true });
};
