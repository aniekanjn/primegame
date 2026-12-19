// XO with a friend online, through the shared rooms backend. The server holds the board.

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Board, Mark as MarkT } from './logic';
import { OMark, XMark } from './Marks';
import { GameView, Dots, type Banner, type ResultInfo } from './GameView';
import { rooms, type RoomState } from '../../app/online/api';
import { useRoom, type Conn } from '../../app/online/useRoom';
import { Dialog } from '../../app/shell/Overlay';
import { BackIcon } from '../../app/shell/Icons';
import { HUB_NAME, mascot } from '../../app/shell/ui';
import type { Fx } from '../../app/shell/feedback';

export interface XoView {
  board: Board;
  turn: MarkT;
  my_mark: MarkT;
  win_line: number[] | null;
  last: number | null;
  winner: 'host' | 'guest' | 'draw' | null;
}

type MoveReply = { ok: true } | { ok: false; error: 'not_playing' | 'bad_index' | 'not_your_turn' | 'taken' };

interface FlowProps {
  code: string;
  player: string;
  fx: Fx;
  /** Back to the XO home screen. */
  onHome: () => void;
  /** "Join instead": the hub's Join screen. */
  onJoin: () => void;
  /** Called once per finished round. */
  onResult: (r: 'win' | 'lose' | 'draw') => void;
}

/** Remembers which rounds were already counted, so a reload doesn't count them twice. */
function alreadyCounted(key: string): boolean {
  try {
    if (sessionStorage.getItem(key)) return true;
    sessionStorage.setItem(key, '1');
  } catch {
    /* fall back to the in-memory check */
  }
  return false;
}

function ConnBanner({ conn }: { conn: Conn }) {
  if (conn !== 'reconnecting') return null;
  return <div className="conn-banner" role="status">Reconnecting…</div>;
}

