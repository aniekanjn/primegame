// broadcast: sends the oldest queued message (push_broadcasts) to every phone
// with Prime notifications on: play reminders or new-game news. A message is
// queued from the database (SQL editor or a migration), never from the app;
// broadcast_take() marks it taken, so calling this again sends nothing new.
// The push signing key comes from the locked push_keys table.
import webpush from 'npm:web-push@3.6.7';

const URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

async function rpc(fn: string, args: Record<string, unknown>) {
  const res = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SERVICE, ...(SERVICE.split('.').length === 3 ? { Authorization: `Bearer ${SERVICE}` } : {}), 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`${fn}: ${res.status}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

type Sub = { endpoint: string; keys: { p256dh: string; auth: string } };

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const b = await rpc('broadcast_take', {});
  if (!b || b.none) return json({ ok: true, queued: 0 });
  const pub = Deno.env.get('VAPID_PUBLIC_KEY') ?? b.vapid?.public;
  const priv = Deno.env.get('VAPID_PRIVATE_KEY') ?? b.vapid?.private;
  if (!pub || !priv) return json({ error: 'not_set_up' });
  webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT') ?? 'https://aniekanjn.github.io/primegame/', pub, priv);

  const payload = JSON.stringify({ title: b.title, body: b.body, url: b.url || './home' });
  const subs: Sub[] = b.subs ?? [];
  const gone: string[] = [];
  const failed: number[] = [];
  let sent = 0;
  await Promise.all(
    subs.map(async (s) => {
      try {
        // TTL 12 hours: a phone that is off gets it when it comes back, if still useful.
        await webpush.sendNotification(s, payload, { TTL: 12 * 60 * 60, urgency: 'high' });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.endpoint);
        else failed.push(code ?? 0);
      }
    }),
  );
  await rpc('broadcast_done', { p_id: b.id, p_sent: sent, p_gone: gone });
  return json({ ok: true, id: b.id, phones: subs.length, sent, removed: gone.length, failed });
});
