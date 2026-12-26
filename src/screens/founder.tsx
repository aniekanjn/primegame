// Founder dashboard (/founder): players, who is online, what gets played.
// Not linked from the app; opens with the founder passcode (checked by the
// server, see founder_stats in supabase/schema.sql).

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Avatar } from '../ui/Avatar';
import { NetError, onlineConfigured, rpc } from '../app/online/api';

const FN_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '') + '/functions/v1/notify-all';
const ANON = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
import './founder.css';

// ------------------------------------------------------------------ data shapes

interface Who {
  name: string;
  avatar: number;
}
interface Online extends Who {
  place: string | null;
  last_seen: string;
}
interface Day {
  day: string;
  plays: number;
  guessing: number;
  xo: number;
  walls: number;
  players: number;
  new_players: number;
}
interface Top extends Who {
  played: number;
  won: number;
  fav: string | null;
  streak: number;
  last_seen: string;
}
interface Recent extends Who {
  game_id: string;
  mode: 'solo' | 'computer' | 'friend' | 'phone';
  result: 'win' | 'lose' | 'draw';
  level: string | null;
  tries: number | null;
  created_at: string;
}
interface LiveRoom {
  code: string;
  game_id: string;
  host_name: string;
  guest_name: string;
  round: number;
  score: { host: number; guest: number; draws: number };
  updated_at: string;
}
interface Player extends Who {
  played: number;
  won: number;
  fav: string | null;
  first_seen: string;
  last_seen: string;
  sessions: number;
  installed: boolean;
}
interface Stats {
  tz: string;
  server_now: string;
  players: { total: number; new_today: number; new_7d: number; active_today: number; active_7d: number; installed: number };
  online: Online[];
  plays: { total: number; today: number; last_7d: number; guessing: number; xo: number; walls: number; solo: number; computer: number; friend: number; phone: number };
  days: Day[];
  top: Top[];
  recent: Recent[];
  rooms: LiveRoom[];
  all: Player[];
  push?: { phones: number; last_sent: string | null };
}
type Problem = 'wrong' | 'locked' | 'unset' | 'network' | 'off';

// ------------------------------------------------------------------ helpers

const PASS_KEY = 'pg:founder';
const GAME_NAME: Record<string, string> = { guessing: 'Guessing', xo: 'XO', walls: 'Walls' };
const LEVEL_NAME: Record<string, string> = { easy: 'Easy', medium: 'Normal', hard: 'Hard' };
const XO_LEVEL: Record<string, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const C_GUESS = '#8C7DEB';
const C_XO = '#4B3FA8';
const C_WALLS = '#B87D00';
/** The games in chart order, with their colours (checked for colour-blind separation and contrast). */
const SERIES = [
  { id: 'guessing', name: 'Guessing', color: C_GUESS },
  { id: 'xo', name: 'XO', color: C_XO },
  { id: 'walls', name: 'Walls', color: C_WALLS },
] as const;

const nf = new Intl.NumberFormat();
const fmt = (n: number) => nf.format(n);
const tz = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
};

