// Walls: W1 Who to play, W2 How to play, W3 Playing (computer or one phone),
// W4/W5 result screens, W6 Play online, W7 Settings, plus the online game.
import { LobbyCard } from '../ui/GameCard';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { WallsStartView } from '../views/WallsStart';
import { WallsHowToView } from '../views/WallsHowTo';
import { WallsView } from '../views/Walls';
import { WallsWinView } from '../views/WallsWin';
import { WallsLoseView } from '../views/WallsLose';
import { WallsSettingsView } from '../views/WallsSettings';
import { WallsOnlineView } from '../views/WallsOnline';
import { rooms, type RoomState } from '../app/online/api';
import { useRoom } from '../app/online/useRoom';
import { useLive, type LiveRoom } from '../app/online/live';
import { WallsLiveView } from '../views/WallsLive';
import { common, useHostRoom, useJoin, useShare } from './online';
import {
  BOARD_SIZES,
  WALLS_FOR,
  goalRow,
  isError,
  isSize,
  legalMoves,
  newGame,
  other,
  play,
  stepsLeft,
  wallAt,
  wallProblem,
  type BoardSize,
  type Game,
  type Orient,
  type Pos,
  type Side,
  type Wall,
} from '../games/walls/logic';
import { LEVELS, chooseAction, type Level } from '../games/walls/ai';
import { at, markPlayed, useData, useGameSettings } from '../app/store/store';
import { useFx, type Fx } from '../app/feedback';
import { finishRound } from '../app/finish';
import { LeaveSheet, useBackGuard } from '../ui/LeaveSheet';
import { markUnfinished } from '../app/session';
import { useGameSettingsScreen } from './shared';
import './walls.css';

export const WALLS = '/play/walls';
export const WALLS_DEFAULTS = { level: 'medium' as Level, board: 7 as BoardSize };
const LEVEL_NAMES: Record<Level, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const THINK_MS = 750;
const RESULT_MS = 1100;
const PASS_MS = 900;

type Mode = 'computer' | 'phone';
interface Setup {
  mode: Mode;
  level: Level;
}

/** Settings from storage, cleaned. */
export function useWallsSettings() {
  const { settings, set } = useGameSettings('walls', WALLS_DEFAULTS);
  const level: Level = LEVELS.includes(settings.level) ? settings.level : 'medium';
  const board: BoardSize = isSize(settings.board) ? settings.board : 7;
  return { level, board, set };
}

// ---------------------------------------------------------------- pieces and boards

/** The two pieces: lavender (you / side a) and ink (computer, friend, Player 2). */
export function Piece({ ink, size, look }: { ink?: boolean; size: number; look?: 'up' | 'down' }) {
  const up = (look ?? (ink ? 'down' : 'up')) === 'up';
  const py = up ? 16.5 : 19.5;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
      <circle cx="20" cy="20" r="17" fill={ink ? '#1B1830' : '#B7ACFA'} />
      <g className="blink" style={ink ? { animationDelay: '2.1s' } : undefined}>
        <circle cx="14.5" cy="18" r="5.2" fill="#FFFFFF" stroke={ink ? 'none' : undefined} />
        <circle cx="25.5" cy="18" r="5.2" fill="#FFFFFF" stroke={ink ? 'none' : undefined} />
      </g>
      <circle cx="15" cy={py} r="2.4" fill="#1B1830" stroke="none" />
      <circle cx="26" cy={py} r="2.4" fill="#1B1830" stroke="none" />
      {ink ? <path d="M16 27.5 Q20 30 24 27.5" stroke="#FFFFFF" strokeWidth="2" /> : <path d="M16 27 Q20 30.5 24 27" strokeWidth="2" />}
    </svg>
  );
}

/** Board geometry (WALLS_GAME_SPEC §3): square i starts at PAD + i × (size + GAP). */
export function geometry(n: number, board = 350) {
  const PAD = 10;
  const GAP = 9;
  const cs = (board - 2 * PAD - (n - 1) * GAP) / n;
  const X = (i: number) => PAD + i * (cs + GAP);
  const px = (v: number) => v.toFixed(1) + 'px';
  /** A wall's box. `flip` shows the board upside down (rows only). */
  const wallBox = ([r, c, o]: Wall, flip = false) => {
    const t = GAP + 1;
    const rr = flip ? n - 2 - r : r;
    return o === 'h'
      ? { x: px(X(c)), y: px(X(rr) + cs - 0.5), w: px(2 * cs + GAP), h: px(t) }
      : { x: px(X(c) + cs - 0.5), y: px(X(rr)), w: px(t), h: px(2 * cs + GAP) };
  };
  return { PAD, GAP, cs, X, px, wallBox };
}

