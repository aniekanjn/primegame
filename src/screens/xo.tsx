// XO: X1 Who to play, X2 Pick your side, X3 How to play, X4/X5 Game and
// Computer thinking, X6–X8 result sheets, X10 Settings, plus the online game.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { XWhoView } from '../views/XWho';
import { XSideView } from '../views/XSide';
import { XHowToView } from '../views/XHowTo';
import { XOView } from '../views/XO';
import { XWinView } from '../views/XWin';
import { XLoseView } from '../views/XLose';
import { XDrawView } from '../views/XDraw';
import { XSettingsView } from '../views/XSettings';
import { LEVELS, LEVEL_NAMES, emptyBoard, winner, type Board, type Level, type Mark } from '../games/xo/logic';
import { chooseMove } from '../games/xo/ai';
import { canUndo, isYourTurn, move, newMatch, nextRound, restart, turnOf, undo, type First, type LocalMode, type Match } from '../games/xo/match';
import { at, markPlayed, useData, useGameSettings } from '../app/store/store';
import { useFx } from '../app/feedback';
import { finishRound } from '../app/finish';
import { LeaveSheet, useBackGuard } from '../ui/LeaveSheet';
import { markUnfinished } from '../app/session';
import { rooms, type RoomState } from '../app/online/api';
import { useRoom } from '../app/online/useRoom';
import { useLive, type LiveRoom } from '../app/online/live';
import { XLiveView } from '../views/XLive';
import { useGameSettingsScreen } from './shared';

export const XO = '/play/xo';
const FIRSTS: First[] = ['me', 'them', 'turns'];
const XO_DEFAULTS = { level: 'medium' as Level, first: 'turns' as First };

interface Setup {
  mode: LocalMode;
  level: Level;
  mark: Mark;
}

/** Where a winning line is, for the result sheet. */
export function lineText(line: number[] | undefined): string {
  if (!line) return '';
  const k = line.join(',');
  const map: Record<string, string> = {
    '0,1,2': 'across the top',
    '3,4,5': 'across the middle',
    '6,7,8': 'across the bottom',
    '0,3,6': 'down the left',
    '1,4,7': 'down the middle',
    '2,5,8': 'down the right',
    '0,4,8': 'corner to corner',
    '2,4,6': 'corner to corner',
  };
  return map[k] ?? 'in a row';
}

/** X1 · Who do you want to play? (X2 and X3 open over it.) */
export function XWho() {
  const navigate = useNavigate();
  const { settings } = useGameSettings('xo', XO_DEFAULTS);
  const [side, setSide] = useState<{ mode: LocalMode; level: Level } | null>(null);
  const [how, setHow] = useState(false);
  useEffect(() => markPlayed('xo'), []);
  const pick = (mark: Mark) => side && navigate(`${XO}/game`, { state: { ...side, mark } satisfies Setup });
  const on: Record<string, () => void> = {
    'X-HowTo': () => setHow(true),
    Close: () => {
      setHow(false);
      setSide(null);
    },
    'Who-phone': () => setSide({ mode: 'samePhone', level: settings.level }),
    'Side-X': () => pick('X'),
    'Side-O': () => pick('O'),
  };
  for (const l of LEVELS) on['Who-' + l] = () => setSide({ mode: 'computer', level: l });
  let overlay = null;
  if (how) overlay = <XHowToView v={{ on }} />;
  else if (side)
    overlay = <XSideView v={{ on, against: side.mode === 'computer' ? `Computer · ${LEVEL_NAMES[side.level]}` : 'A friend · this phone' }} />;
  return <XWhoView v={{ on, overlay }} />;
}

// ---------------------------------------------------------------- the board (shared by local and online)

interface BoardInfo {
  board: Board;
  /** Your mark. */
  you: Mark;
  youLabel: string;
  themLabel: string;
  score: { you: number; them: number; draws: number };
  round: number;
  turn: Mark;
  /** The other side is moving (computer thinking or friend's turn online). */
  waiting: boolean;
  over: boolean;
  line: number[] | null;
  winnerMark: Mark | null;
  turnText: string;
  note?: string;
  canUndo: boolean;
  press: (i: number) => void;
}

