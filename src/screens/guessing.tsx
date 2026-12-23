// Guessing: G1 Pick a level, G2 How to play, G3 Playing, G4 Leave round,
// G5 You won, G6 So close, G8 Settings, plus the online duel (same G3 screen).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router';
import { GuessStartView } from '../views/GuessStart';
import { GuessHowToView } from '../views/GuessHowTo';
import { PrimeView } from '../views/Prime';
import { GuessQuitView } from '../views/GuessQuit';
import { GuessWinView } from '../views/GuessWin';
import { GuessLoseView } from '../views/GuessLose';
import { GuessSettingsView } from '../views/GuessSettings';
import { LEVELS, LEVEL_IDS, compare, type GuessResult, type Level, type LevelId } from '../games/guessing/logic';
import { at, getData, markPlayed, useData, useGameSettings } from '../app/store/store';
import { useFx } from '../app/feedback';
import { finishRound } from '../app/finish';
import { useBackGuard } from '../ui/LeaveSheet';
import { markUnfinished } from '../app/session';
import { rooms, type RoomState } from '../app/online/api';
import { useRoom } from '../app/online/useRoom';
import { useBreak, useLive, type LiveRoom } from '../app/online/live';
import { GuessLiveView } from '../views/GuessLive';
import { useGameSettingsScreen } from './shared';

export const GUESS = '/play/guessing';
export const levelName = (id: LevelId) => (id === 'medium' ? 'Normal' : LEVELS[id].name);
const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const arrowOf = (r: GuessResult) => (r === 'low' ? '↑' : r === 'high' ? '↓' : '✓');

export interface GuessOutcome {
  won: boolean;
  secret: number;
  guesses: { n: number; r: GuessResult }[];
  level: LevelId;
  /** Points the round earned (after the hourly cap). */
  points?: number;
  /** Online duel only. */
  online?: { code: string; friend: string; result: 'win' | 'lose' | 'draw' };
}

/** G1 · Pick a level (G2 How to play opens over it). */
export function GuessStart() {
  const navigate = useNavigate();
  const [how, setHow] = useState(false);
  useEffect(() => markPlayed('guessing'), []);
  const on: Record<string, () => void> = { 'Guess-HowTo': () => setHow(true), Close: () => setHow(false) };
  for (const id of LEVEL_IDS) on['Play-' + id] = () => navigate(`${GUESS}/play?level=${id}`);
  return (
    <GuessStartView
      v={{ on, overlay: how ? <GuessHowToView v={{ on }} /> : null }}
    />
  );
}

// ---------------------------------------------------------------- the playing screen (shared by solo and online)

interface Board {
  level: Level;
  guess: string;
  guesses: { n: number; r: GuessResult }[];
  status: 'play' | 'won' | 'lost' | 'wait';
  /** The number, once the round is over. */
  secret: number | null;
  err: string;
  errN: number;
  hints: boolean;
  name: string;
  /** Overrides the hint pill while playing (online). */
  note?: string;
  foot: string;
}

function primeVals(b: Board, typed: (g: string) => void, submit: () => void, onQuit: () => void, onErr: (m: string) => void) {
  const max = b.level.tries;
  const used = b.guesses.length;
  const last = b.guesses[b.guesses.length - 1];
  const tap = (d: string) => () => {
    if (b.status !== 'play') return;
    const g = (b.guess + d).replace(/^0+/, '');
    if (+g <= b.level.max) typed(g);
    else onErr(`Only numbers from 1 to ${b.level.max}`);
  };
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((t) => ({
    t,
    label: t === 'C' ? 'Clear' : t === '⌫' ? 'Delete' : t,
    press: t === 'C' ? () => typed('') : t === '⌫' ? () => typed(b.guess.slice(0, -1)) : tap(t),
  }));
  let hint = `Pick a number from 1 to ${b.level.max}`;
  let bg = '#FFFFFF';
  let fg = '#6B6785';
  let look = 'translate(0px, 2px)';
  if (b.status === 'won') {
    hint = `Got it in ${used}! Nice one, ${b.name}`;
    bg = '#E3F7EA';
    fg = '#157A43';
  } else if (b.status === 'lost') {
    hint = b.secret != null ? `Out of tries. It was ${b.secret}` : 'Out of tries';
    bg = '#FDE8E8';
    fg = '#B42318';
    look = 'translate(0px, 5px)';
  } else if (b.note) {
    hint = b.note;
  } else if (last) {
    const up = last.r === 'low';
    hint = up ? 'Go higher ↑' : 'Go lower ↓';
    bg = '#B7ACFA';
    fg = '#1B1830';
    if (b.hints) look = up ? 'translate(1px, -6px)' : 'translate(1px, 6px)';
  }
  const playing = b.status === 'play' || b.status === 'wait';
  return {
    keys,
    submit,
    history: b.guesses.map((h) => {
      const ok = h.r === 'correct';
      return { n: h.n, arrow: arrowOf(h.r), bg: ok ? '#E3F7EA' : '#FFFFFF', fg: ok ? '#157A43' : '#1B1830', line: ok ? '#9FDDB6' : '#EAEAEE' };
    }),
    hint,
    hintBg: bg,
    hintFg: fg,
    look,
    hintCls: b.err ? (b.errN % 2 ? 'shakeA' : 'shakeB') : 'pop',
    mNormal: +(playing && !last),
    mSmall: +(playing && !!last),
    mWon: +(b.status === 'won'),
    mLost: +(b.status === 'lost'),
    won: +(b.status === 'won'),
    display: b.guess || '—',
    triesLabel: `Try ${Math.min(used + (b.status === 'play' ? 1 : 0), max)} of ${max}`,
    cta: b.status === 'lost' || b.status === 'won' ? 'Play again' : 'Guess',
    foot: b.foot,
    ...(b.err ? { hint: b.err, hintBg: '#FDE8E8', hintFg: '#B42318' } : {}),
    on: { 'Guess-Quit': onQuit },
  };
}

