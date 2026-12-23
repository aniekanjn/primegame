/**
 * Live games (spec 6.7, 6.8): what Guess-Live, X-Live and Walls-Live share.
 *  - the 2-minute turn clock: the server sets the deadline; the phone counts
 *    down, corrected for the gap between its clock and the server's, and when
 *    the time is up it asks the server (claim_timeout) to end the round;
 *  - the time's-up sheet, also used when the friend leaves ("you win");
 *  - the leave sheet (leaving mid-round gives the friend the game);
 *  - reactions over Supabase Realtime broadcast (not stored), 1.5 s cooldown.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { RealtimeClient, type RealtimeChannel } from '@supabase/realtime-js';
import { rpc, rooms, SUPABASE_KEY, SUPABASE_URL, type RoomState } from './api';
import { markFriendLeft, markLeftEarly } from '../session';

export const TURN_SECONDS = 120;
export const REACT_COOLDOWN_MS = 1500;
/** Online round win (spec Part 5): Guessing and XO 25, Walls 35. */
export const ONLINE_WIN_POINTS: Record<string, number> = { guessing: 25, xo: 25, walls: 35 };

export const EMOJIS: { ch: string; name: string }[] = [
  { ch: '😂', name: 'Send Laugh' },
  { ch: '😄', name: 'Send Happy' },
  { ch: '😮', name: 'Send Wow' },
  { ch: '😢', name: 'Send Sad' },
  { ch: '😡', name: 'Send Angry' },
  { ch: '👏', name: 'Send Clap' },
  { ch: '🔥', name: 'Send Fire' },
  { ch: 'GG', name: 'Send Good game' },
];

/** The extra fields hub_room_state returns for live games. */
export interface LiveRoom {
  host_avatar?: number | null;
  guest_avatar?: number | null;
  turn?: 'host' | 'guest' | null;
  deadline?: string | null;
  their_deadline?: string | null;
  timeout?: { who: 'host' | 'guest'; round: number } | null;
  left_by?: { who: 'host' | 'guest'; name: string; round: number; mid: boolean } | null;
  /** Between rounds: when the next round starts by itself. */
  next_at?: string | null;
}

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// ---------------------------------------------------------------- reactions

let client: RealtimeClient | null = null;
function realtime(): RealtimeClient | null {
  if (!SUPABASE_URL || !SUPABASE_KEY || typeof WebSocket === 'undefined') return null;
  if (!client) {
    try {
      client = new RealtimeClient(SUPABASE_URL.replace(/^http/, 'ws') + '/realtime/v1', { params: { apikey: SUPABASE_KEY } });
    } catch {
      client = null;
    }
  }
  return client;
}

interface Bubble {
  ch: string;
  key: number;
}

function useReactions(code: string, me: string) {
  const [mine, setMine] = useState<Bubble | null>(null);
  const [theirs, setTheirs] = useState<Bubble | null>(null);
  const [cool, setCool] = useState(false);
  const chan = useRef<RealtimeChannel | null>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    const rt = realtime();
    if (!rt || !code) return;
    const c = rt.channel('prime-room:' + code, { config: { broadcast: { self: false } } });
    c.on('broadcast', { event: 'react' }, ({ payload }) => {
      const p = payload as { from?: string; ch?: string };
      if (!p || p.from === me || !EMOJIS.some((e) => e.ch === p.ch)) return;
      const key = Date.now();
      setTheirs({ ch: p.ch!, key });
      later(() => setTheirs((b) => (b?.key === key ? null : b)), 2600);
    });
    c.subscribe();
    chan.current = c;
    const ts = timers.current;
    return () => {
      ts.forEach((t) => window.clearTimeout(t));
      void rt.removeChannel(c);
      chan.current = null;
    };
  }, [code, me]);

  const send = useCallback(
    (ch: string) => {
      if (cool) return;
      const key = Date.now();
      setMine({ ch, key });
      setCool(true);
      later(() => setCool(false), REACT_COOLDOWN_MS);
      later(() => setMine((b) => (b?.key === key ? null : b)), 2600);
      void chan.current?.send({ type: 'broadcast', event: 'react', payload: { from: me, ch, at: key } }).catch?.(() => undefined);
    },
    [cool, me],
  );

  return { mine, theirs, cool, send };
}