function boardVals(b: BoardInfo) {
  const youWon = b.winnerMark === b.you;
  const hot = b.winnerMark ? (youWon ? '#2BB463' : '#E5484D') : 'transparent';
  const winBg = youWon ? '#CDEFD9' : '#FBD9D9';
  const cells = b.board.map((m, i) => {
    const inLine = !!b.line?.includes(i);
    return {
      isX: m === 'X',
      isO: m === 'O',
      locked: b.waiting || b.over || !!m,
      border: inLine ? hot : 'transparent',
      bg: inLine ? winBg : '#FFFFFF',
      hot: inLine,
      label: `Square ${i + 1}, ${m ?? 'empty'}`,
      press: () => b.press(i),
    };
  });
  const yourTurn = !b.waiting && !b.over;
  return {
    cells,
    turnText: b.turnText,
    roundLabel: `Round ${b.round}`,
    you: b.score.you,
    draws: b.score.draws,
    them: b.score.them,
    youMark: b.you,
    youLabel: b.youLabel,
    themLabel: b.themLabel,
    turnMark: b.turn,
    myTurn: yourTurn,
    thinking: b.waiting && !b.over,
    note: b.waiting && !b.over ? 'The board unlocks when it’s your turn.' : b.note,
    youBorder: b.over ? (youWon ? '#2BB463' : '#EAEAEE') : yourTurn ? '#B7ACFA' : '#EAEAEE',
    themBorder: b.over ? (b.winnerMark && !youWon ? '#E5484D' : '#EAEAEE') : b.waiting ? '#B7ACFA' : '#EAEAEE',
    boardOpacity: b.waiting && !b.over ? 0.55 : 1,
    undoOpacity: b.canUndo ? 1 : 0.6,
    canUndo: b.canUndo,
  };
}

function ResultSheet({ kind, them, line, pts, onNext, onChange, nextLabel, changeLabel }: { kind: 'win' | 'lose' | 'draw'; them: string; line?: number[]; pts?: number; onNext: () => void; onChange: () => void; nextLabel?: string; changeLabel?: string }) {
  const on = { Next: onNext, Change: onChange };
  const labels = { nextLabel, changeLabel };
  const where = lineText(line);
  const gained = pts === undefined ? null : `+${pts} pts`;
  if (kind === 'win') return <XWinView v={{ on, ...labels, title: 'You win!', sub: `Three in a row, ${where}.`, badge: gained ?? '+1 win' }} />;
  if (kind === 'lose')
    return (
      <XLoseView
        v={{
          on,
          ...labels,
          title: `${them} wins`,
          sub: them === 'Computer' ? `It got three ${where}.` : `${them} got three ${where}.`,
          badge: `+1 for ${them}`,
        }}
      />
    );
  return <XDrawView v={{ on, ...labels, sub: 'A full board and no three in a row.', badge: gained ?? '+1 draw' }} />;
}

/** The line in Recent games: "top row", "full board", "Kemi got three". */
function xoDetail(kind: 'win' | 'lose' | 'draw', them: string, line?: number[]) {
  if (kind === 'draw') return 'full board';
  if (kind === 'win') return lineText(line);
  return `${them} got three`;
}

let saved: Match | null = null;