function QuitSheet({ count, onKeep, onLeave }: { count: number; onKeep: () => void; onLeave: () => void }) {
  return (
    <GuessQuitView
      v={{
        quitText: `You’ve made ${plural(count, 'guess', 'guesses')}. If you leave now, this round won’t count toward your scores.`,
        on: { Keep: onKeep, Leave: onLeave },
      }}
    />
  );
}

/** G3 · Playing (solo). */
export function GuessPlay() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const fx = useFx();
  const d = useData();
  const { settings } = useGameSettings('guessing', { level: 'easy' as LevelId, hints: true });
  const id = (LEVEL_IDS as string[]).includes(params.get('level') ?? '') ? (params.get('level') as LevelId) : settings.level;
  const level = LEVELS[id] ?? LEVELS.easy;
  const fresh = () => ({ secret: 1 + Math.floor(Math.random() * level.max), guess: '', guesses: [] as Board['guesses'], status: 'play' as Board['status'], err: '', errN: 0 });
  const [s, setS] = useState(fresh);
  const [quit, setQuit] = useState(false);
  const nav = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(nav.current), []);
  useEffect(() => markPlayed('guessing'), []);

  const oops = (msg: string) => {
    setS((x) => ({ ...x, err: msg, errN: x.errN + 1 }));
    fx('error');
    fx('buzz-error');
  };
  const submit = () => {
    if (s.status !== 'play') return setS(fresh());
    const g = +s.guess;
    if (!g) return oops('Type a number first');
    if (s.guesses.some((x) => x.n === g)) return oops(`You already tried ${g}`);
    const r = compare(g, s.secret);
    const guesses = [...s.guesses, { n: g, r }];
    const status = r === 'correct' ? 'won' : guesses.length >= level.tries ? 'lost' : 'play';
    setS({ ...s, guesses, status, err: '', guess: status === 'play' ? '' : String(g) });
    if (status === 'play') {
      fx('wrong');
      fx('buzz-tap');
      return;
    }
    const won = status === 'won';
    const points = finishRound({
      game: 'guessing',
      mode: 'solo',
      result: won ? 'win' : 'lose',
      level: level.id,
      best: guesses.length,
      tries: guesses.length,
      triesLeft: won ? level.tries - guesses.length : 0,
      detail: won ? `found in ${plural(guesses.length, 'try', 'tries')}` : 'out of tries',
    });
    fx(won ? 'win' : 'lose');
    fx(won ? 'buzz-tap' : 'buzz-error');
    const outcome: GuessOutcome = { won, secret: s.secret, guesses, level: level.id, points };
    window.clearTimeout(nav.current);
    nav.current = window.setTimeout(() => navigate(`${GUESS}/${won ? 'won' : 'lost'}`, { state: outcome }), 1400);
  };
  // Leaving with guesses on the board asks first (back arrow or the phone's back button).
  const midRound = s.guesses.length > 0 && s.status === 'play';
  useBackGuard(midRound, () => setQuit(true));
  const board: Board = {
    level,
    ...s,
    secret: s.status === 'lost' ? s.secret : null,
    hints: settings.hints,
    name: d.profile.name ?? '',
    foot: settings.hints ? 'Pip’s eyes point the way after every guess.' : 'Higher or lower? The hint tells you after every guess.',
  };
  const v = primeVals(
    board,
    (g) => {
      setS((x) => ({ ...x, guess: g, err: '' }));
      fx('tap');
      fx('buzz-tap');
    },
    submit,
    () => (midRound ? setQuit(true) : navigate('/home', { replace: true })),
    oops,
  );
  return (
    <PrimeView
      v={{
        ...v,
        overlay: quit ? (
          <QuitSheet
            count={s.guesses.length}
            onKeep={() => setQuit(false)}
            onLeave={() => {
              markUnfinished();
              navigate('/home', { replace: true });
            }}
          />
        ) : null,
      }}
    />
  );
}

