// remind: sends "come back and play" notifications. Runs every hour from pg_cron
// (see README). remind_due() in the database picks the phones that have not
// opened Prime for 12 hours (at most one reminder per phone every 12 hours,
// daytime on the phone's clock only) and marks them sent, so calling this
// again changes nothing. The push signing key comes from the locked push_keys table.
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

type Due = { sub: { endpoint: string; keys: { p256dh: string; auth: string } }; name: string; streak: number; claimed: boolean };

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function message(d: Pick<Due, 'name' | 'streak' | 'claimed'>): { title: string; body: string } {
  const name = (d.name || '').split(' ')[0] || 'there';
  if (d.streak > 0 && !d.claimed) {
    const next = Math.min(5 * (d.streak + 1), 50);
    return pick([
      { title: `🔥 Keep your ${d.streak}-day streak`, body: `${name}, claim +${next} points today before your streak resets.` },
      { title: `Day ${d.streak + 1} is waiting 🔥`, body: `Open Prime and collect +${next} points, ${name}.` },
    ]);
  }
  return pick([
    { title: 'Pip misses you 👀', body: `${name}, one quick round? Your daily points are waiting.` },
    { title: 'Ready for a rematch? ⭐', body: `Guessing, XO and Walls are waiting for you, ${name}.` },
    { title: 'Your daily points are waiting ⭐', body: `Open Prime and start a streak, ${name}. Day 1 gives +5.` },
    { title: 'Climb the leaderboard 🏆', body: `A few wins today could move you up, ${name}.` },
  ]);
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const due = await rpc('remind_due', {});
  const subs: Due[] = due?.subs ?? [];
  if (!subs.length) return json({ ok: true, due: 0, sent: 0 });
  const pub = Deno.env.get('VAPID_PUBLIC_KEY') ?? due?.vapid?.public;
  const priv = Deno.env.get('VAPID_PRIVATE_KEY') ?? due?.vapid?.private;
  if (!pub || !priv) return json({ error: 'not_set_up' });
  webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT') ?? 'https://aniekanjn.github.io/primegame/', pub, priv);

  const gone: string[] = [];
  let sent = 0;
  await Promise.all(
    subs.map(async (d) => {
      const m = message(d);
      try {
        // TTL 6 hours: a reminder that arrives much later is no use.
        await webpush.sendNotification(d.sub, JSON.stringify({ ...m, url: './home' }), { TTL: 6 * 60 * 60, urgency: 'normal' });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(d.sub.endpoint);
      }
    }),
  );
  if (gone.length) await rpc('remind_gone', { p_gone: gone });
  return json({ ok: true, due: subs.length, sent, removed: gone.length });
});