/** The final board behind the result sheet (300 px). */
export function FinalBoard({ g, flip, mark }: { g: Game; flip?: boolean; mark?: { side: Side; color: string } }) {
  const n = g.n;
  const { cs, X, px, wallBox } = geometry(n, 300);
  const ps = cs * 0.82;
  const dr = (r: number) => (flip ? n - 1 - r : r);
  // purple goal row is the far row of whoever sits at the bottom
  const goalDisplayRow = 0;
  const cells: ReactNode[] = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const real = flip ? n - 1 - r : r;
      const markHere = mark && g.pos[mark.side][0] === real && g.pos[mark.side][1] === c;
      cells.push(
        <div
          key={`${r}-${c}`}
          style={{
            position: 'absolute',
            left: px(X(c)),
            top: px(X(r)),
            width: px(cs),
            height: px(cs),
            borderRadius: '10px',
            background: r === goalDisplayRow ? '#EEEAFE' : '#FFFFFF',
            border: `2.5px solid ${markHere ? mark.color : 'transparent'}`,
            boxSizing: 'border-box',
          }}
        />,
      );
    }
  const piece = (side: Side) => {
    const [r, c] = g.pos[side];
    return (
      <div key={side} style={{ position: 'absolute', left: px(X(c) + cs / 2 - ps / 2), top: px(X(dr(r)) + cs / 2 - ps / 2), width: px(ps), height: px(ps) }}>
        <Piece ink={flip ? side === 'a' : side === 'b'} size={Math.round(ps)} />
      </div>
    );
  };
  return (
    <div style={{ position: 'relative', flex: 'none', width: '300px', height: '300px', borderRadius: '28px', background: '#F5F5F7' }} aria-label="Final board" role="img">
      {cells}
      {g.walls.map((w, i) => {
        const b = wallBox(w, flip);
        return (
          <div
            key={i}
            style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: '5px', background: '#FFC94D', border: '2px solid #1B1830', boxSizing: 'border-box' }}
          />
        );
      })}
      {piece('a')}
      {piece('b')}
    </div>
  );
}

const bricks = (left: number, total: number) => {
  const w = total <= 6 ? 14 : Math.max(6, (100 - (total - 1) * 3) / total);
  return Array.from({ length: total }, (_, i) => ({
    bg: i < left ? '#FFC94D' : '#EAEAEE',
    bd: i < left ? '#1B1830' : '#EAEAEE',
    w: `${w.toFixed(1)}px`,
  }));
};

// ---------------------------------------------------------------- the playing screen (shared)

export interface PlayInfo {
  g: Game;
  /** The side whose piece is lavender and sits at the bottom on this screen. */
  me: Side;
  /** Side whose turn it is and who may act here (null: nobody here may act). */
  actor: Side | null;
  youName: string;
  themName: string;
  /** Ink piece is waiting/thinking (computer or online friend). */
  waiting: boolean;
  waitingText: string;
  /** One phone: show the other side's goal row and label. */
  phone?: boolean;
  /** Text when the game is over. */
  overText?: { text: string; good: boolean };
  onAct: (side: Side, a: { kind: 'move'; to: Pos } | { kind: 'wall'; wall: Wall }) => void;
  restart?: () => void;
  restartLabel?: string;
  back: () => void;
  overlay?: ReactNode;
  fx: Fx;
}

/** Local UI state of the board (mode, picked wall, shake). */
export function usePlayUi(resetKey: string) {
  const [mode, setMode] = useState<'move' | 'wall'>('move');
  const [sel, setSel] = useState<Wall | null>(null);
  // A wrong tap shakes the piece of the side that tapped; the counter restarts the animation.
  const [shake, setShake] = useState<{ n: number; side: Side | null }>({ n: 0, side: null });
  useEffect(() => {
    setMode('move');
    setSel(null);
  }, [resetKey]);
  const bump = (side: Side) => setShake((s) => ({ n: s.n + 1, side }));
  return { mode, setMode, sel, setSel, shake, bump };
}