function ago(iso: string, now: number): string {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d === 1) return 'yesterday';
  if (d < 30) return `${d} days ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

const shortDay = (day: string) => new Date(day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' });
const longDay = (day: string) => new Date(day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' });
const placeText = (p: string | null) => (p && GAME_NAME[p] ? `Playing ${GAME_NAME[p]}` : 'In the app');
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

function playLine(r: Recent): string {
  if (r.game_id === 'guessing') {
    const lv = r.level ? ` · ${LEVEL_NAME[r.level] ?? r.level}` : '';
    const who = r.mode === 'friend' ? ' vs a friend' : '';
    if (r.result === 'win') return `Guessing${who}: found it in ${r.tries ?? '?'} ${r.tries === 1 ? 'try' : 'tries'}${lv}`;
    if (r.result === 'draw') return `Guessing${who}: a draw${lv}`;
    return `Guessing${who}: ${r.mode === 'friend' ? 'lost' : 'missed it'}${lv}`;
  }
  if (r.game_id === 'xo') {
    if (r.mode === 'phone') return r.result === 'draw' ? 'XO on one phone: a draw' : 'XO on one phone: someone won';
    const vs = r.mode === 'computer' ? `the computer${r.level ? ` (${XO_LEVEL[r.level] ?? r.level})` : ''}` : 'a friend';
    return r.result === 'win' ? `XO: beat ${vs}` : r.result === 'lose' ? `XO: lost to ${vs}` : `XO: drew with ${vs}`;
  }
  if (r.game_id === 'walls') {
    if (r.mode === 'phone') return 'Walls on one phone: someone made it across';
    const vs = r.mode === 'computer' ? `the computer${r.level ? ` (${XO_LEVEL[r.level] ?? r.level})` : ''}` : 'a friend';
    const moves = r.tries ? ` in ${r.tries} moves` : '';
    return r.result === 'win' ? `Walls: beat ${vs}${moves}` : `Walls: lost to ${vs}`;
  }
  return r.game_id;
}

// ------------------------------------------------------------------ screen

export function Founder() {
  const saved = useMemo(() => {
    try {
      return localStorage.getItem(PASS_KEY) || sessionStorage.getItem(PASS_KEY) || '';
    } catch {
      return '';
    }
  }, []);
  const [pass, setPass] = useState(saved);
  const [stats, setStats] = useState<Stats | null>(null);
  const [problem, setProblem] = useState<Problem | null>(onlineConfigured ? null : 'off');
  const [busy, setBusy] = useState(false);
  const [loadedAt, setLoadedAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async (p: string, remember?: boolean) => {
    if (!onlineConfigured) return setProblem('off');
    setBusy(true);
    try {
      const r = await rpc<Stats | { error: Problem }>('founder_stats', { p_pass: p, p_tz: tz() });
      if ('error' in r) {
        setProblem(r.error);
        if (r.error === 'wrong') {
          setStats(null);
          forget();
        }
        return;
      }
      setStats(r);
      setProblem(null);
      setPass(p);
      setLoadedAt(Date.now());
      if (remember !== undefined) {
        try {
          (remember ? localStorage : sessionStorage).setItem(PASS_KEY, p);
        } catch {
          /* fine */
        }
      }
    } catch (e) {
      setProblem(e instanceof NetError ? 'network' : 'network');
    } finally {
      setBusy(false);
    }
  }, []);

  // first load with a remembered passcode
  useEffect(() => {
    if (saved) void load(saved);
  }, [saved, load]);

  // refresh every 20 s while on screen; tick the "ago" labels every 5 s
  useEffect(() => {
    if (!stats) return;
    const t = window.setInterval(() => {
      setNow(Date.now());
      if (document.visibilityState === 'visible' && Date.now() - loadedAt > 20_000 && !busy) void load(pass);
    }, 5000);
    return () => window.clearInterval(t);
  }, [stats, loadedAt, busy, pass, load]);

  useEffect(() => {
    document.title = 'Founder · Prime';
    return () => {
      document.title = 'Prime Games';
    };
  }, []);

  if (!stats) return <Lock busy={busy} problem={problem} onOpen={(p, r) => load(p, r)} />;
  return (
    <Dashboard
      s={stats}
      now={now}
      fresh={ago(new Date(loadedAt).toISOString(), now)}
      busy={busy}
      problem={problem}
      pass={pass}
      onRefresh={() => load(pass)}
      onLock={() => {
        forget();
        setStats(null);
        setPass('');
      }}
      onPassChanged={(p) => {
        setPass(p);
        try {
          if (localStorage.getItem(PASS_KEY)) localStorage.setItem(PASS_KEY, p);
          else sessionStorage.setItem(PASS_KEY, p);
        } catch {
          /* fine */
        }
      }}
    />
  );
}

function forget() {
  try {
    localStorage.removeItem(PASS_KEY);
    sessionStorage.removeItem(PASS_KEY);
  } catch {
    /* fine */
  }
}

const PROBLEM_TEXT: Record<Problem, string> = {
  wrong: 'That passcode isn’t right.',
  locked: 'Too many wrong tries. Wait 15 minutes, then try again.',
  unset: 'No founder passcode is set yet. Set one in Supabase (see the README).',
  network: 'Can’t reach the server. Check your connection and try again.',
  off: 'This copy of the app isn’t connected to the server.',
};

// ------------------------------------------------------------------ lock screen

function Lock({ busy, problem, onOpen }: { busy: boolean; problem: Problem | null; onOpen: (p: string, remember: boolean) => void }) {
  const [p, setP] = useState('');
  const [remember, setRemember] = useState(true);
  const ok = p.length > 0 && !busy;
  const submit = () => ok && onOpen(p, remember);
  return (
    <main className="fd fd-lock">
      <div className="fd-pip rise" aria-hidden="true">
        <Avatar i={0} size={96} stroke={3} />
      </div>
      <h1 className="fd-h1">Founder dashboard</h1>
      <p className="fd-sub">Players, who’s online and what they play. Enter your passcode to open it.</p>
      <form
        className="fd-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label className="fd-label" htmlFor="fd-pass">
          Passcode
        </label>
        <input
          id="fd-pass"
          className="fd-input"
          type="password"
          autoComplete="current-password"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />
        <label className="fd-check">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>Remember on this phone</span>
        </label>
        {problem && (
          <p className="fd-error" role="alert">
            {PROBLEM_TEXT[problem]}
          </p>
        )}
        <button className="fd-btn press" type="submit" aria-disabled={!ok} style={{ opacity: ok ? 1 : 0.45 }}>
          {busy ? 'Opening…' : 'Open dashboard'}
        </button>
      </form>
    </main>
  );
}

// ------------------------------------------------------------------ dashboard

interface DashProps {
  s: Stats;
  now: number;
  fresh: string;
  busy: boolean;
  problem: Problem | null;
  pass: string;
  onRefresh: () => void;
  onLock: () => void;
  onPassChanged: (p: string) => void;
}

function Dashboard({ s, now, fresh, busy, problem, pass, onRefresh, onLock, onPassChanged }: DashProps) {
  const serverSkew = new Date(s.server_now).getTime() - now;
  const at = now + Math.max(0, serverSkew);
  return (
    <main className="fd">
      <header className="fd-head">
        <div>
          <h1 className="fd-h1">Founder</h1>
          <p className="fd-sub">
            Prime Games · updated {busy ? 'now' : fresh}
          </p>
        </div>
        <button className="fd-icon press" onClick={onRefresh} aria-label="Refresh">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={busy ? 'fd-spin' : ''}>
            <path d="M20 12a8 8 0 1 1-2.34-5.66" />
            <path d="M20 4v5h-5" />
          </svg>
        </button>
      </header>
      {problem === 'network' && (
        <p className="fd-error" role="alert">
          {PROBLEM_TEXT.network} Showing the last numbers.
        </p>
      )}

      <OnlineNow s={s} at={at} />
      <HelpInbox pass={pass} at={at} />
      <Tiles s={s} />
      <DailyChart days={s.days} />
      <GameSplit s={s} />
      <TopPlayers top={s.top} at={at} />
      <TopReferrers pass={pass} at={at} stamp={s.server_now} />
      <RecentGames recent={s.recent} at={at} />
      <AllPlayers all={s.all} at={at} />
      <NotifyAll pass={pass} push={s.push} at={at} onSent={onRefresh} />
      <Account pass={pass} onLock={onLock} onPassChanged={onPassChanged} />
    </main>
  );
}

function Card({ title, note, children, id }: { title: string; note?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section className="fd-card" aria-labelledby={id}>
      <div className="fd-card-head">
        <h2 className="fd-h2" id={id}>
          {title}
        </h2>
        {note && <span className="fd-note">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="fd-empty">{children}</p>;
}

// --- who brings friends in

interface RefFriend {
  name: string;
  at: string;
  games: number;
}
interface RefRow {
  player: string;
  name: string;
  avatar: number;
  total: number;
  in_challenge: number;
  counted: number;
  last_at: string;
  friends: RefFriend[] | null;
}
interface RefData {
  challenge: { title: string; starts_at: string; ends_at: string; min_referrals: number } | null;
  total: number;
  rows: RefRow[];
}

function TopReferrers({ pass, at, stamp }: { pass: string; at: number; stamp: string }) {
  const [d, setD] = useState<RefData | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  useEffect(() => {
    let live = true;
    rpc<RefData & { error?: string }>('founder_referrers', { p_pass: pass })
      .then((r) => {
        if (!live) return;
        if (r && Array.isArray(r.rows)) {
          setD(r);
          setFailed(false);
        } else setFailed(true);
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
    // stamp: load again whenever the dashboard refreshes
  }, [pass, stamp]);

  const ch = d?.challenge;
  const need = ch?.min_referrals ?? 5;
  const rows = d?.rows ?? [];
  const shown = all ? rows : rows.slice(0, 10);
  return (
    <Card title="Top referrers" id="fd-refs" note={d ? `${fmt(d.total)} ${d.total === 1 ? 'friend' : 'friends'} joined by link` : undefined}>
      {ch ? (
        <p className="fd-fine">
          “Challenge” counts friends who joined during {ch.title}. “Count for the prize” are the ones that meet the rule (new player, 3 sessions, 10 games, 1 online game). The top referrer needs {need}.
        </p>
      ) : null}
      {d === null ? (
        <Empty>{failed ? PROBLEM_TEXT.network : 'Loading…'}</Empty>
      ) : rows.length === 0 ? (
        <Empty>Nobody has brought a friend in yet.</Empty>
      ) : (
        <ol className="fd-list">
          {shown.map((r, i) => {
            const isOpen = open === r.player;
            return (
              <li key={r.player}>
                <button className="fd-row fd-row-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : r.player)}>
                  <span className="fd-rank">{i + 1}</span>
                  <span className="fd-av" aria-hidden="true">
                    <Avatar i={r.avatar} size={30} />
                  </span>
                  <span className="fd-row-main">
                    <span className="fd-row-name">@{r.name}</span>
                    <span className="fd-row-sub fd-wrap">
                      {ch ? `${fmt(r.in_challenge)} in the challenge · ` : ''}
                      <span className={r.counted >= need ? 'fd-ref-ok' : undefined}>
                        {fmt(r.counted)} count for the prize{r.counted >= need ? ' ✓' : ''}
                      </span>
                    </span>
                  </span>
                  <span className="fd-row-end">
                    <b>{fmt(r.total)}</b>
                    <span className="fd-row-time">referred</span>
                  </span>
                </button>
                {isOpen && (
                  <ul className="fd-ref-friends" aria-label={`Friends @${r.name} brought in`}>
                    {(r.friends ?? []).map((f, j) => (
                      <li key={j}>
                        <span>@{f.name}</span>
                        <span className="fd-row-time">
                          {fmt(f.games)} {f.games === 1 ? 'game' : 'games'} · joined {ago(f.at, at)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {rows.length > 10 && (
        <button className="fd-link" onClick={() => setAll(!all)}>
          {all ? 'Show top 10' : `Show all ${fmt(rows.length)}`}
        </button>
      )}
    </Card>
  );
}

// --- help messages from players

interface HelpThreadRow {
  player: string;
  name: string;
  avatar: number;
  last: string;
  at: string;
  last_mine: boolean;
  unread: number;
  count: number;
}
interface HelpMsg {
  id: number;
  mine: boolean;
  body: string;
  at: string;
  seen?: boolean;
}

function HelpInbox({ pass, at }: { pass: string; at: number }) {
  const [threads, setThreads] = useState<HelpThreadRow[] | null>(null);
  const [open, setOpen] = useState<HelpThreadRow | null>(null);
  const [msgs, setMsgs] = useState<HelpMsg[] | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const box = useRef<HTMLDivElement>(null);

  const loadList = useCallback(async () => {
    try {
      const r = await rpc<{ threads?: HelpThreadRow[]; error?: string }>('founder_support', { p_pass: pass });
      if (r?.threads) setThreads(r.threads);
    } catch {
      /* offline: keep the last list */
    }
  }, [pass]);

  const loadThread = useCallback(
    async (player: string) => {
      try {
        const r = await rpc<{ messages?: HelpMsg[]; error?: string }>('founder_support_thread', { p_pass: pass, p_player: player });
        if (r?.messages) setMsgs(r.messages);
      } catch {
        /* offline */
      }
    },
    [pass],
  );

  useEffect(() => {
    void loadList();
    const t = window.setInterval(() => {
      void loadList();
      if (open) void loadThread(open.player);
    }, 20_000);
    return () => window.clearInterval(t);
  }, [loadList, loadThread, open]);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs?.length]);

  const pick = (t: HelpThreadRow) => {
    setOpen(t);
    setMsgs(null);
    setText('');
    setErr('');
    void loadThread(t.player).then(loadList);
  };

  const reply = async () => {
    const body = text.trim();
    if (!open || !body || busy) return;
    setBusy(true);
    setErr('');
    try {
      const r = await rpc<string>('founder_support_reply', { p_pass: pass, p_player: open.player, p_body: body });
      if (r === 'ok') {
        setText('');
        await loadThread(open.player);
        void loadList();
      } else setErr(r === 'long' ? 'Keep it under 1,000 characters.' : r === 'locked' ? PROBLEM_TEXT.locked : 'Couldn’t send. Try again.');
    } catch {
      setErr(PROBLEM_TEXT.network);
    }
    setBusy(false);
  };

  const waiting = (threads ?? []).reduce((n, t) => n + t.unread, 0);

  if (open) {
    return (
      <Card title={`Help · @${open.name}`} id="fd-help" note={<button className="fd-link" onClick={() => (setOpen(null), void loadList())}>‹ All messages</button>}>
        <div ref={box} className="fd-chat" role="log" aria-label={`Messages with ${open.name}`}>
          {msgs === null ? (
            <Empty>Loading…</Empty>
          ) : (
            msgs.map((m) => (
              <div key={m.id} className={'fd-bubble ' + (m.mine ? 'me' : 'them')}>
                <span className="fd-bubble-body">{m.body}</span>
                <span className="fd-bubble-at">
                  {ago(m.at, at)}
                  {m.mine ? (m.seen ? ' · read' : ' · sent') : ''}
                </span>
              </div>
            ))
          )}
        </div>
        <form
          className="fd-form"
          onSubmit={(e) => {
            e.preventDefault();
            void reply();
          }}
        >
          <label className="fd-label" htmlFor="fd-help-reply">
            Reply to @{open.name}
          </label>
          <textarea id="fd-help-reply" className="fd-input fd-textarea" rows={3} maxLength={1000} value={text} onChange={(e) => (setText(e.target.value), setErr(''))} />
          <button className="fd-btn press" type="submit" disabled={busy || !text.trim()} style={{ opacity: busy || !text.trim() ? 0.4 : 1 }}>
            {busy ? 'Sending…' : 'Send reply'}
          </button>
        </form>
        {err && (
          <p className="fd-error" role="alert">
            {err}
          </p>
        )}
        <p className="fd-fine">They see your reply in Help &amp; support in the app (Settings, or the round button on the Leaderboard), with a red dot until they open it.</p>
      </Card>
    );
  }

  return (
    <Card title="Help messages" id="fd-help" note={waiting ? `${fmt(waiting)} waiting` : threads ? `${fmt(threads.length)} ${threads.length === 1 ? 'chat' : 'chats'}` : undefined}>
      {threads === null ? (
        <Empty>Loading…</Empty>
      ) : threads.length === 0 ? (
        <Empty>No messages yet. Players write from Help &amp; support in Settings or on the Leaderboard.</Empty>
      ) : (
        <ul className="fd-list">
          {threads.map((t) => (
            <li key={t.player}>
              <button className="fd-row fd-row-btn" onClick={() => pick(t)}>
                <span className="fd-av" aria-hidden="true">
                  <Avatar i={t.avatar} size={30} />
                </span>
                <span className="fd-row-main">
                  <span className="fd-row-name">@{t.name}</span>
                  <span className="fd-row-sub">
                    {t.last_mine ? 'You: ' : ''}
                    {t.last}
                  </span>
                </span>
                <span className="fd-row-end">
                  <span className="fd-row-time">{ago(t.at, at)}</span>
                  {t.unread ? <span className="fd-badge fd-badge-new">{t.unread} new</span> : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

// --- right now

function OnlineNow({ s, at }: { s: Stats; at: number }) {
  return (
    <section className="fd-online" aria-labelledby="fd-online-h">
      <div className="fd-online-top">
        <span className="fd-live" aria-hidden="true" />
        <h2 className="fd-eyebrow" id="fd-online-h">
          Online now
        </h2>
      </div>
      <div className="fd-hero">
        <span className="fd-hero-n">{fmt(s.online.length)}</span>
        <span className="fd-hero-l">{s.online.length === 1 ? 'player in the app' : 'players in the app'}</span>
      </div>
      {s.online.length > 0 ? (
        <ul className="fd-list fd-list-dark">
          {s.online.map((o, i) => (
            <li key={i} className="fd-row">
              <span className="fd-av fd-av-dark">
                <Avatar i={o.avatar} size={26} stroke={3.6} />
              </span>
              <span className="fd-row-main">
                <span className="fd-row-name">{o.name || 'No name yet'}</span>
                <span className="fd-row-sub">{placeText(o.place)}</span>
              </span>
              <span className="fd-row-end">{ago(o.last_seen, at)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fd-online-empty">Nobody has the app open right now.</p>
      )}
      {s.rooms.length > 0 && (
        <div className="fd-rooms">
          <h3 className="fd-eyebrow fd-eyebrow-dim">Friend matches now</h3>
          <ul className="fd-list fd-list-dark">
            {s.rooms.map((r) => (
              <li key={r.code} className="fd-row">
                <span className="fd-row-main">
                  <span className="fd-row-name">
                    {r.host_name} vs {r.guest_name}
                  </span>
                  <span className="fd-row-sub">
                    {GAME_NAME[r.game_id] ?? r.game_id} · round {r.round} · room {r.code}
                  </span>
                </span>
                <span className="fd-row-end fd-score">
                  {r.score.host}–{r.score.guest}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// --- headline numbers

function Tiles({ s }: { s: Stats }) {
  const t: { n: number; l: string; d?: string }[] = [
    { n: s.players.total, l: 'Players', d: s.players.new_7d ? `+${fmt(s.players.new_7d)} this week` : 'none new this week' },
    { n: s.players.active_today, l: 'Opened the app today', d: `${fmt(s.players.active_7d)} this week` },
    { n: s.plays.today, l: 'Games today', d: `${fmt(s.plays.last_7d)} this week` },
    { n: s.plays.total, l: 'Games counted', d: 'since tracking began' },
    { n: s.players.new_today, l: 'New players today' },
    { n: s.players.installed, l: 'Installed the app', d: `${pct(s.players.installed, s.players.total)}% of players` },
  ];
  return (
    <section className="fd-tiles" aria-label="Headline numbers">
      {t.map((x) => (
        <div key={x.l} className="fd-tile">
          <span className="fd-tile-n">{fmt(x.n)}</span>
          <span className="fd-tile-l">{x.l}</span>
          {x.d && <span className="fd-tile-d">{x.d}</span>}
        </div>
      ))}
    </section>
  );
}

// --- daily chart

type Metric = 'plays' | 'players' | 'new_players';
const METRICS: { id: Metric; label: string; title: string }[] = [
  { id: 'plays', label: 'Games', title: 'Games played' },
  { id: 'players', label: 'Players', title: 'Players who played' },
  { id: 'new_players', label: 'New', title: 'New players' },
];

function niceMax(v: number): number {
  if (v <= 4) return 4;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

/** A bar standing on the baseline with rounded top corners only. */
function bar(x: number, top: number, w: number, h: number, r: number): string {
  const rr = Math.min(r, h, w / 2);
  const b = top + h;
  return `M${x},${b}V${top + rr}Q${x},${top} ${x + rr},${top}H${x + w - rr}Q${x + w},${top} ${x + w},${top + rr}V${b}Z`;
}

function DailyChart({ days }: { days: Day[] }) {
  const [metric, setMetric] = useState<Metric>('plays');
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const plotRef = useRef<HTMLDivElement>(null);
  const val = (d: Day) => d[metric];
  const max = niceMax(Math.max(0, ...days.map(val)));
  const stacked = metric === 'plays';
  const W = 350 - 32; // card inner width
  const H = 150;
  const n = days.length || 1;
  const slot = W / n;
  const bw = Math.min(14, slot - 6);
  const y = (v: number) => H - (v / max) * H;
  const total = days.reduce((a, d) => a + val(d), 0);
  const m = METRICS.find((x) => x.id === metric)!;
  const h = hover !== null ? days[hover] : null;

  return (
    <Card title="Last 14 days" id="fd-days" note={`${fmt(total)} ${m.title.toLowerCase()}`}>
      <div className="fd-seg" role="tablist" aria-label="What to show">
        {METRICS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={metric === x.id}
            className={'fd-seg-b press' + (metric === x.id ? ' on' : '')}
            onClick={() => {
              setMetric(x.id);
              setHover(null);
            }}
          >
            {x.label}
          </button>
        ))}
      </div>
      {stacked && (
        <div className="fd-legend" aria-hidden="true">
          {SERIES.map((x) => (
            <span key={x.id}>
              <i style={{ background: x.color }} />
              {x.name}
            </span>
          ))}
        </div>
      )}
      {table ? (
        <table className="fd-table">
          <thead>
            <tr>
              <th scope="col">Day</th>
              {stacked ? (
                <>
                  {SERIES.map((x) => (
                    <th key={x.id} scope="col">
                      {x.name}
                    </th>
                  ))}
                  <th scope="col">All</th>
                </>
              ) : (
                <th scope="col">{m.title}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {[...days].reverse().map((d) => (
              <tr key={d.day}>
                <th scope="row">{longDay(d.day)}</th>
                {stacked ? (
                  <>
                    {SERIES.map((x) => (
                      <td key={x.id}>{fmt(d[x.id] ?? 0)}</td>
                    ))}
                    <td>{fmt(d.plays)}</td>
                  </>
                ) : (
                  <td>{fmt(val(d))}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="fd-plot" ref={plotRef} onMouseLeave={() => setHover(null)}>
          <svg width={W} height={H + 22} role="img" aria-label={`${m.title} per day for the last 14 days. ${fmt(total)} in all.`}>
            {[0.5, 1].map((f) => (
              <g key={f}>
                <line x1={0} x2={W} y1={y(max * f)} y2={y(max * f)} stroke="#E4E2EC" strokeWidth={1} />
                <text x={W} y={y(max * f) - 4} textAnchor="end" className="fd-axis">
                  {fmt(max * f)}
                </text>
              </g>
            ))}
            <line x1={0} x2={W} y1={H} y2={H} stroke="#C9C6D6" strokeWidth={1} />
            {days.map((d, i) => {
              const cx = slot * i + slot / 2;
              const x = cx - bw / 2;
              const dim = hover !== null && hover !== i;
              // stacked segments, bottom up, with a 2 px gap between them; only the top one is rounded
              const parts = stacked
                ? SERIES.map((sr) => ({ id: sr.id, v: d[sr.id] ?? 0, color: sr.color })).filter((p) => p.v > 0)
                : [{ id: 'one', v: val(d), color: C_GUESS }].filter((p) => p.v > 0);
              let top = H;
              const segs = parts.map((p, k) => {
                const hgt = H - y(p.v);
                const yTop = top - hgt;
                top = yTop - 2;
                return <path key={p.id} d={bar(x, yTop, bw, hgt, k === parts.length - 1 ? 4 : 0)} fill={p.color} />;
              });
              return (
                <g key={d.day} opacity={dim ? 0.45 : 1}>
                  {segs}
                  {(i % 2 === 1 || i === n - 1) && (
                    <text x={cx} y={H + 16} textAnchor="middle" className="fd-axis">
                      {i === n - 1 ? 'Today' : shortDay(d.day)}
                    </text>
                  )}
                  <rect
                    x={slot * i}
                    y={0}
                    width={slot}
                    height={H + 22}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                    onClick={() => setHover(hover === i ? null : i)}
                    aria-hidden="true"
                  />
                </g>
              );
            })}
          </svg>
          {h && hover !== null && (
            <div
              className="fd-tip"
              role="status"
              style={{ left: Math.min(Math.max(slot * hover + slot / 2 - 70, 0), W - 140) }}
            >
              <b>{hover === n - 1 ? 'Today' : longDay(h.day)}</b>
              {stacked ? (
                <>
                  {SERIES.map((x) => (
                    <span key={x.id}>
                      <i style={{ background: x.color }} />
                      {x.name} <em>{fmt(h[x.id] ?? 0)}</em>
                    </span>
                  ))}
                </>
              ) : (
                <span>
                  {m.title} <em>{fmt(val(h))}</em>
                </span>
              )}
            </div>
          )}
        </div>
      )}
      <button className="fd-link" onClick={() => setTable(!table)}>
        {table ? 'Show as chart' : 'Show as table'}
      </button>
    </Card>
  );
}

// --- which game, how

function GameSplit({ s }: { s: Stats }) {
  const counts = SERIES.map((x) => ({ ...x, n: s.plays[x.id] ?? 0 }));
  const all = counts.reduce((t, x) => t + x.n, 0);
  // whole percentages that add up to 100
  const shares = counts.map((x) => pct(x.n, all));
  if (all) shares[shares.length - 1] = 100 - shares.slice(0, -1).reduce((t, v) => t + v, 0);
  const modes = [
    { l: 'Guessing alone', n: s.plays.solo },
    { l: 'Against the computer', n: s.plays.computer },
    { l: 'With a friend online', n: s.plays.friend },
    { l: 'Two on one phone', n: s.plays.phone },
  ];
  const mMax = Math.max(1, ...modes.map((x) => x.n));
  return (
    <Card title="What gets played" id="fd-split" note={`${fmt(all)} games`}>
      {all === 0 ? (
        <Empty>No games counted yet. They show up here as soon as someone finishes one.</Empty>
      ) : (
        <>
          <div className="fd-split" role="img" aria-label={counts.map((x, i) => `${x.name} ${shares[i]}%`).join(', ')}>
            {counts.map((x) => (x.n > 0 ? <span key={x.id} style={{ flex: x.n, background: x.color }} /> : null))}
          </div>
          <div className="fd-split-l" aria-hidden="true">
            {counts.map((x, i) => (
              <span key={x.id}>
                <i style={{ background: x.color }} />
                {x.name} <b>{shares[i]}%</b> · {fmt(x.n)}
              </span>
            ))}
          </div>
          <ul className="fd-modes">
            {modes.map((x) => (
              <li key={x.l}>
                <span className="fd-mode-l">{x.l}</span>
                <span className="fd-mode-bar">
                  <span style={{ width: `${(x.n / mMax) * 100}%` }} />
                </span>
                <span className="fd-mode-n">{fmt(x.n)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}

// --- people

function TopPlayers({ top, at }: { top: Top[]; at: number }) {
  return (
    <Card title="Top players" id="fd-top" note="most games">
      {top.length === 0 ? (
        <Empty>Nobody has finished a game yet.</Empty>
      ) : (
        <ol className="fd-list">
          {top.map((p, i) => (
            <li key={i} className="fd-row">
              <span className={'fd-rank' + (i < 3 ? ' gold' : '')}>{i + 1}</span>
              <span className="fd-av">
                <Avatar i={p.avatar} size={26} stroke={3.6} />
              </span>
              <span className="fd-row-main">
                <span className="fd-row-name">{p.name || 'No name yet'}</span>
                <span className="fd-row-sub">
                  {p.fav ? `Loves ${GAME_NAME[p.fav] ?? p.fav} · ` : ''}
                  {ago(p.last_seen, at)}
                </span>
              </span>
              <span className="fd-row-end">
                <span className="fd-big">
                  <b>{fmt(p.played)}</b> games
                </span>
                <span className="fd-row-sub">
                  {fmt(p.won)} won ({pct(p.won, p.played)}%)
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

function RecentGames({ recent, at }: { recent: Recent[]; at: number }) {
  const [more, setMore] = useState(false);
  const shown = more ? recent : recent.slice(0, 8);
  return (
    <Card title="Latest games" id="fd-recent">
      {recent.length === 0 ? (
        <Empty>Finished games will appear here.</Empty>
      ) : (
        <ul className="fd-list">
          {shown.map((r, i) => (
            <li key={i} className="fd-row">
              <span className="fd-av">
                <Avatar i={r.avatar} size={26} stroke={3.6} />
              </span>
              <span className="fd-row-main">
                <span className="fd-row-name">{r.name || 'No name yet'}</span>
                <span className="fd-row-sub">{playLine(r)}</span>
              </span>
              <span className="fd-row-end fd-row-time">{ago(r.created_at, at)}</span>
            </li>
          ))}
        </ul>
      )}
      {recent.length > 8 && (
        <button className="fd-link" onClick={() => setMore(!more)}>
          {more ? 'Show fewer' : `Show the last ${recent.length}`}
        </button>
      )}
    </Card>
  );
}

function AllPlayers({ all, at }: { all: Player[]; at: number }) {
  const [q, setQ] = useState('');
  const [more, setMore] = useState(false);
  const list = all.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));
  const shown = more || q ? list : list.slice(0, 12);
  return (
    <Card title="All players" id="fd-all" note={`${fmt(all.length)} · newest activity first`}>
      {all.length === 0 ? (
        <Empty>No players yet. Share the app link to get your first ones.</Empty>
      ) : (
        <>
          <input className="fd-input fd-search" type="search" placeholder="Find a player" aria-label="Find a player" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="fd-list">
            {shown.map((p, i) => (
              <li key={i} className="fd-row">
                <span className="fd-av">
                  <Avatar i={p.avatar} size={26} stroke={3.6} />
                </span>
                <span className="fd-row-main">
                  <span className="fd-row-name">
                    {p.name || 'No name yet'}
                    {p.installed && <span className="fd-badge">App</span>}
                  </span>
                  <span className="fd-row-sub">
                    Joined {ago(p.first_seen, at)} · {fmt(p.sessions)} {p.sessions === 1 ? 'visit' : 'visits'}
                  </span>
                </span>
                <span className="fd-row-end">
                  {fmt(p.played)} games
                  <span className="fd-row-sub">seen {ago(p.last_seen, at)}</span>
                </span>
              </li>
            ))}
          </ul>
          {q && list.length === 0 && <Empty>No player called “{q}”.</Empty>}
          {!q && list.length > 12 && (
            <button className="fd-link" onClick={() => setMore(!more)}>
              {more ? 'Show fewer' : `Show all ${fmt(list.length)}`}
            </button>
          )}
        </>
      )}
    </Card>
  );
}

// --- passcode

// --- tell everyone

/** One push to every phone that tapped "Notify me" on Home (for a new game). */
function NotifyAll({ pass, push, at, onSent }: { pass: string; push?: Stats['push']; at: number; onSent: () => void }) {
  const [title, setTitle] = useState('A new game just woke up');
  const [body, setBody] = useState('A new game just woke up in Prime: come play!');
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const phones = push?.phones ?? 0;
  const send = async () => {
    if (!armed) {
      setArmed(true);
      setMsg(null);
      return;
    }
    setArmed(false);
    setBusy(true);
    try {
      const res = await fetch(FN_URL, {
        method: 'POST',
        headers: { apikey: ANON ?? '', Authorization: `Bearer ${ANON ?? ''}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ pass, title: title.trim(), body: body.trim() }),
      });
      const r = (await res.json()) as { ok?: boolean; sent?: number; error?: string };
      if (r.ok) setMsg({ ok: true, t: `Sent to ${fmt(r.sent ?? 0)} ${r.sent === 1 ? 'phone' : 'phones'}.` });
      else setMsg({ ok: false, t: r.error === 'locked' ? PROBLEM_TEXT.locked : r.error === 'not_set_up' ? 'Push isn’t set up on the server yet.' : 'Couldn’t send. Lock and open the dashboard again, then retry.' });
      onSent();
    } catch {
      setMsg({ ok: false, t: PROBLEM_TEXT.network });
    } finally {
      setBusy(false);
    }
  };
  return (
    <Card title="Tell everyone" id="fd-notify" note={`${fmt(phones)} ${phones === 1 ? 'phone' : 'phones'} with notifications on`}>
      <p className="fd-fine">
        Sends a notification to every phone with Prime notifications on: play reminders, or “Notify me” for new games. Use it for news like a new game or the challenge ending.
        {push?.last_sent ? ` Last sent ${ago(push.last_sent, at)}.` : ''}
      </p>
      <form
        className="fd-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!busy && phones > 0 && title.trim() && body.trim()) void send();
        }}
      >
        <label className="fd-label" htmlFor="fd-n-title">
          Title
        </label>
        <input id="fd-n-title" className="fd-input" value={title} maxLength={60} onChange={(e) => (setTitle(e.target.value), setArmed(false))} />
        <label className="fd-label" htmlFor="fd-n-body">
          Message
        </label>
        <input id="fd-n-body" className="fd-input" value={body} maxLength={160} onChange={(e) => (setBody(e.target.value), setArmed(false))} />
        <button className="fd-btn press" type="submit" disabled={busy || phones === 0 || !title.trim() || !body.trim()} style={{ opacity: busy || phones === 0 ? 0.4 : 1 }}>
          {busy ? 'Sending…' : armed ? `Tap again to send to ${fmt(phones)}` : 'Notify everyone'}
        </button>
      </form>
      {msg && (
        <p className={msg.ok ? 'fd-okay' : 'fd-error'} role="status">
          {msg.t}
        </p>
      )}
    </Card>
  );
}