/** X4 · Game (vs the computer or on this phone). */
export function XoGame() {
  const navigate = useNavigate();
  const location = useLocation();
  const fx = useFx();
  const d = useData();
  const { settings } = useGameSettings('xo', XO_DEFAULTS);
  const name = d.profile.name ?? 'You';
  const setup = location.state as Setup | null;
  const [m, setM] = useState<Match>(() => {
    if (setup) {
      const them = setup.mode === 'computer' ? 'Computer' : 'Friend';
      return newMatch({ mode: setup.mode, level: setup.level, first: settings.first, youName: name, themName: them, youMark: setup.mark });
    }
    return saved ?? newMatch({ mode: 'computer', level: settings.level, first: settings.first, youName: name, themName: 'Computer', youMark: 'X' });
  });
  const [sheet, setSheet] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [pts, setPts] = useState<number | undefined>(undefined);
  const ai = useRef<number | undefined>(undefined);
  const res = useRef<number | undefined>(undefined);
  useEffect(() => {
    saved = m;
  }, [m]);
  useEffect(() => markPlayed('xo'), []);
  useEffect(() => () => {
    window.clearTimeout(ai.current);
    window.clearTimeout(res.current);
  }, []);

  const computer = m.mode === 'computer';
  const thinking = computer && !m.result && !isYourTurn(m);

  // The computer replies after 700 ms.
  useEffect(() => {
    if (!thinking) return;
    ai.current = window.setTimeout(() => {
      setM((cur) => (cur.result || isYourTurn(cur) ? cur : move(cur, chooseMove(cur.board, cur.them.mark, cur.level))));
      fx('tap');
    }, 700);
    return () => window.clearTimeout(ai.current);
  }, [thinking, m.board, fx]);

  // A finished round: count it, then show the result sheet after 1.1 s.
  const resultKey = m.result ? `${m.round}:${m.history.length}` : '';
  useEffect(() => {
    if (!m.result) return;
    const kind = m.result.kind;
    const outcome = kind === 'win' ? 'win' : kind === 'lose' ? 'lose' : 'draw';
    setPts(
      computer
        ? finishRound({ game: 'xo', mode: 'computer', result: outcome, level: m.level, detail: xoDetail(kind, m.them.name, m.result.line) })
        : (finishRound({ game: 'xo', mode: 'phone', result: outcome === 'draw' ? 'draw' : 'win' }), undefined),
    );
    fx(kind === 'win' || !computer ? (kind === 'draw' ? 'tap' : 'win') : kind === 'lose' ? 'lose' : 'tap');
    fx(kind === 'lose' && computer ? 'buzz-error' : 'buzz-tap');
    res.current = window.setTimeout(() => setSheet(true), 1100);
    return () => window.clearTimeout(res.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultKey]);

  const press = (i: number) => {
    if (m.result || thinking || m.board[i]) return;
    setM(move(m, i));
    fx('tap');
    fx('buzz-tap');
  };
  const turn = turnOf(m);
  const w = winner(m.board);
  let turnText: string;
  if (w) turnText = w.mark === m.you.mark ? 'Three in a row!' : computer ? 'The computer got three' : `${m.them.name} got three`;
  else if (m.result) turnText = 'Full board. It’s a draw';
  else if (thinking) turnText = 'Computer is thinking';
  else if (!computer && turn !== m.you.mark) turnText = `${m.them.name}’s turn`;
  else turnText = `Your turn, ${name}`;

  // Leaving in the middle of a round asks first (back arrow or the phone's back button).
  const midRound = !m.result && m.history.length > 0;
  const leaveHome = () => {
    saved = null;
    window.clearTimeout(ai.current);
    navigate('/home', { replace: true });
  };
  const back = () => (midRound ? setLeaving(true) : leaveHome());
  useBackGuard(midRound, () => setLeaving(true));

  const v = boardVals({
    board: m.board,
    you: m.you.mark,
    youLabel: `${name} · ${m.you.mark}`,
    themLabel: `${m.them.name} · ${m.them.mark}`,
    score: m.score,
    round: m.round,
    turn,
    waiting: thinking,
    over: !!m.result,
    line: w?.line ?? null,
    winnerMark: w?.mark ?? null,
    turnText,
    canUndo: canUndo(m) && !thinking,
    press,
  });
  return (
    <XOView
      v={{
        ...v,
        undo: () => {
          if (!canUndo(m) || thinking) return;
          window.clearTimeout(ai.current);
          setM(undo(m));
        },
        restart: () => {
          window.clearTimeout(ai.current);
          window.clearTimeout(res.current);
          setSheet(false);
          setM(restart(m));
        },
        on: { 'X-Who': back },
        overlay: leaving ? (
          <LeaveSheet
            online={false}
            onStay={() => setLeaving(false)}
            onLeave={() => {
              markUnfinished();
              leaveHome();
            }}
          />
        ) : sheet && m.result ? (
            <ResultSheet
              kind={m.result.kind}
              them={m.them.name}
              line={m.result.line}
              pts={pts}
              onNext={() => {
                setSheet(false);
                setM(nextRound(m));
              }}
              onChange={() => {
                saved = null;
                navigate(XO);
              }}
            />
          ) : null,
      }}
    />
  );
}

/** X10 · XO settings */
export function XoSettings() {
  const { settings, set } = useGameSettings('xo', XO_DEFAULTS);
  const base = useGameSettingsScreen('xo', XO);
  return (
    <XSettingsView
      v={{
        ...base.vals,
        levels: base.seg(['Easy', 'Medium', 'Hard'], Math.max(0, LEVELS.indexOf(settings.level)), (i) => set({ level: LEVELS[i] })),
        firsts: base.seg(['Me', 'Them', 'Take turns'], Math.max(0, FIRSTS.indexOf(settings.first)), (i) => set({ first: FIRSTS[i] })),
        toggles: [base.toggle('sound', 'Sound'), base.toggle('vibration', 'Vibration'), base.toggle('animations', 'Animations')],
        on: { 'X-Who': base.back },
      }}
    />
  );
}

// ---------------------------------------------------------------- online

interface XoView {
  board: Board;
  turn: Mark;
  my_mark: Mark;
  win_line: number[] | null;
  last: number | null;
  winner: 'host' | 'guest' | 'draw' | null;
}
type MoveReply = { ok: true } | { ok: false; error: string };

/** X12 · XO live with a friend on another phone. The host is X in round 1; sides swap each round. */
export function XoOnlinePlay() {
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const fx = useFx();
  const d = useData();
  const player = d.profile.deviceId;
  const { state: raw, refresh } = useRoom<XoView>(code, player, 700);
  const state = raw as (RoomState<XoView> & LiveRoom) | null;
  const [sheet, setSheet] = useState(false);
  const [pts, setPts] = useState<number | undefined>(undefined);
  const [pending, setPending] = useState<number | null>(null);
  const counted = useRef('');
  const g = state?.game;
  const status = state?.status;
  const role = state?.role;
  const friendRef = useRef('friend');
  const named = role === 'host' ? state?.guest_name : state?.host_name;
  if (named) friendRef.current = named;
  const friend = friendRef.current;
  const f = at(friend);
  const cancelled = !!state && (!state.exists || status === 'cancelled' || state.member === false);
  useEffect(() => markPlayed('xo'), []);

  const board: Board = (g?.board ?? emptyBoard()).slice();
  if (pending != null && g && !board[pending] && g.turn === g.my_mark) board[pending] = g.my_mark;
  const myMark = g?.my_mark ?? 'X';
  const theirMark: Mark = myMark === 'X' ? 'O' : 'X';
  const playing = status === 'playing';
  const myTurn = playing && g?.turn === myMark && pending == null;
  const live = useLive({
    game: 'xo',
    code,
    player,
    state,
    refresh,
    mineToMove: playing && g?.turn === myMark,
    midRound: playing,
    moved: (g?.board ?? []).some(Boolean),
    lobby: XO + '/online',
    navigate,
  });
  const gone = cancelled || live.friendGone;

  // Count each finished round once, then show the sheet after 1.1 s.
  useEffect(() => {
    if (status !== 'finished' || !g?.winner) {
      setSheet(false);
      return;
    }
    const key = `${code}:${state?.round}`;
    if (counted.current !== key) {
      counted.current = key;
      const result = g.winner === 'draw' ? 'draw' : g.winner === role ? 'win' : 'lose';
      let seen = false;
      try {
        seen = sessionStorage.getItem('px:' + key) === '1';
        sessionStorage.setItem('px:' + key, '1');
      } catch {
        /* count it */
      }
      if (!seen) {
        setPts(
          finishRound({
            game: 'xo',
            mode: 'friend',
            result,
            detail: xoDetail(result, at(friendRef.current), g.win_line ?? undefined),
            opponentName: friendRef.current,
            opponentAvatar: live.friendAvatar,
            room: code,
          }),
        );
      }
      fx(result === 'win' ? 'win' : result === 'lose' ? 'lose' : 'tap');
    }
    const t = window.setTimeout(() => setSheet(true), 1100);
    return () => window.clearTimeout(t);
  }, [status, g?.winner, code, state?.round, role, fx, live.friendAvatar]);

  const w = winner(board);
  const score = state?.score;
  const mine = role === 'guest' ? { you: score?.guest ?? 0, them: score?.host ?? 0 } : { you: score?.host ?? 0, them: score?.guest ?? 0 };

  const press = async (i: number) => {
    if (!myTurn || board[i]) return;
    setPending(i);
    fx('tap');
    fx('buzz-tap');
    try {
      await rooms.move<MoveReply>(code, player, { index: i });
    } catch {
      /* the next poll shows the real board */
    }
    await refresh();
    setPending(null);
  };
  useBackGuard(playing && !live.friendLeft, live.openLeave);

  let turnText = `Your turn, ${at(d.profile.username ?? d.profile.name)}`;
  if (gone || live.friendLeft) turnText = cancelled ? 'The room closed' : `${f} left the game`;
  else if (!state) turnText = 'Connecting…';
  else if (status === 'waiting' || status === 'ready') turnText = `Starting with ${f}…`;
  else if (w) turnText = w.mark === myMark ? 'Three in a row!' : `${f} got three`;
  else if (status === 'finished') turnText = state.timeout ? 'Time’s up' : 'Full board. It’s a draw';
  else if (!myTurn) turnText = `${f}’s move`;

  const v = boardVals({
    board,
    you: myMark,
    youLabel: `${at(d.profile.username ?? d.profile.name)} · ${myMark}`,
    themLabel: `${f} · ${theirMark}`,
    score: { ...mine, draws: score?.draws ?? 0 },
    round: state?.round ?? 1,
    turn: g?.turn ?? 'X',
    waiting: !gone && !myTurn && status !== 'finished',
    over: status === 'finished' || gone,
    line: w?.line ?? null,
    winnerMark: w?.mark ?? null,
    turnText,
    canUndo: false,
    press: (i) => void press(i),
  });
  const result = g?.winner === 'draw' ? 'draw' : g?.winner === role ? 'win' : 'lose';
  return (
    <XLiveView
      v={{
        ...v,
        ...live.vals,
        thinking: v.thinking && playing,
        overlay:
          sheet && status === 'finished' && !live.sheetBlocked && !gone ? (
            <ResultSheet
              kind={result}
              them={f}
              line={g?.win_line ?? undefined}
              pts={pts}
              // the next round starts by itself after a short countdown
              onNext={() => undefined}
              nextLabel={live.nextLabel}
              onChange={() => live.closeGame()}
              changeLabel="Close game"
            />
          ) : null,
      }}
    />
  );
}

export function _resetSavedMatch() {
  saved = null;
}