export function playVals(p: PlayInfo, ui: ReturnType<typeof usePlayUi>) {
  const { g, me } = p;
  const n = g.n;
  const flip = me === 'b';
  const { cs, X, px, wallBox } = geometry(n);
  const ps = cs * 0.84;
  const actor = p.actor;
  const canAct = actor !== null && !g.winner && !p.waiting;
  const toReal = (r: number) => (flip ? n - 1 - r : r);
  const toDisp = (r: number) => (flip ? n - 1 - r : r);
  const legal = canAct && ui.mode === 'move' ? legalMoves(g, actor) : [];
  const wallMode = ui.mode === 'wall' && canAct;
  const left = actor ? g.left[actor] : g.left[me];
  const prob = wallMode && ui.sel ? (left <= 0 ? '' : wallProblem(g, ui.sel)) : '';
  const total = WALLS_FOR[n];

  const tap = (dr: number, dc: number) => {
    if (!canAct || !actor) return;
    const r = toReal(dr);
    if (ui.mode === 'move') {
      if (!legal.some((m) => m[0] === r && m[1] === dc)) {
        ui.bump(actor);
        p.fx('buzz-error');
        return;
      }
      p.fx('tap');
      p.fx('buzz-tap');
      p.onAct(actor, { kind: 'move', to: [r, dc] });
      return;
    }
    // wall mode: the wall drops below (and right of) the tapped square, as seen on screen
    const ar = Math.min(dr, n - 2);
    const ac = Math.min(dc, n - 2);
    const realR = flip ? n - 2 - ar : ar;
    const cur = ui.sel;
    const same = cur && cur[0] === realR && cur[1] === ac;
    const o: Orient = same ? (cur[2] === 'h' ? 'v' : 'h') : cur ? cur[2] : 'h';
    ui.setSel(wallAt(n, realR, ac, o));
    p.fx('tap');
  };

  const cells = [];
  const otherGoal = p.phone ? goalRow(n, other(me)) : -1;
  for (let dr = 0; dr < n; dr++)
    for (let c = 0; c < n; c++) {
      const r = toReal(dr);
      const isGoal = dr === 0;
      let bg = isGoal ? '#EEEAFE' : '#FFFFFF';
      let ring = 'none';
      if (p.phone && r === otherGoal) {
        bg = '#F5F5F7';
        ring = 'inset 0 0 0 1.5px #EAEAEE';
      }
      if (g.winner) {
        const wp = g.pos[g.winner];
        if (wp[0] === r && wp[1] === c) {
          const good = p.phone || g.winner === me;
          bg = good ? '#E3F7EA' : '#FDE8E8';
        }
      }
      const dot = legal.some((m) => m[0] === r && m[1] === c);
      const occupant = g.pos.a[0] === r && g.pos.a[1] === c ? 'a' : g.pos.b[0] === r && g.pos.b[1] === c ? 'b' : null;
      const who = occupant === null ? '' : occupant === me ? (p.phone ? `, ${p.youName}` : ', your piece') : `, ${p.themName}`;
      cells.push({
        x: px(X(c)),
        y: px(X(dr)),
        size: px(cs),
        bg,
        ring,
        dot,
        label: `Row ${dr + 1}, column ${c + 1}${who}${dot ? ', you can move here' : ''}${isGoal ? ', goal row' : ''}`,
        press: () => tap(dr, c),
      });
    }

  const walls = g.walls.map((w) => wallBox(w, flip));
  const ghost = ui.sel ? wallBox(ui.sel, flip) : { x: '0px', y: '0px', w: '0px', h: '0px' };
  const pos = (s: Side) => {
    const [r, c] = g.pos[s];
    return [px(X(c) + cs / 2 - ps / 2), px(X(toDisp(r)) + cs / 2 - ps / 2)];
  };
  const [yx, yy] = pos(me);
  const [ax, ay] = pos(other(me));

  // status pill
  const actorName = actor === me ? p.youName : p.themName;
  let statusText = p.phone ? `${actorName}’s move. Tap a glowing dot` : 'Your move. Tap a glowing dot';
  let statusBg = '#F5F5F7';
  let statusFg = '#1B1830';
  if (wallMode)
    statusText = left ? (ui.sel ? prob || 'Looks good. Tap Place wall' : 'Tap a square. The wall drops below it') : 'No walls left. Switch to Move';
  if (prob) {
    statusBg = '#FDE8E8';
    statusFg = '#B42318';
  }
  if (p.waiting && !g.winner) statusText = p.waitingText;
  if (!canAct && !p.waiting && !g.winner && actor === null) statusText = p.waitingText;
  if (g.winner && p.overText) {
    statusText = p.overText.text;
    statusBg = p.overText.good ? '#E3F7EA' : '#FDE8E8';
    statusFg = p.overText.good ? '#157A43' : '#B42318';
  }

  const canPlace = wallMode && !!ui.sel && !prob && left > 0;
  const youTurn = canAct && actor === me;
  const themTurn = (canAct && actor === other(me)) || (p.waiting && !g.winner);
  return {
    cells,
    walls,
    cellRadius: n === 9 ? '8px' : '10px',
    dotSize: n === 9 ? '10px' : '12px',
    ps: px(ps),
    psz: Math.round(ps),
    yx,
    yy,
    ax,
    ay,
    youCls: g.winner === me ? 'hop' : ui.shake.side === me ? 'shake' : '',
    aiCls: p.waiting && !g.winner ? 'nudge' : g.winner === other(me) ? 'hop' : ui.shake.side === other(me) ? 'shake' : '',
    youKey: ui.shake.side === me ? ui.shake.n : 0,
    aiKey: ui.shake.side === other(me) ? ui.shake.n : 0,
    youBorder: youTurn ? '#B7ACFA' : '#EAEAEE',
    aiBorder: themTurn ? '#B7ACFA' : '#EAEAEE',
    youName: p.youName,
    themName: p.themName,
    youLeft: g.left[me],
    aiLeft: g.left[other(me)],
    youBricks: bricks(g.left[me], total),
    aiBricks: bricks(g.left[other(me)], total),
    statusText,
    statusBg,
    statusFg,
    thinking: p.waiting && !g.winner,
    goalText: p.phone ? `${p.youName}’s goal: the purple row` : 'Your goal: the purple row',
    underText: p.phone ? `${p.themName}’s goal` : '',
    showGhost: !!(wallMode && ui.sel),
    gx: ghost.x,
    gy: ghost.y,
    gw: ghost.w,
    gh: ghost.h,
    ghostBg: prob ? 'rgba(253,232,232,.9)' : 'rgba(255,201,77,.75)',
    ghostBd: prob ? '#E5484D' : '#1B1830',
    ghostCls: prob ? 'shake' : 'pop',
    wallMode,
    canWall: canAct,
    wallOpacity: 1,
    moveOn: ui.mode === 'move' ? 'true' : 'false',
    wallOn: ui.mode === 'wall' ? 'true' : 'false',
    moveBg: ui.mode === 'move' ? '#1B1830' : 'transparent',
    moveFg: ui.mode === 'move' ? '#FFFFFF' : '#6B6785',
    wallBg: ui.mode === 'wall' ? '#1B1830' : 'transparent',
    wallFg: ui.mode === 'wall' ? '#FFFFFF' : '#6B6785',
    wallLeftLabel: left,
    selOpacity: ui.sel ? 1 : 0.5,
    placeOpacity: canPlace ? 1 : 0.4,
    toMove: () => {
      ui.setMode('move');
      ui.setSel(null);
    },
    toWall: () => {
      if (canAct) ui.setMode('wall');
    },
    turn: () => {
      if (ui.sel) ui.setSel([ui.sel[0], ui.sel[1], ui.sel[2] === 'h' ? 'v' : 'h']);
    },
    place: () => {
      if (!wallMode || !ui.sel || !actor) return;
      if (!canPlace) {
        p.fx('buzz-error');
        p.fx('wrong');
        return;
      }
      const w = ui.sel;
      ui.setMode('move');
      ui.setSel(null);
      p.fx('tap');
      p.fx('buzz-tap');
      p.onAct(actor, { kind: 'wall', wall: w });
    },
    restart: p.restart ?? (() => {}),
    restartLabel: p.restartLabel ?? 'Restart',
    on: { 'Walls-Start': p.back },
    overlay: p.overlay,
  };
}