function Account({ pass, onLock, onPassChanged }: { pass: string; onLock: () => void; onPassChanged: (p: string) => void }) {
  const [open, setOpen] = useState(false);
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const save = async () => {
    if (next.length < 8) return setMsg({ ok: false, t: 'Use at least 8 characters.' });
    if (next !== again) return setMsg({ ok: false, t: 'The two passcodes don’t match.' });
    try {
      const r = await rpc<string>('founder_change_pass', { p_old: pass, p_new: next });
      if (r === 'ok') {
        onPassChanged(next);
        setNext('');
        setAgain('');
        setOpen(false);
        setMsg({ ok: true, t: 'Passcode changed.' });
      } else setMsg({ ok: false, t: r === 'locked' ? PROBLEM_TEXT.locked : 'Couldn’t change it. Lock and open the dashboard again, then retry.' });
    } catch {
      setMsg({ ok: false, t: PROBLEM_TEXT.network });
    }
  };
  return (
    <section className="fd-foot">
      <p className="fd-fine">
        Numbers count from when tracking started. Games played before that are included in each player’s totals from their phone. “Online” means the app was open in the last 2 minutes.
      </p>
      {msg && (
        <p className={msg.ok ? 'fd-okay' : 'fd-error'} role="status">
          {msg.t}
        </p>
      )}
      {open ? (
        <form
          className="fd-form"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <label className="fd-label" htmlFor="fd-new">
            New passcode
          </label>
          <input id="fd-new" className="fd-input" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
          <label className="fd-label" htmlFor="fd-again">
            Type it again
          </label>
          <input id="fd-again" className="fd-input" type="password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} />
          <button className="fd-btn press" type="submit">
            Save passcode
          </button>
          <button className="fd-btn fd-btn-soft press" type="button" onClick={() => setOpen(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="fd-foot-btns">
          <button className="fd-btn fd-btn-soft press" onClick={() => (setOpen(true), setMsg(null))}>
            Change passcode
          </button>
          <button className="fd-btn fd-btn-soft press" onClick={onLock}>
            Lock
          </button>
        </div>
      )}
    </section>
  );
}