// ---------------------------------------------------------------- the clock

function useClock(state: (RoomState & LiveRoom) | null, active: boolean) {
  const skew = useRef(0);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (state?.server_now) skew.current = new Date(state.server_now).getTime() - Date.now();
  }, [state?.server_now]);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [active]);
  const left = (iso?: string | null) => {
    if (!iso) return TURN_SECONDS;
    const ms = new Date(iso).getTime() - (now + skew.current);
    return Math.max(0, Math.min(TURN_SECONDS, Math.ceil(ms / 1000)));
  };
  const msTo = (iso?: string | null) => (iso ? new Date(iso).getTime() - (now + skew.current) : Infinity);
  return { left, msTo, over: (iso?: string | null) => !!iso && new Date(iso).getTime() - (now + skew.current) < -1000 };
}

// ---------------------------------------------------------------- everything together

export interface LiveOpts {
  game: 'guessing' | 'xo' | 'walls';
  code: string;
  player: string;
  state: (RoomState & LiveRoom) | null;
  refresh: () => Promise<void> | void;
  /** XO and Walls: it's your move (Guessing works it out). */
  mineToMove: boolean;
  /** The round is under way. */
  midRound: boolean;
  /** A move has been made in this round (leaving now gives the friend the round). */
  moved: boolean;
  /** Where "Back to Play online" and leaving go. */
  lobby: string;
  navigate: (to: string, o?: { replace?: boolean; state?: unknown }) => void;
}