/** Full-screen "Pass to …" card for two players on one phone. */
function PassCard({ name, ink, onDone }: { name: string; ink: boolean; onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, PASS_MS);
    return () => window.clearTimeout(t);
  }, [onDone]);
  return (
    <div className="w-pass" role="alert" onClick={onDone}>
      <div className="w-pass-piece">
        <Piece ink={ink} size={104} look={ink ? 'down' : 'up'} />
      </div>
      <p className="w-pass-t">Pass to {name}</p>
      <p className="w-pass-s">Your turn next</p>
    </div>
  );
}

// ---------------------------------------------------------------- W1 · Who do you want to play?

export function WallsStart() {
  const navigate = useNavigate();
  const { board } = useWallsSettings();
  const [how, setHow] = useState(false);
  useEffect(() => markPlayed('walls'), []);
  const go = (s: Setup) => navigate(`${WALLS}/game`, { state: s });
  const on: Record<string, () => void> = {
    'Walls-HowTo': () => setHow(true),
    Close: () => setHow(false),
    'Play-phone': () => go({ mode: 'phone', level: 'medium' }),
  };
  for (const l of LEVELS) on['Play-' + l] = () => go({ mode: 'computer', level: l });
  return <WallsStartView v={{ on, overlay: how ? <WallsHowToView v={{ on, wallCount: WALLS_FOR[board] }} /> : null }} />;
}

