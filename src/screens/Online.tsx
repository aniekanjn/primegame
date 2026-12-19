import { useEffect, useMemo, useRef, useState } from 'react';
import { LEVELS, LEVEL_IDS, normalizeCode, type LevelId } from '../game/logic';
import { api, NetError, type RoomState } from '../online/api';
import { useRoom, useOnline } from '../online/useRoom';
import { Dialog, Sheet } from '../components/Overlay';
import { BackIcon, ChevronIcon, TrophyIcon } from '../components/Icons';
import { FeedbackCard, GuessPanel } from '../components/GuessPanel';
import { Confetti } from './Single';
import type { Sfx } from '../feedback';

type Fx = (k: Sfx | 'buzz-tap' | 'buzz-error') => void;

const Dots = () => (
  <span aria-hidden="true">
    <span className="p-dot">.</span>
    <span className="p-dot">.</span>
    <span className="p-dot">.</span>
  </span>
);

const levelLine = (id: LevelId, each = false) => {
  const l = LEVELS[id];
  return `${l.name} · ${l.min} to ${l.max} · ${l.tries} tries${each ? ' each' : ''}`;
};

const initialOf = (name: string) => (name.trim()[0] ?? '?').toUpperCase();

function MeAvatar({ big }: { big?: boolean }) {
  return (
    <span className={`me-avatar ${big ? 'big' : ''}`} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" />
    </span>
  );
}
function FriendAvatar({ name, big }: { name: string; big?: boolean }) {
  return <span className={`initial ${big ? 'big' : ''}`} aria-hidden="true">{initialOf(name)}</span>;
}

function ConnBanner({ conn, onHome }: { conn: 'ok' | 'reconnecting' | 'lost'; onHome: () => void }) {
  if (conn === 'ok') return null;
  if (conn === 'reconnecting')
    return <div className="conn-banner" role="status">Reconnecting…</div>;
  return (
    <div className="conn-lost">
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="lost-t">
        <h2 id="lost-t">Connection lost.</h2>
        <p>Your game was saved as unfinished.</p>
        <div className="stack">
          <button type="button" className="btn btn-primary plain" onClick={onHome} autoFocus>Back to home</button>
        </div>
      </div>
    </div>
  );
}

function ErrorLine({ text }: { text: string }) {
  return (
    <div role="alert" className="inline-msg">
      <span className="im-icon" aria-hidden="true">!</span>
      <div className="im-1">{text}</div>
    </div>
  );
}

// ---------------------------------------------------------------- Join

interface JoinProps {
  player: string;
  name: string;
  note: string | null;
  onBack: () => void;
  onJoined: (code: string) => void;
}

