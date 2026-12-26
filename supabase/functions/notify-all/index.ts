// notify-all: sends one push notification to every phone with Prime notifications
// on (play reminders or "Notify me" for new games). Called from the founder dashboard.
// Body: { pass, title?, body? }. Checks the founder passcode in the database.
// The push signing key (VAPID) comes from the locked push_keys table, or from the
// VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY edge function secrets if those are set.
import webpush from 'npm:web-push@3.6.7';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

async function rpc(fn: string, args: Record<string, unknown>) {
  const res = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    // a JWT-style key also goes in Authorization; the newer sb_secret_ keys only in apikey
    headers: { apikey: SERVICE, ...(SERVICE.split('.').length === 3 ? { Authorization: `Bearer ${SERVICE}` } : {}), 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`${fn}: ${res.status}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  let input: { pass?: string; title?: string; body?: string };
  try {
    input = await req.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const title = (input.title ?? 'A new game just woke up').toString().slice(0, 100);
  const body = (input.body ?? 'A new game just woke up in Prime: come play!').toString().slice(0, 300);

  const list = await rpc('founder_push_list', { p_pass: input.pass ?? '' });
  if (list?.error) return json({ error: list.error });

  const pub = Deno.env.get('VAPID_PUBLIC_KEY') ?? list?.vapid?.public;
  const priv = Deno.env.get('VAPID_PRIVATE_KEY') ?? list?.vapid?.private;
  if (!pub || !priv) return json({ error: 'not_set_up' });
  webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT') ?? 'https://aniekanjn.github.io/primegame/', pub, priv);

  const payload = JSON.stringify({ title, body, url: './home' });
  const subs: { endpoint: string; keys: { p256dh: string; auth: string } }[] = list?.subs ?? [];
  const gone: string[] = [];
  let sent = 0;
  await Promise.all(
    subs.map(async (s) => {
      try {
        await webpush.sendNotification(s, payload, { TTL: 60 * 60 * 24 * 7 });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.endpoint);
      }
    }),
  );
  await rpc('founder_push_done', { p_title: title, p_body: body, p_sent: sent, p_gone: gone });
  return json({ ok: true, sent, phones: subs.length, removed: gone.length });
});