function Stop({ title, text, button, onClick }: { title: string; text?: string; button: string; onClick: () => void }) {
  return (
    <div className="screen xo">
      <div className="conn-lost">
        <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="xo-stop-t">
          <h2 id="xo-stop-t">{title}</h2>
          {text && <p>{text}</p>}
          <div className="stack">
            <button type="button" className="btn btn-primary plain" onClick={onClick} autoFocus>{button}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function XoRoom({ code, player, fx, onHome, onJoin, onResult }: FlowProps) {
  const { state, conn, refresh } = useRoom<XoView>(code, player, 700);
  const [gone, setGone] = useState<string | null>(null);
  const [left, setLeft] = useState<string | null>(null);
  const prevGuest = useRef<string | null>(null);
  const prevHost = useRef<string | null>(null);
  const myRole = useRef<'host' | 'guest' | null>(null);
  const reported = useRef('');
  const started = useRef(false);

  const status = state?.status;
  const exists = state?.exists;
  const member = state?.member;
  const role = state?.role;
  const guestName = state?.guest_name ?? null;
  const hostName = state?.host_name ?? null;

  // The other player leaving, or the room going away.
  useEffect(() => {
    if (!state) return;
    if (!exists || status === 'cancelled' || member === false) {
      if (myRole.current === 'host') onHome();
      else setGone(prevHost.current ? `${prevHost.current} left the game.` : 'That code has expired. Ask your friend for a new one.');
      return;
    }
    myRole.current = role ?? null;
    if (role === 'host') {
      if (prevGuest.current && !guestName) setLeft(`${prevGuest.current} left the game.`);
      if (guestName) setLeft(null);
      prevGuest.current = guestName;
    } else {
      prevHost.current = hostName;
    }
  }, [state, exists, status, member, role, guestName, hostName, onHome]);

  // Older rooms may wait in the lobby; XO starts straight away.
  useEffect(() => {
    if (status === 'ready' && role === 'host' && !started.current) {
      started.current = true;
      void rooms.start(code, player).finally(() => void refresh());
    }
    if (status !== 'ready') started.current = false;
  }, [status, role, code, player, refresh]);

  // Count each finished round once on this phone.
  const round = state?.round;
  const winner = state?.game?.winner;
  useEffect(() => {
    if (status === 'finished' && round != null && winner && role) {
      const k = `pg:counted:xo:${code}:${round}`;
      if (reported.current === k) return;
      reported.current = k;
      if (alreadyCounted(k)) return;
      onResult(winner === 'draw' ? 'draw' : winner === role ? 'win' : 'lose');
    }
  }, [status, round, winner, role, code, onResult]);

  const leave = useCallback(async () => {
    try {
      await rooms.leave(code, player);
    } catch {
      /* ignore */
    }
    onHome();
  }, [code, player, onHome]);

  if (conn === 'lost') return <Stop title="Connection lost." button="Back to home" onClick={onHome} />;
  if (gone) return <Stop title={gone} button="Back to home" onClick={onHome} />;

  if (!state || !state.exists || !state.member || status === 'ready') {
    return (
      <div className="screen xo">
        <ConnBanner conn={conn} />
        <div className="grow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} role="status">
          <span className="row-title">Connecting<Dots /></span>
        </div>
      </div>
    );
  }

  if (status === 'waiting') {
    return (
      <>
        <HostRoom
          code={code}
          conn={conn}
          onCancel={() => void leave()}
          onJoin={() => void rooms.leave(code, player).catch(() => undefined).finally(onJoin)}
        />
        {left && (
          <Dialog
            title={left}
            text="Keep the room open and someone can join with the same code."
            confirm="Back to home"
            cancel="Keep the room"
            onConfirm={() => void leave()}
            onCancel={() => setLeft(null)}
          />
        )}
      </>
    );
  }

  return <OnlineGame s={state} player={player} conn={conn} fx={fx} refresh={refresh} onLeave={() => void leave()} />;
}

// ---------------------------------------------------------------- Play online (host waiting)

function HostRoom({ code, conn, onCancel, onJoin }: { code: string; conn: Conn; onCancel: () => void; onJoin: () => void }) {
  const [copied, setCopied] = useState(false);
  const joinUrl = `${window.location.origin}${import.meta.env.BASE_URL}join/${code}`;
  const shareText = `Play XO with me! Open ${HUB_NAME}, tap Play with a friend and type ${code}.`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore */
      }
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'XO', text: shareText, url: joinUrl });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    await copy();
  };

  return (
    <div className="screen scroll xo">
      <ConnBanner conn={conn} />
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={onCancel}><BackIcon /></button>
        <h1>Play online</h1>
      </div>
      <p className="xo-room-p">
        Send this code to your friend. They open {HUB_NAME}, tap <b>Play with a friend</b> and type it in.
      </p>
      <div className="code-tiles xo-code" role="img" aria-label={`Room code: ${code.split('').join(' ')}`}>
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
      <div className="xo-vs">
        <span className="xv-side"><XMark size={20} />You</span>
        <span className="xv-vs" aria-label="versus">VS</span>
        <span className="xv-side"><OMark size={20} />Your friend</span>
        <span className="xv-first">X goes first</span>
      </div>
      <div className="wait-card xo-wait" role="status">
        <img className="a-float8" src={mascot()} alt="" />
        <div>
          <b>Waiting for your friend<Dots /></b>
          <span>
            The game starts as soon as they join. Have a code?{' '}
            <button type="button" className="xo-inline-link" onClick={onJoin}>Join instead</button>
          </span>
        </div>
      </div>
      <div className="spacer" style={{ paddingTop: 16 }}>
        <button type="button" className="btn btn-danger-text" onClick={onCancel}>Cancel room</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- The online game

function OnlineGame({ s, player, conn, fx, refresh, onLeave }: {
  s: RoomState<XoView>;
  player: string;
  conn: Conn;
  fx: Fx;
  refresh: () => Promise<void>;
  onLeave: () => void;
}) {
  const g = s.game!;
  const isHost = s.role === 'host';
  const friend = (isHost ? s.guest_name : s.host_name) ?? 'Your friend';
  const me = (isHost ? s.host_name : s.guest_name) ?? 'You';
  const myMark = g.my_mark;
  const theirMark: MarkT = myMark === 'X' ? 'O' : 'X';
  const score = s.score ?? { host: 0, guest: 0, draws: 0 };
  const finished = s.status === 'finished';

  const [pending, setPending] = useState<number | null>(null);
  const [announce, setAnnounce] = useState('');
  const [quit, setQuit] = useState(false);
  const [busy, setBusy] = useState(false);
  const lastSeen = useRef<string>('');

  // Board as the server has it, plus my move while it is on its way.
  const board = g.board.slice();
  if (pending !== null && board[pending] === null && !finished) board[pending] = myMark;
  const turn = pending !== null ? theirMark : g.turn;
  const myTurn = s.status === 'playing' && turn === myMark;

  // Announce the friend's moves and the result; play sounds.
  const key = `${s.round}:${g.last}:${s.status}`;
  useEffect(() => {
    if (lastSeen.current === key) return;
    const first = lastSeen.current === '';
    lastSeen.current = key;
    setPending(null);
    if (first) return;
    if (s.status === 'finished' && g.winner) {
      const won = g.winner === s.role;
      if (g.winner === 'draw') setAnnounce('It’s a draw! Nobody got three in a row.');
      else {
        const line = (g.win_line ?? []).map((i) => i + 1);
        setAnnounce(`${won ? 'You win!' : `${friend} wins.`} Three in a row: boxes ${line.slice(0, -1).join(', ')} and ${line[line.length - 1]}.`);
      }
      fx(g.winner === 'draw' ? 'tap' : won ? 'win' : 'lose');
      return;
    }
    if (g.last != null && g.board[g.last] === theirMark) {
      fx('tap');
      setAnnounce(`${friend} placed ${theirMark} in box ${g.last + 1}. Your turn.`);
    } else if (g.last == null && s.status === 'playing') {
      setAnnounce(`Round ${s.round}. You are ${myMark}. ${myMark === 'X' ? 'Your turn.' : `${friend} goes first.`}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const tap = async (i: number) => {
    if (!myTurn || pending !== null) return;
    setPending(i);
    fx('tap');
    fx('buzz-tap');
    try {
      const r = await rooms.move<MoveReply>(s.code!, player, { index: i });
      if (!r.ok) {
        setPending(null);
        fx('buzz-error');
      }
    } catch {
      setPending(null);
    }
    await refresh();
  };

  const next = async () => {
    setBusy(true);
    try {
      await rooms.nextRound(s.code!, player);
    } catch {
      /* the banner shows */
    }
    await refresh();
    setBusy(false);
  };

  let banner: Banner | null = null;
  if (!finished) banner = myTurn ? { kind: 'turn', mark: myMark, text: 'Your turn! Tap an empty box.' } : { kind: 'waiting', text: `Waiting for ${friend}` };

  let result: ResultInfo | null = null;
  if (finished && g.winner) {
    if (g.winner === 'draw') result = { title: 'It’s a draw!', sub: 'Nobody got three in a row.', mood: 'happy' };
    else if (g.winner === s.role) result = { title: 'You win!', sub: 'Three in a row. Nice one!', mood: 'win', line: g.win_line ?? [], by: 'you' };
    else result = { title: `${friend} wins`, sub: 'So close! Try to block next time.', mood: 'sad', line: g.win_line ?? [], by: 'them' };
  }

  return (
    <>
      <GameView
        top={<ConnBanner conn={conn} />}
        label={`ONLINE · ROOM ${s.code}`}
        round={s.round ?? 1}
        you={{ name: me, mark: myMark, score: isHost ? score.host : score.guest }}
        them={{ name: friend, mark: theirMark, score: isHost ? score.guest : score.host }}
        draws={score.draws}
        active={finished ? null : myTurn ? 'you' : 'them'}
        board={board}
        canTap={myTurn && pending === null && !quit}
        onTap={(i) => void tap(i)}
        banner={banner}
        result={result}
        announce={announce}
        onQuit={() => setQuit(true)}
        actions={
          finished ? (
            <>
              <button type="button" className="btn btn-primary" onClick={() => void next()} disabled={busy}>NEXT ROUND</button>
              <button type="button" className="btn btn-white" onClick={onLeave}>Leave game</button>
            </>
          ) : null
        }
      />
      {quit && (
        <Dialog
          title="Leave this game?"
          text={`${friend} will see that you left.`}
          confirm="Leave"
          cancel="Keep playing"
          danger
          onConfirm={onLeave}
          onCancel={() => setQuit(false)}
        />
      )}
    </>
  );
}