// ---------------------------------------------------------------- G5 / G6

function useOutcome(): GuessOutcome | null {
  const location = useLocation();
  return (location.state as GuessOutcome | null) ?? null;
}

function againHandlers(o: GuessOutcome, navigate: ReturnType<typeof useNavigate>) {
  if (o.online) {
    const { code } = o.online;
    const player = getData().profile.deviceId;
    return {
      // the next round starts by itself after the countdown (useOnlineBreak)
      Prime: () => undefined,
      // Close game: between rounds leaving costs nothing; Home shows the game card
      Home: () => {
        void rooms.leave(code, player).catch(() => undefined);
        navigate('/home', { replace: true });
      },
    };
  }
  return { Prime: () => navigate(`${GUESS}/play?level=${o.level}`, { replace: true }), Home: () => navigate('/home') };
}

/** Online: the countdown to the next round, then back to the room. */
function useOnlineBreak(o: GuessOutcome | null, navigate: ReturnType<typeof useNavigate>) {
  const code = o?.online?.code ?? null;
  const b = useBreak(code, getData().profile.deviceId, 'guessing', () => navigate(`${GUESS}/online/${code}`, { replace: true }));
  return code ? { nextLabel: b.nextLabel, changeLabel: b.changeLabel } : {};
}

/** G5 · You won */
export function GuessWin() {
  const navigate = useNavigate();
  const o = useOutcome();
  const d = useData();
  const labels = useOnlineBreak(o, navigate);
  if (!o) return <Navigate to={GUESS} replace />;
  const sc = d.games.guessing?.scores;
  const tries = o.guesses.length;
  const draw = o.online?.result === 'draw';
  return (
    <GuessWinView
      v={{
        sub: o.online ? (draw ? `A tie with ${o.online.friend}. Same tries!` : `You beat ${o.online.friend}.`) : `Nice one, ${d.profile.name ?? ''}.`,
        secret: o.secret,
        foundLabel: 'Found in',
        tries: plural(tries, 'try', 'tries'),
        best: sc?.best ? plural(sc.best, 'try', 'tries') : '–',
        wins: d.points.total.toLocaleString('en-US'),
        plus: o.points ? `+${o.points}` : '',
        streak: sc?.streak ?? 0,
        streakNote: 'in a row',
        on: againHandlers(o, navigate),
        ...labels,
      }}
    />
  );
}

/** G6 · So close */
export function GuessLose() {
  const navigate = useNavigate();
  const o = useOutcome();
  const d = useData();
  const labels = useOnlineBreak(o, navigate);
  if (!o) return <Navigate to={GUESS} replace />;
  const level = LEVELS[o.level];
  const n = o.guesses.length;
  let best = o.guesses[0];
  for (const g of o.guesses) if (Math.abs(g.n - o.secret) < Math.abs(best.n - o.secret)) best = g;
  const away = best ? Math.abs(best.n - o.secret) : 0;
  const outOfTries = n >= level.tries;
  return (
    <GuessLoseView
      v={{
        sub: o.online
          ? o.online.result === 'draw'
            ? `A tie with ${o.online.friend}. Nobody found it.`
            : `${o.online.friend} got it first. Next one’s yours.`
          : `Good try, ${d.profile.name ?? ''}. Next one’s yours.`,
        secret: o.secret,
        usedLabel: outOfTries ? 'You used all' : 'You used',
        tries: plural(n, 'try', 'tries'),
        guessesLabel: `Your ${plural(n, 'guess', 'guesses')}`,
        guesses: o.guesses.map((g) => ({ n: g.n, arrow: arrowOf(g.r), closest: g === best })),
        closest: best?.n ?? '–',
        away: best ? `, just ${away} away.` : '.',
        on: againHandlers(o, navigate),
        ...labels,
      }}
    />
  );
}