export function useLive(o: LiveOpts) {
  const { state, code, player } = o;
  const role = state?.role;
  const friendName = (role === 'host' ? state?.guest_name : state?.host_name) ?? '';
  const friendAvatar = (role === 'host' ? state?.guest_avatar : state?.host_avatar) ?? 0;
  const playing = state?.status === 'playing';
  const nextAt = state?.status === 'finished' && !state?.left_by ? state?.next_at ?? null : null;
  const clock = useClock(state, playing || !!nextAt);
  // Guessing: your own clock, or your friend's once you're done.
  const theirsShown = o.game === 'guessing' && !state?.deadline && !!state?.their_deadline;
  const deadline = (theirsShown ? state?.their_deadline : state?.deadline) ?? null;
  // Between rounds the clock line keeps its last value.
  const frozen = useRef({ secs: TURN_SECONDS, mine: true });
  const mineNow = o.game === 'guessing' ? !theirsShown : o.mineToMove;
  const mineToMove = playing ? mineNow : frozen.current.mine;
  if (playing) frozen.current = { secs: clock.left(deadline), mine: mineNow };
  const secs = playing ? clock.left(deadline) : frozen.current.secs;
  const [leaving, setLeaving] = useState(false);
  const asked = useRef(0);
  const reactions = useReactions(code, player);

  // Time's up: ask the server (it checks the clock itself). Either phone may ask.
  const theirDeadline = o.game === 'guessing' ? state?.their_deadline : null;
  const due = playing && (clock.over(deadline) || clock.over(theirDeadline));
  useEffect(() => {
    if (!due || Date.now() - asked.current < 2000) return;
    asked.current = Date.now();
    void rpc<string>('claim_timeout', { p_code: code, p_player: player })
      .then(() => o.refresh())
      .catch(() => undefined);
  }, [due, code, player, o]);

  const t = state?.timeout ?? null;
  const left = state?.left_by ?? null;
  const friendLeft = !!left && left.who !== role;
  useEffect(() => {
    // after the round that the friend's leaving finished is counted
    if (friendLeft) {
      const t = window.setTimeout(() => markFriendLeft(o.game, code, !!left?.mid), 400);
      return () => window.clearTimeout(t);
    }
  }, [friendLeft, o.game, code, left?.mid]);

  // Between rounds: the next round starts by itself when the server's break is
  // over, on both phones at once. Either phone may start it (once wins).
  const nextMs = clock.msTo(nextAt);
  const nextIn = nextAt ? Math.max(0, Math.min(5, Math.ceil(nextMs / 1000))) : 0;
  const nextDue = !!nextAt && nextMs <= 0;
  const nudged = useRef(0);
  useEffect(() => {
    if (!nextDue || Date.now() - nudged.current < 1000) return;
    nudged.current = Date.now();
    void rooms.nextRound(code, player).then(() => o.refresh()).catch(() => undefined);
  }, [nextDue, nextMs, code, player, o]);
  const timedOut = !!role && (!!t || (friendLeft && !!left?.mid)) && state?.status === 'finished';
  const won = friendLeft || (!!t && t.who !== role);
  const pts = ONLINE_WIN_POINTS[o.game];
  const f = friendName ? '@' + friendName : 'Your friend';

  let toTitle = won ? `Time’s up for ${f}` : 'You ran out of time';
  let toText = won ? `${f} didn’t move within 2 minutes, so you win this round.` : `You didn’t move within 2 minutes, so ${f} wins this round.`;
  if (friendLeft) {
    toTitle = `${f} left the game`;
    toText = `${f} left the game, so you win.`;
  }

  // Leaving costs the round only once a move was made in it; the server decides.
  const forfeits = o.midRound && o.moved && !friendLeft;
  const leaveNow = async () => {
    setLeaving(false);
    const guess = forfeits ? 'forfeit' : 'left';
    const said = await Promise.race([
      rooms.leave(code, player).catch(() => null),
      new Promise<null>((r) => window.setTimeout(() => r(null), 2500)),
    ]);
    if ((said ?? guess) === 'forfeit' && friendName) markLeftEarly(o.game, code, { username: friendName, avatar: friendAvatar });
    o.navigate('/home', { replace: true });
  };
  const closeGame = (e?: { preventDefault?: () => void }) => {
    e?.preventDefault?.();
    void leaveNow();
  };

  return {
    role,
    friendName,
    friendAvatar,
    friendLeft,
    /** the friend left between rounds: no rematch */
    friendGone: friendLeft && !left?.mid,
    secs,
    /** Between rounds: seconds until the next round starts by itself (0 when it isn't coming). */
    nextIn,
    nextLabel: nextAt ? `Next round in ${nextIn}` : 'Next round',
    closeGame,
    vals: {
      roundText: `Round ${state?.round ?? 1}`,
      clock: mmss(secs),
      clockWho: mineToMove ? 'Your turn' : `${f}’s turn`,
      clockLabel: `${mineToMove ? 'Your' : `${f}’s`} time left: ${secs} seconds`,
      clockFg: playing && secs <= 10 ? '#B42318' : '#1B1830',
      clockCls: playing && secs <= 10 ? 'urgent' : '',
      // reactions
      mine: reactions.mine?.ch ?? '',
      mineOn: !!reactions.mine,
      mineWho: 'You',
      mineCls: 'floatup',
      mineKey: reactions.mine?.key,
      theirs: reactions.theirs?.ch ?? '',
      theirsOn: !!reactions.theirs,
      theirsKey: reactions.theirs?.key,
      theirsWho: f,
      theirsCls: 'floatup',
      trayHint: reactions.cool ? 'Sent ✓' : `${f} sees it right away`,
      trayLabel: `Send a reaction to ${f}`,
      emojis: EMOJIS.map((e) => ({
        ...e,
        fs: e.ch === 'GG' ? 'calc(15px * var(--ts, 1))' : 'calc(23px * var(--ts, 1))',
        bg: reactions.cool && reactions.mine?.ch === e.ch ? '#EEEAFE' : 'transparent',
        off: reactions.cool,
        op: reactions.cool && reactions.mine?.ch !== e.ch ? 0.5 : 1,
        send: () => reactions.send(e.ch),
      })),
      // time's up (or the friend left)
      timedOut,
      toTitle,
      toText,
      toRing: won ? '#2BB463' : '#E5484D',
      toPill: won ? `You win · +${pts} pts` : `+1 for ${f}`,
      toPillBg: won ? '#E3F7EA' : '#FDE8E8',
      toPillFg: won ? '#157A43' : '#B42318',
      toNextShow: !friendLeft,
      // the next round starts by itself; tapping does nothing early
      toNextLabel: nextAt ? `Next round in ${nextIn}` : 'Next round',
      nextRound: () => undefined,
      lobbyHref: '#',
      toLobbyLabel: friendLeft ? 'Back to Home' : 'Close game',
      // Close game: leave (it costs nothing between rounds); Home shows the game card.
      toLobby: closeGame,
      // leave sheet
      leaving,
      askLeave: () => (forfeits ? setLeaving(true) : void leaveNow()),
      stay: () => setLeaving(false),
      leaveTitle: 'Leave the game?',
      leaveText: `If you leave now, ${f} wins this round and the game. Your score so far stays.`,
      leaveLabel: 'Leave and lose',
      leaveHref: '#',
      leaveNow: closeGame,
    },
    /** Hide the normal result sheet while the time's-up sheet shows. */
    sheetBlocked: timedOut || (!!t && state?.status === 'finished'),
    /** The back button: asks first only when leaving would cost the round. */
    openLeave: () => (forfeits ? setLeaving(true) : void leaveNow()),
  };
}