export function Join({ player, name, note, onBack, onJoined }: JoinProps) {
  const [code, setCode] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [focused, setFocused] = useState(false);
  const online = useOnline();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const join = async () => {
    if (code.length < 4 || busy) return;
    if (!online) {
      setErr('You’re offline. Connect to the internet and try again.');
      return;
    }
    setBusy(true);
    try {
      const r = await api.joinRoom(code, player, name);
      if (r === 'ok') onJoined(code);
      else if (r === 'not_found') setErr(`We couldn’t find room ${code}. Check the code with your friend.`);
      else if (r === 'full') setErr('That room already has 2 players.');
      else setErr('That code has expired. Ask your friend for a new one.');
    } catch (e) {
      setErr(e instanceof NetError ? 'You’re offline. Connect to the internet and try again.' : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const ready = code.length === 4;
  return (
    <div className="screen scroll">
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={onBack}><BackIcon /></button>
        <h1>Join a friend</h1>
      </div>
      {note && <div className="inline-note" role="status">{note}</div>}
      <div className="join-hero" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" /></div>
      <h2 className="row-title" style={{ marginTop: 18, fontSize: '1.375rem', textAlign: 'center' }}>
        <label htmlFor="room-code">Type your friend’s room code</label>
      </h2>
      <p className="center" style={{ marginTop: 4, fontSize: '1rem' }}>It has 4 letters and numbers, like K7P2.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void join();
        }}
      >
        <div className="code-boxes" onClick={() => inputRef.current?.focus()}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              aria-hidden="true"
              className={`code-box ${err ? 'err' : focused && i === Math.min(code.length, 3) ? 'active' : ''}`}
            >
              {code[i] ?? ''}
              {focused && !err && i === code.length && <span className="caret" style={{ height: 36 }} />}
            </div>
          ))}
          <input
            ref={inputRef}
            id="room-code"
            className="code-input"
            type="text"
            value={code}
            maxLength={4}
            autoCapitalize="characters"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            inputMode="text"
            aria-invalid={err ? 'true' : undefined}
            aria-describedby={err ? 'join-err' : 'join-help'}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => {
              setCode(normalizeCode(e.target.value));
              setErr(null);
            }}
          />
        </div>
        {err ? (
          <div id="join-err"><ErrorLine text={err} /></div>
        ) : (
          <p id="join-help" className="helper" style={{ marginTop: 10 }}>Letters and numbers only. Not case sensitive.</p>
        )}
        <div style={{ marginTop: 22 }}>
          <button type="submit" className={`btn ${ready ? 'btn-primary' : 'btn-pale'}`} aria-disabled={!ready || busy}>
            {busy ? 'JOINING…' : 'JOIN'}
          </button>
        </div>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------- Room flow (after create or join)

interface FlowProps {
  code: string;
  player: string;
  myName: string;
  keyboard: boolean;
  fx: Fx;
  onHome: () => void;
  onKicked: (note: string) => void;
  onResult: (won: boolean | null) => void;
}

export function RoomFlow({ code, player, myName, keyboard, fx, onHome, onKicked, onResult }: FlowProps) {
  const { state, conn, refresh } = useRoom(code, player);
  const [note, setNote] = useState<string | null>(null);
  const prevGuest = useRef<string | null>(null);
  const prevHost = useRef<string | null>(null);
  const reported = useRef<string>('');
  const myRole = useRef<'host' | 'guest' | null>(null);

  // Watch for the other player leaving.
  useEffect(() => {
    if (!state) return;
    if (!state.exists || state.status === 'cancelled' || state.member === false) {
      if (myRole.current === 'host') onHome();
      else onKicked(prevHost.current ? `${prevHost.current} left the room.` : 'That code has expired. Ask your friend for a new one.');
      return;
    }
    myRole.current = state.role ?? null;
    if (state.role === 'host') {
      if (prevGuest.current && !state.guest_name) setNote(`${prevGuest.current} left the room.`);
      if (state.guest_name) setNote(null);
      prevGuest.current = state.guest_name ?? null;
    } else {
      prevHost.current = state.host_name ?? null;
    }
  }, [state, onHome, onKicked]);

  // Sounds for the result, once per round.
  useEffect(() => {
    if (state?.status === 'finished' && state.round != null) {
      const k = `${state.round}`;
      if (reported.current !== k) {
        reported.current = k;
        const won = state.winner === 'draw' ? null : state.winner === state.role;
        onResult(won);
      }
    }
  }, [state, onResult]);

  const leave = async () => {
    try {
      await api.leave(code, player);
    } catch {
      /* ignore */
    }
    onHome();
  };

  if (!state || !state.exists || !state.member) {
    return (
      <div className="screen">
        <ConnBanner conn={conn} onHome={onHome} />
        <div className="grow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} role="status">
          <span className="row-title">Connecting<Dots /></span>
        </div>
      </div>
    );
  }

  const banner = <ConnBanner conn={conn} onHome={onHome} />;
  const s = state;
  switch (s.status) {
    case 'waiting':
      return <HostRoom s={s} player={player} banner={banner} note={note} onLeave={leave} refresh={refresh} />;
    case 'ready':
      return <Lobby s={s} player={player} banner={banner} onLeave={leave} refresh={refresh} />;
    case 'playing':
      return <Duel s={s} player={player} myName={myName} banner={banner} keyboard={keyboard} fx={fx} onLeave={leave} refresh={refresh} />;
    case 'finished':
      return <DuelResult s={s} player={player} myName={myName} banner={banner} onLeave={leave} refresh={refresh} />;
    default:
      return null;
  }
}