/** G8 · Guessing settings */
export function GuessSettings() {
  const { settings, set } = useGameSettings('guessing', { level: 'easy' as LevelId, hints: true });
  const base = useGameSettingsScreen('guessing', GUESS);
  const li = Math.max(0, LEVEL_IDS.indexOf(settings.level));
  const notes = LEVEL_IDS.map((id) => `${LEVELS[id].min} – ${LEVELS[id].max} · ${LEVELS[id].tries} tries`);
  return (
    <GuessSettingsView
      v={{
        ...base.vals,
        levels: base.seg(['Easy', 'Normal', 'Hard'], li, (i) => set({ level: LEVEL_IDS[i] })),
        levelNote: notes[li],
        toggles: [
          base.toggle('sound', 'Sound', 'Taps, wins and hints'),
          base.toggle('vibration', 'Vibration', 'A buzz on every guess'),
          base.toggle('animations', 'Animations', 'Pip, confetti and pops'),
          base.flag('Pip’s eye hints', 'Eyes point higher or lower', settings.hints, () => set({ hints: !settings.hints })),
        ],
        on: { 'Guess-Start': base.back },
      }}
    />
  );
}

// ---------------------------------------------------------------- online duel

interface PlayerSummary {
  tries: number;
  found: boolean;
  done: boolean;
}
interface GuessView {
  level: LevelId;
  me: PlayerSummary & { guesses: { value: number; result: GuessResult }[] };
  opponent: PlayerSummary | null;
  secret: number | null;
  winner: 'host' | 'guest' | 'draw' | null;
}
type GuessReply = { ok: true; result: GuessResult } | { ok: false; error: string };