// ---------------------------------------------------------------- between rounds, off the board

/**
 * Guessing's win and lose screens, online: the same countdown to the next
 * round as on the board, and Close game. Starts the next round when the
 * server's break is over, then goes back to the room.
 */
export function useBreak(code: string | null, player: string, game: 'guessing' | 'xo' | 'walls', onNext: () => void) {
  const [state, setState] = useState<(RoomState & LiveRoom) | null>(null);
  useEffect(() => {
    if (!code) return;
    let alive = true;
    const poll = () =>
      void rooms
        .state(code, player)
        .then((s) => alive && setState(s as RoomState & LiveRoom))
        .catch(() => undefined);
    poll();
    const id = window.setInterval(poll, 1000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, [code, player]);
  const left = state?.left_by ?? null;
  const friendLeft = !!left && left.who !== state?.role;
  const nextAt = state?.status === 'finished' && !left ? state?.next_at ?? null : null;
  const clock = useClock(state, !!nextAt);
  const nextMs = clock.msTo(nextAt);
  const nextIn = nextAt ? Math.max(0, Math.min(5, Math.ceil(nextMs / 1000))) : 0;
  const due = !!nextAt && nextMs <= 0;
  const went = useRef(false);
  const tried = useRef(0);
  const next = useRef(onNext);
  next.current = onNext;
  useEffect(() => {
    if (!code || went.current) return;
    // the round already started (the other phone started it)
    if (state?.status === 'playing' || state?.status === 'ready') {
      went.current = true;
      next.current();
      return;
    }
    if (!due || Date.now() - tried.current < 1000) return;
    tried.current = Date.now();
    void rooms.nextRound(code, player).then((ok) => {
      if (ok && !went.current) {
        went.current = true;
        next.current();
      }
    }).catch(() => undefined);
  }, [due, nextMs, state?.status, code, player]);
  useEffect(() => {
    if (friendLeft && code) markFriendLeft(game, code, !!left?.mid);
  }, [friendLeft, code, game, left?.mid]);
  const f = state ? '@' + ((state.role === 'host' ? state.guest_name : state.host_name) ?? 'friend') : '';
  return {
    friendLeft,
    nextLabel: friendLeft ? `${f} left the game` : nextAt ? `Next round in ${nextIn}` : 'Next round',
    changeLabel: friendLeft ? 'Back to Home' : 'Close game',
  };
}