interface SubProps {
  s: RoomState;
  player: string;
  banner: React.ReactNode;
  onLeave: () => void;
  refresh: () => Promise<void>;
}

// ---------------------------------------------------------------- Your room code (host)

function HostRoom({ s, player, banner, note, onLeave, refresh }: SubProps & { note: string | null }) {
  const code = s.code!;
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [picking, setPicking] = useState(false);
  const shareText = `Play Prime with me! Tap Play with a friend → Join a friend and type ${code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const share = async () => {
    const url = window.location.origin + import.meta.env.BASE_URL;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Prime', text: shareText, url });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    await copy();
  };

  return (
    <div className="screen scroll">
      {banner}
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={() => setConfirm(true)}><BackIcon /></button>
        <h1>Your room code</h1>
      </div>
      {note && <div className="inline-note" role="status">{note}</div>}
      <p style={{ marginTop: 12, fontSize: '1.0625rem', lineHeight: 1.45 }}>
        Send this code to your friend. They tap <b>Join a friend</b> and type it in.
      </p>
      <div className="code-tiles" role="img" aria-label={`Room code: ${code.split('').join(' ')}`}>
        {code.split('').map((ch, i) => (
          <span key={i} className="code-tile" aria-hidden="true">{ch}</span>
        ))}
      </div>
      <div className="btn-row" style={{ marginTop: 16 }}>
        <button type="button" className="btn btn-outline" onClick={() => void copy()} aria-live="polite">
          {copied ? 'Copied!' : 'Copy code'}
        </button>
        <button type="button" className="btn btn-primary plain" style={{ minHeight: 60 }} onClick={() => void share()}>Share</button>
      </div>
      <div className="card pad level-card">
        <div>
          <div className="lc-label">Level</div>
          <div className="lc-val">{levelLine(s.level!)}</div>
        </div>
        <button type="button" className="link-btn" onClick={() => setPicking(true)}>Change</button>
      </div>
      <div className="wait-card" role="status">
        <img className="a-float8" src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" />
        <div>
          <b>Waiting for your friend<Dots /></b>
          <span>The game starts when they join. The code works for 10 minutes.</span>
        </div>
      </div>
      <div className="spacer" style={{ paddingTop: 16 }}>
        <button type="button" className="btn btn-danger-text" onClick={onLeave}>Cancel room</button>
      </div>

      {picking && (
        <Sheet title="Pick a level" onClose={() => setPicking(false)}>
          <div className="choices">
            {LEVEL_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={`choice ${id === s.level ? 'on' : ''}`}
                onClick={async () => {
                  setPicking(false);
                  try { await api.setLevel(code, player, id); } catch { /* banner will show */ }
                  void refresh();
                }}
              >
                <span className="grow">
                  <span className="c-title">{LEVELS[id].name}</span>
                  <span className="c-sub">Numbers {LEVELS[id].min} to {LEVELS[id].max} · {LEVELS[id].tries} tries</span>
                </span>
                <ChevronIcon size={26} />
              </button>
            ))}
          </div>
        </Sheet>
      )}
      {confirm && (
        <Dialog
          title="Cancel this room?"
          text="Your friend won’t be able to join with this code."
          confirm="Cancel room"
          cancel="Keep waiting"
          danger
          onConfirm={onLeave}
          onCancel={() => setConfirm(false)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Lobby

function Lobby({ s, player, banner, onLeave, refresh }: SubProps) {
  const isHost = s.role === 'host';
  const friend = (isHost ? s.guest_name : s.host_name) ?? '';
  const me = (isHost ? s.host_name : s.guest_name) ?? '';
  const [busy, setBusy] = useState(false);
  const start = async () => {
    setBusy(true);
    try { await api.start(s.code!, player); } catch { /* banner */ }
    await refresh();
    setBusy(false);
  };
  return (
    <div className="screen scroll">
      {banner}
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Leave room" onClick={onLeave}><BackIcon /></button>
        <h1>Ready to play!</h1>
      </div>
      <p style={{ marginTop: 12, fontSize: '1.0625rem', lineHeight: 1.45 }}>
        {isHost ? <><b>{friend}</b> joined room {s.code}.</> : <>You joined room {s.code}.</>} You’ll both guess the same secret number.
      </p>
      <div className="players">
        <div className="card player-card">
          <MeAvatar big />
          <span className="pc-name">{me}</span>
          <span className="pc-role">{isHost ? 'You · room host' : 'You'}</span>
          <span className="ready-pill">Ready</span>
        </div>
        <span className="vs" aria-hidden="true">VS</span>
        <div className="card player-card">
          <FriendAvatar name={friend} big />
          <span className="pc-name">{friend}</span>
          <span className="pc-role">{isHost ? 'Your friend' : 'Your friend · room host'}</span>
          <span className="ready-pill">Ready</span>
        </div>
      </div>
      <div className="card pad level-card">
        <div>
          <div className="lc-label">Level</div>
          <div className="lc-val">{levelLine(s.level!, true)}</div>
        </div>
      </div>
      <div className="rules">
        Fewer tries wins.
        <br />
        Same number of tries? The faster one wins.
      </div>
      <div className="spacer" style={{ paddingTop: 20 }}>
        {isHost ? (
          <button type="button" className="btn btn-primary" onClick={() => void start()} disabled={busy}>
            START CHALLENGE
          </button>
        ) : (
          <div className="waiting-line" role="status">Waiting for {friend} to start<Dots /></div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Duel

function Duel({ s, player, banner, keyboard, fx, onLeave, refresh }: SubProps & { myName: string; keyboard: boolean; fx: Fx }) {
  const level = LEVELS[s.level!];
  const isHost = s.role === 'host';
  const friend = (isHost ? s.guest_name : s.host_name) ?? '';
  const me = s.me!;
  const op = s.opponent;
  const [quit, setQuit] = useState(false);
  const previous = useMemo(() => me.guesses.map((g) => g.value), [me.guesses]);
  const left = level.tries - me.tries;
  const last = me.guesses[me.guesses.length - 1];

  const onGuess = async (value: number) => {
    try {
      const r = await api.guess(s.code!, player, value);
      if (!r.ok) {
        if (r.error === 'empty' || r.error === 'out_of_range' || r.error === 'repeat') return r.error;
      } else if (r.result === 'correct') {
        fx('win');
      } else {
        fx('wrong');
      }
    } catch {
      /* banner shows; progress is kept on the server */
    }
    await refresh();
    return null;
  };

  let opStatus: React.ReactNode = <>still guessing<Dots /></>;
  if (op?.found) opStatus = <b>found it in {op.tries === 1 ? '1 try' : `${op.tries} tries`}!</b>;
  else if (op?.done) opStatus = 'out of tries';

  const message = me.done ? (
    <div className="msg-area compact">
      <div className="waiting-card" role="status">
        <img className="a-float8" src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" style={{ width: 56 }} />
        <span>Waiting for {friend} to finish<Dots /></span>
      </div>
    </div>
  ) : last && last.result !== 'correct' ? (
    <FeedbackCard result={last.result} value={last.value} k={me.guesses.length} />
  ) : (
    <div className="msg-area compact">
      <img className="game-mascot a-float8" src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" />
      <div className="bubble">Same secret number for you and {friend}. Find it first!</div>
    </div>
  );

  return (
    <div className="screen fixed">
      {banner}
      <div className="topbar">
        <button type="button" className="round-btn" aria-label="Quit game" onClick={() => setQuit(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <div className="label">CHALLENGE · {level.name.toUpperCase()}</div>
        <div className="tries">{left === 1 ? '1 try left' : `${left} tries left`}</div>
      </div>
      <div className="friend-strip" role="status">
        <FriendAvatar name={friend} />
        <span className="grow" style={{ minWidth: 0 }}>
          <span className="fs-name">{friend}</span>
          <span className="fs-status">
            {op ? `${op.tries === 1 ? '1 try' : `${op.tries} tries`} used · ` : ''}
            {opStatus}
          </span>
        </span>
        <span className="dots" aria-hidden="true">
          {Array.from({ length: level.tries }, (_, i) => (
            <span key={i} className={i < (op?.tries ?? 0) ? 'used' : ''} />
          ))}
        </span>
      </div>
      <GuessPanel
        level={level}
        previous={previous}
        onGuess={onGuess}
        message={message}
        disabled={me.done}
        keyboard={keyboard && !quit}
        fx={fx}
        roundKey={`${s.round}`}
      />
      {quit && (
        <Dialog
          title="Leave this game?"
          text={`${friend} will win this round.`}
          confirm="Leave"
          cancel="Keep playing"
          danger
          onConfirm={onLeave}
          onCancel={() => setQuit(false)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Result

function DuelResult({ s, player, myName, banner, onLeave, refresh }: SubProps & { myName: string }) {
  const isHost = s.role === 'host';
  const friend = (isHost ? s.guest_name : s.host_name) ?? '';
  const meName = (isHost ? s.host_name : s.guest_name) ?? myName;
  const draw = s.winner === 'draw';
  const iWon = !draw && s.winner === s.role;
  const [busy, setBusy] = useState(false);

  const rows = [
    { name: `${meName} (you)`, p: s.me!, win: iWon, me: true },
    { name: friend, p: s.opponent!, win: !draw && !iWon, me: false },
  ];

  const rematch = async () => {
    setBusy(true);
    try { await api.rematch(s.code!, player); } catch { /* banner */ }
    await refresh();
    setBusy(false);
  };

  return (
    <div className="screen">
      {banner}
      <div className="banner small">
        {iWon && <Confetti />}
        <img
          className={iWon ? 'a-jump' : draw ? 'a-float8' : 'a-sway'}
          src={`${import.meta.env.BASE_URL}mascot/mascot-${iWon ? 'win' : draw ? 'happy' : 'sad'}.webp`}
          alt=""
        />
      </div>
      <h1 className="result-title mid">
        {draw ? 'It’s a draw!' : iWon ? `You beat ${friend}!` : `${friend} wins this time!`}
      </h1>
      <p className="result-text">
        The secret number was <span className="big-num">{s.secret}</span>.
      </p>
      <div className="card board">
        {rows.map((r) => (
          <div className="board-row" key={r.name + r.me}>
            {r.me ? <MeAvatar /> : <FriendAvatar name={friend} />}
            <span className="br-name">{r.name}</span>
            <span className="br-score">
              {r.p?.found ? (r.p.tries === 1 ? '1 try' : `${r.p.tries} tries`) : 'Didn’t find it'}
            </span>
            {r.win ? (
              <span className="trophy" role="img" aria-label="Winner"><TrophyIcon /></span>
            ) : (
              <span className="trophy-space" />
            )}
          </div>
        ))}
      </div>
      <div className="result-actions">
        <button type="button" className="btn btn-primary" onClick={() => void rematch()} disabled={busy}>REMATCH</button>
        <button type="button" className="btn btn-white" onClick={onLeave}>Back to home</button>
      </div>
    </div>
  );
}