/** Both phones chase the same secret number. Fewest tries wins. */
export function GuessOnlinePlay() {
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const fx = useFx();
  const d = useData();
  const player = d.profile.deviceId;
  const { settings } = useGameSettings('guessing', { level: 'easy' as LevelId, hints: true });
  const { state: raw, refresh } = useRoom<GuessView>(code, player);
  const state = raw as (RoomState<GuessView> & LiveRoom) | null;
  const [guess, setGuess] = useState('');
  const [err, setErr] = useState({ text: '', n: 0 });
  const [closed, setClosed] = useState(false);
  const busy = useRef(false);
  const counted = useRef('');
  const g = state?.game;
  const status = state?.status;
  const role = state?.role;
  const friendRef = useRef('friend');
  const named = role === 'host' ? state?.guest_name : state?.host_name;
  if (named) friendRef.current = named;
  const friend = at(friendRef.current);
  const live = useLive({ game: 'guessing', code, player, state, refresh, mineToMove: true, midRound: status === 'playing', moved: (g?.me.guesses.length ?? 0) + (g?.opponent?.tries ?? 0) > 0, lobby: GUESS + '/online', navigate });
  useBackGuard(status === 'playing' && !live.friendLeft, live.openLeave);
  const level = LEVELS[g?.level ?? 'easy'] ?? LEVELS.easy;
  const guesses = useMemo(() => (g?.me.guesses ?? []).map((x) => ({ n: x.value, r: x.result })), [g?.me.guesses]);

  useEffect(() => markPlayed('guessing'), []);
  // The host starts each round once both phones are in.
  useEffect(() => {
    if (status === 'ready' && role === 'host') void rooms.start(code, player).then(refresh).catch(() => undefined);
  }, [status, role, code, player, refresh]);
  // The friend left between rounds, or the room closed.
  useEffect(() => {
    if (state && (!state.exists || status === 'cancelled' || state.member === false)) setClosed(true);
  }, [state, status]);
  const gone = closed || live.friendGone;
  // Round over: count it once and show the result.
  const latest = useRef({ g, role, guesses, level: level.id, friend: friendRef.current, blocked: live.sheetBlocked, avatar: live.friendAvatar });
  latest.current = { g, role, guesses, level: level.id, friend: friendRef.current, blocked: live.sheetBlocked, avatar: live.friendAvatar };
  const overKey = status === 'finished' && g?.winner && g.secret != null ? `${code}:${state?.round}` : '';
  useEffect(() => {
    if (!overKey) return;
    const { g: game, role: r, guesses: list, level: lv, friend: fr, blocked, avatar } = latest.current;
    if (!game?.winner || game.secret == null) return;
    const result = game.winner === 'draw' ? 'draw' : game.winner === r ? 'win' : 'lose';
    let points: number | undefined;
    if (counted.current !== overKey) {
      counted.current = overKey;
      let seen = false;
      try {
        seen = sessionStorage.getItem('pg:' + overKey) === '1';
        sessionStorage.setItem('pg:' + overKey, '1');
      } catch {
        /* count it */
      }
      if (!seen) {
        const max = LEVELS[lv as LevelId]?.tries ?? game.me.tries;
        points = finishRound({
          game: 'guessing',
          mode: 'friend',
          result,
          level: lv,
          best: game.me.tries,
          tries: game.me.tries,
          triesLeft: result === 'win' ? Math.max(0, max - game.me.tries) : 0,
          detail: game.me.found ? plural(game.me.tries, 'try', 'tries') : 'out of tries',
          opponentName: fr,
          opponentAvatar: avatar,
          room: code,
        });
      }
      fx(result === 'win' ? 'win' : result === 'lose' ? 'lose' : 'tap');
    }
    // a timeout or the friend leaving: the time's-up sheet shows here instead
    if (blocked) return;
    const outcome: GuessOutcome = { won: game.me.found, secret: game.secret, guesses: list, level: lv, points, online: { code, friend: at(fr), result } };
    const won = result === 'win' || (result === 'draw' && game.me.found);
    const t = window.setTimeout(() => navigate(`${GUESS}/${won ? 'won' : 'lost'}`, { state: outcome, replace: true }), 1400);
    return () => window.clearTimeout(t);
  }, [overKey, code, navigate, fx]);

  const oops = (text: string) => {
    setErr((e) => ({ text, n: e.n + 1 }));
    fx('error');
    fx('buzz-error');
  };
  const submit = async () => {
    if (busy.current || status !== 'playing' || g?.me.done) return;
    const value = +guess;
    if (!value) return oops('Type a number first');
    if (guesses.some((x) => x.n === value)) return oops(`You already tried ${value}`);
    busy.current = true;
    try {
      const r = await rooms.move<GuessReply>(code, player, { value });
      if (r.ok) {
        setGuess('');
        setErr({ text: '', n: 0 });
        fx(r.result === 'correct' ? 'win' : 'wrong');
        fx('buzz-tap');
      } else if (r.error === 'repeat') oops(`You already tried ${value}`);
      else if (r.error === 'out_of_range') oops(`Only numbers from 1 to ${level.max}`);
      else if (r.error === 'empty') oops('Type a number first');
    } catch {
      oops('No connection. Try again');
    } finally {
      busy.current = false;
      void refresh();
    }
  };
  const leave = () => {
    void rooms.leave(code, player).catch(() => undefined);
    navigate('/home', { replace: true });
  };

  const me = g?.me;
  const op = g?.opponent;
  let note: string | undefined;
  const timeUp = status === 'finished' ? state?.timeout : null;
  if (gone || live.friendLeft) note = closed ? 'The room closed' : `${friend} left the game`;
  else if (timeUp) note = timeUp.who === live.role ? 'You ran out of time' : `Time’s up for ${friend}`;
  else if (!state) note = 'Connecting…';
  else if (status === 'ready' || status === 'waiting') note = `Starting with ${friend}…`;
  else if (status === 'playing' && me?.done) note = me.found ? `Found it! Waiting for ${friend}…` : `Out of tries. Waiting for ${friend}…`;
  const opText = op ? (op.found ? 'found it' : op.done ? 'out of tries' : 'still guessing') : 'joining';
  const board: Board = {
    level,
    guess: status === 'finished' ? '' : guess,
    guesses,
    status: status === 'finished' && (live.friendLeft || timeUp) && !me?.found ? 'wait' : status === 'finished' ? (me?.found ? 'won' : 'lost') : status === 'playing' && !me?.done && !gone ? 'play' : 'wait',
    secret: g?.secret ?? null,
    err: err.text,
    errN: err.n,
    hints: settings.hints,
    name: d.profile.username ?? d.profile.name ?? '',
    note,
    foot: `${friend}: ${op ? plural(op.tries, 'try', 'tries') : '–'} · ${opText}`,
  };
  const v = primeVals(
    board,
    (x) => {
      setGuess(x);
      setErr({ text: '', n: 0 });
      fx('tap');
    },
    () => (gone ? leave() : void submit()),
    () => (gone ? leave() : live.vals.askLeave()),
    oops,
  );
  if (gone) v.cta = 'Back to games';
  const opTry = op ? (op.found ? 'found it' : op.done ? 'out of tries' : `try ${Math.min(op.tries + 1, level.tries)} of ${level.tries}`) : 'joining';
  return (
    <GuessLiveView
      v={{
        ...v,
        ...live.vals,
        meName: at(d.profile.username ?? d.profile.name),
        themName: friend,
        adaLabel: opTry,
      }}
    />
  );
}