// ---------------------------------------------------------------- W3 · Playing, W4/W5 results

interface Match {
  mode: Mode;
  level: Level;
  n: BoardSize;
  g: Game;
  round: number;
  score: Record<Side, number>;
}

let saved: Match | null = null;

const newMatch = (mode: Mode, level: Level, n: BoardSize): Match => ({ mode, level, n, g: newGame(n), round: 1, score: { a: 0, b: 0 } });

export function WallsGame() {
  const navigate = useNavigate();
  const location = useLocation();
  const fx = useFx();
  const d = useData();
  const { board } = useWallsSettings();
  const name = d.profile.name ?? 'You';
  const setup = location.state as Setup | null;
  const [m, setM] = useState<Match>(() => {
    if (setup) return newMatch(setup.mode, setup.level, board);
    return saved ?? newMatch('computer', 'medium', board);
  });
  const [result, setResult] = useState(false);
  const [pts, setPts] = useState<number | undefined>(undefined);
  const [pass, setPass] = useState<Side | null>(null);
  const ai = useRef<number | undefined>(undefined);
  const res = useRef<number | undefined>(undefined);
  const ui = usePlayUi(`${m.round}:${m.g.turns.a + m.g.turns.b}:${m.g.turn}`);
  useEffect(() => {
    saved = m;
  }, [m]);
  useEffect(() => markPlayed('walls'), []);
  useEffect(
    () => () => {
      window.clearTimeout(ai.current);
      window.clearTimeout(res.current);
    },
    [],
  );

  const computer = m.mode === 'computer';
  const g = m.g;
  const thinking = computer && !g.winner && g.turn === 'b';
  const themName = computer ? 'Computer' : 'Player 2';

  // The computer thinks for 750 ms, then acts.
  useEffect(() => {
    if (!thinking) return;
    ai.current = window.setTimeout(() => {
      setM((cur) => {
        if (cur.g.winner || cur.g.turn !== 'b') return cur;
        const next = play(cur.g, 'b', chooseAction(cur.g, cur.level));
        return isError(next) ? cur : { ...cur, g: next };
      });
      fx('tap');
    }, THINK_MS);
    return () => window.clearTimeout(ai.current);
  }, [thinking, g, fx]);

  // A finished round: count it, then show the result after 1.1 s.
  const overKey = g.winner ? `${m.round}` : '';
  useEffect(() => {
    if (!g.winner) return;
    const won = g.winner === 'a';
    setM((cur) => ({ ...cur, score: { ...cur.score, [g.winner as Side]: cur.score[g.winner as Side] + 1 } }));
    if (computer) {
      const away = stepsLeft(g, 'a');
      setPts(
        finishRound({
          game: 'walls',
          mode: 'computer',
          result: won ? 'win' : 'lose',
          level: m.level,
          best: g.turns.a,
          tries: g.turns.a,
          moves: g.turns.a,
          wallsLeft: won ? g.left.a : 0,
          stat: WALLS_FOR[g.n] - g.left.a,
          detail: won ? `${g.turns.a} ${g.turns.a === 1 ? 'move' : 'moves'}` : `${away} ${away === 1 ? 'square' : 'squares'} away`,
        }),
      );
      fx(won ? 'win' : 'lose');
      fx(won ? 'buzz-tap' : 'buzz-error');
    } else {
      finishRound({ game: 'walls', mode: 'phone', result: 'win' });
      fx('win');
    }
    res.current = window.setTimeout(() => setResult(true), RESULT_MS);
    return () => window.clearTimeout(res.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overKey]);

  const act = (side: Side, a: { kind: 'move'; to: Pos } | { kind: 'wall'; wall: Wall }) => {
    const next = play(m.g, side, a);
    if (isError(next)) return;
    setM({ ...m, g: next });
    if (!computer && !next.winner) setPass(next.turn);
  };
  const again = () => {
    window.clearTimeout(ai.current);
    setResult(false);
    setPass(null);
    setM({ ...m, g: newGame(m.n), round: m.round + 1 });
  };
  const change = () => {
    saved = null;
    navigate(WALLS);
  };

  // Leaving in the middle of a round asks first (back arrow or the phone's back button).
  const [leaving, setLeaving] = useState(false);
  const midRound = !g.winner && g.turns.a + g.turns.b > 0;
  const leaveHome = () => {
    saved = null;
    window.clearTimeout(ai.current);
    navigate('/home', { replace: true });
  };
  useBackGuard(midRound, () => setLeaving(true));

  const youName = computer ? name : name;
  if (result && g.winner) {
    return <ResultScreen g={g} me="a" youName={youName} themName={themName} round={m.round} score={m.score} computer={computer} phone={!computer} pts={pts} on={{ Again: again, Change: change }} />;
  }
  const overText = g.winner
    ? computer
      ? g.winner === 'a'
        ? { text: 'You made it across!', good: true }
        : { text: 'The computer got there first', good: false }
      : { text: `${g.winner === 'a' ? youName : themName} made it across!`, good: true }
    : undefined;
  const v = playVals(
    {
      g,
      me: 'a',
      actor: thinking || pass ? null : g.turn,
      youName,
      themName,
      waiting: thinking,
      waitingText: thinking ? 'Computer is thinking' : '',
      phone: !computer,
      overText,
      onAct: act,
      restart: () => {
        window.clearTimeout(ai.current);
        window.clearTimeout(res.current);
        setResult(false);
        setPass(null);
        setM({ ...m, g: newGame(m.n) });
      },
      back: () => (midRound ? setLeaving(true) : leaveHome()),
      fx,
      overlay: leaving ? (
        <LeaveSheet
          online={false}
          onStay={() => setLeaving(false)}
          onLeave={() => {
            markUnfinished();
            leaveHome();
          }}
        />
      ) : pass ? (
        <PassCard name={pass === 'a' ? youName : themName} ink={pass === 'b'} onDone={() => setPass(null)} />
      ) : null,
    },
    ui,
  );
  return <WallsView v={v} />;
}

/** W4 · You win / W5 · Computer wins, over the final board. */
export function ResultScreen({
  g,
  me,
  youName,
  themName,
  round,
  score,
  computer,
  phone,
  online,
  labels,
  pts,
  on,
}: {
  g: Game;
  me: Side;
  youName: string;
  themName: string;
  round: number;
  score: Record<Side, number>;
  computer?: boolean;
  phone?: boolean;
  online?: boolean;
  /** Online: the countdown to the next round and Close game. */
  labels?: { nextLabel?: string; changeLabel?: string };
  pts?: number;
  on: Record<string, () => void>;
}) {
  const winner = g.winner as Side;
  const them = other(me);
  const iWon = phone || winner === me;
  const moves = g.turns[winner];
  const spare = g.left[winner];
  const winName = winner === me ? youName : themName;
  const common = {
    on,
    ...labels,
    roundLabel: `Round ${round}`,
    youName,
    themName,
    youScore: score[me],
    themScore: score[them],
    youCard: winner === me ? '#B7ACFA' : '#EAEAEE',
    themCard: winner === them ? '#B7ACFA' : '#EAEAEE',
  };
  if (iWon) {
    const sub = `In ${moves} ${moves === 1 ? 'move' : 'moves'}, ${spare ? `with ${spare} ${spare === 1 ? 'wall' : 'walls'} to spare` : 'with no walls to spare'}.`;
    return (
      <WallsWinView
        v={{
          ...common,
          title: phone ? `${winName} made it across!` : 'You made it across!',
          sub,
          badge: phone ? `+1 for ${winName}` : pts !== undefined ? `+${pts} pts` : '+1 win',
          board: <FinalBoard g={g} flip={me === 'b'} mark={{ side: winner, color: '#2BB463' }} />,
        }}
      />
    );
  }
  const away = stepsLeft(g, me);
  return (
    <WallsLoseView
      v={{
        ...common,
        title: computer ? 'The computer got there first' : `${themName} got there first`,
        sub: `So close. You were ${away} ${away === 1 ? 'square' : 'squares'} away.`,
        badge: computer ? '+1 for the computer' : `+1 for ${themName}`,
        tip: online ? 'Tip: drop a wall right in front of your friend when they near your side.' : 'Tip: drop a wall right in front of it when it nears your side.',
        board: <FinalBoard g={g} flip={me === 'b'} mark={{ side: winner, color: '#E5484D' }} />,
      }}
    />
  );
}

// ---------------------------------------------------------------- W7 · Settings

export function WallsSettings() {
  const { level, board, set } = useWallsSettings();
  const base = useGameSettingsScreen('walls', WALLS);
  const boards = useMemo(() => BOARD_SIZES, []);
  return (
    <WallsSettingsView
      v={{
        ...base.vals,
        levels: base.seg(
          LEVELS.map((l) => LEVEL_NAMES[l]),
          Math.max(0, LEVELS.indexOf(level)),
          (i) => set({ level: LEVELS[i] }),
        ),
        boards: base.seg(['Small 5×5', 'Classic 7×7', 'Big 9×9'], Math.max(0, boards.indexOf(board)), (i) => set({ board: boards[i] })),
        toggles: [base.toggle('sound', 'Sound'), base.toggle('vibration', 'Vibration'), base.toggle('animations', 'Animations')],
        on: { 'Walls-Start': base.back },
      }}
    />
  );
}

// ---------------------------------------------------------------- W6 · Play online

/** W6 · Walls › Play online. The host is lavender and goes first. */
export function WallsOnline() {
  const { board } = useWallsSettings();
  const host = useHostRoom('walls', { n: board });
  const share = useShare(host.code, 'Walls');
  const j = useJoin(host.code);
  return (
    <WallsOnlineView
      v={{
        ...common(host.code, host.text + (host.code ? ' to join' : '')),
        ...share,
        ...j,
        colorLabel: 'You are lavender',
        overlay: <LobbyCard />,
        on: { Join: () => void j.submit() },
      }}
    />
  );
}

interface WallsRoomView {
  n: BoardSize;
  pos: Record<Side, Pos>;
  walls: Wall[];
  left: Record<Side, number>;
  turns: Record<Side, number>;
  turn: Side;
  won: Side | null;
  last: Game['last'];
  my_side: Side;
  winner: 'host' | 'guest' | null;
}

const toGame = (v: WallsRoomView): Game => ({
  n: isSize(v.n) ? v.n : 7,
  pos: v.pos,
  walls: v.walls ?? [],
  left: v.left,
  turns: v.turns,
  turn: v.turn,
  winner: v.won ?? null,
  last: v.last ?? null,
});

/** The online game. Each phone sees its own piece at the bottom (the guest's board is flipped). */
export function WallsOnlinePlay() {
  const { code = '' } = useParams();
  const { board } = useWallsSettings();
  const navigate = useNavigate();
  const fx = useFx();
  const d = useData();
  const player = d.profile.deviceId;
  const { state: raw, refresh } = useRoom<WallsRoomView>(code, player, 700);
  const state = raw as (RoomState<WallsRoomView> & LiveRoom) | null;
  const [result, setResult] = useState(false);
  const [pts, setPts] = useState<number | undefined>(undefined);
  const [pending, setPending] = useState<Game | null>(null);
  const counted = useRef('');
  const view = state?.game;
  const status = state?.status;
  const role = state?.role;
  const friendRef = useRef('friend');
  const named = role === 'host' ? state?.guest_name : state?.host_name;
  if (named) friendRef.current = named;
  const friend = at(friendRef.current);
  const cancelled = !!state && (!state.exists || status === 'cancelled' || state.member === false);
  useEffect(() => markPlayed('walls'), []);

  const me: Side = view?.my_side ?? (role === 'guest' ? 'b' : 'a');
  // until the room loads, show an empty board of this phone's size
  const g = pending ?? (view?.pos ? toGame(view) : newGame(board));
  const live = useLive({
    game: 'walls',
    code,
    player,
    state,
    refresh,
    mineToMove: status === 'playing' && g.turn === me && !g.winner,
    midRound: status === 'playing',
    moved: !!view?.pos && g.turns.a + g.turns.b > 0,
    lobby: WALLS + '/online',
    navigate,
  });
  const gone = cancelled || live.friendGone;
  useBackGuard(status === 'playing' && !live.friendLeft, live.openLeave);
  const ui = usePlayUi(`${state?.round}:${g.turns.a + g.turns.b}:${g.turn}`);
  const score = state?.score;
  const mine: Record<Side, number> =
    me === 'b' ? { b: score?.guest ?? 0, a: score?.host ?? 0 } : { a: score?.host ?? 0, b: score?.guest ?? 0 };

  // Count each finished round once, then show the result after 1.1 s.
  // a round ends when a piece gets across, or by a timeout or a friend leaving (then only 'winner' is set)
  const finished = status === 'finished' && !!(view?.won || view?.winner);
  useEffect(() => {
    if (!finished || !view) {
      setResult(false);
      return;
    }
    const key = `${code}:${state?.round}`;
    if (counted.current !== key) {
      counted.current = key;
      const won = view.won ? view.won === me : view.winner === role;
      let seen = false;
      try {
        seen = sessionStorage.getItem('pw:' + key) === '1';
        sessionStorage.setItem('pw:' + key, '1');
      } catch {
        /* count it */
      }
      if (!seen) {
        setPts(
          finishRound({
            game: 'walls',
            mode: 'friend',
            result: won ? 'win' : 'lose',
            best: view.won ? view.turns[me] : undefined, // a timeout win isn't a fastest crossing
            tries: view.turns[me],
            moves: view.turns[me],
            wallsLeft: won ? view.left[me] : 0,
            detail: won ? `${view.turns[me]} ${view.turns[me] === 1 ? 'move' : 'moves'}` : `${at(friendRef.current)} got there first`,
            opponentName: friendRef.current,
            opponentAvatar: live.friendAvatar,
            stat: (WALLS_FOR[view.n as BoardSize] ?? 0) - view.left[me],
            room: code,
          }),
        );
      }
      fx(won ? 'win' : 'lose');
    }
    const t = window.setTimeout(() => setResult(true), RESULT_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, code, state?.round, me]);


  if (result && finished && view && !gone && !live.sheetBlocked) {
    return (
      <ResultScreen
        g={toGame(view)}
        me={me}
        youName={at(d.profile.username ?? d.profile.name)}
        themName={friend}
        round={state?.round ?? 1}
        score={mine}
        online
        pts={pts}
        // the next round starts by itself after a short countdown
        labels={{ nextLabel: live.nextLabel, changeLabel: 'Close game' }}
        on={{
          Again: () => undefined,
          Change: () => live.closeGame(),
        }}
      />
    );
  }

  const playing = status === 'playing' && !gone;
  const myTurn = playing && !pending && g.turn === me && !g.winner;
  const act = async (side: Side, a: { kind: 'move'; to: Pos } | { kind: 'wall'; wall: Wall }) => {
    const next = play(g, side, a);
    if (isError(next)) return;
    setPending(next);
    try {
      await rooms.move(code, player, a);
    } catch {
      /* the next poll shows the real board */
    }
    await refresh();
    setPending(null);
  };

  let waitingText = `${friend}’s move`;
  if (gone || live.friendLeft) waitingText = cancelled ? 'The room closed' : `${friend} left the game`;
  else if (!state) waitingText = 'Connecting…';
  else if (status === 'waiting' || status === 'ready') waitingText = `Starting with ${friend}…`;
  const timeUp = status === 'finished' ? state?.timeout : null;
  const overText = live.friendLeft
    ? { text: `${friend} left the game`, good: true }
    : timeUp
      ? timeUp.who === live.role ? { text: 'You ran out of time', good: false } : { text: `Time’s up for ${friend}`, good: true }
      : g.winner ? (g.winner === me ? { text: 'You made it across!', good: true } : { text: `${friend} got there first`, good: false }) : undefined;
  const v = playVals(
    {
      g,
      me,
      actor: myTurn ? me : null,
      youName: at(d.profile.username ?? d.profile.name),
      themName: friend,
      waiting: playing && !myTurn && !pending && !g.winner,
      waitingText,
      overText,
      onAct: (side, a) => void act(side, a),
      // no Undo or Restart online
      restart: () => undefined,
      restartLabel: '',
      back: live.vals.askLeave,
      fx,
    },
    ui,
  );
  return <WallsLiveView v={{ ...v, ...live.vals, thinking: v.thinking || (!myTurn && !gone && !g.winner && !!state && status !== 'playing') }} />;
}
