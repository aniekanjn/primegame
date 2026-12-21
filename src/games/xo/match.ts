// One local match (computer or same phone): board, scores, rounds and undo.

import { emptyBoard, isDraw, nextTurn, play, winner, type Board, type Level, type Mark } from './logic';

export type LocalMode = 'computer' | 'samePhone';
export type First = 'me' | 'them' | 'turns';

export interface Player {
  name: string;
  mark: Mark;
}

export interface Result {
  /** From "you"'s side. In same-phone mode "you" is the phone's owner. */
  kind: 'win' | 'lose' | 'draw';
  line?: number[];
}

export interface Match {
  mode: LocalMode;
  level: Level;
  first: First;
  you: Player;
  them: Player;
  board: Board;
  round: number;
  score: { you: number; them: number; draws: number };
  /** Box numbers in the order they were played, for Undo. */
  history: number[];
  result: Result | null;
}

export function newMatch(o: { mode: LocalMode; level: Level; first: First; youName: string; themName: string; youMark: Mark }): Match {
  return {
    mode: o.mode,
    level: o.level,
    first: o.first,
    you: { name: o.youName, mark: o.youMark },
    them: { name: o.themName, mark: o.youMark === 'X' ? 'O' : 'X' },
    board: emptyBoard(),
    round: 1,
    score: { you: 0, them: 0, draws: 0 },
    history: [],
    result: null,
  };
}

export const turnOf = (m: Match): Mark => nextTurn(m.board);
export const isYourTurn = (m: Match): boolean => !m.result && turnOf(m) === m.you.mark;

/** Places the mark of whoever's turn it is. Does nothing on a taken box or a finished round. */
export function move(m: Match, i: number): Match {
  if (m.result || m.board[i] !== null) return m;
  const board = play(m.board, i, nextTurn(m.board));
  const history = [...m.history, i];
  const w = winner(board);
  let result: Result | null = null;
  let score = m.score;
  if (w) {
    const youWon = w.mark === m.you.mark;
    result = { kind: youWon ? 'win' : 'lose', line: w.line };
    score = youWon ? { ...score, you: score.you + 1 } : { ...score, them: score.them + 1 };
  } else if (isDraw(board)) {
    result = { kind: 'draw' };
    score = { ...score, draws: score.draws + 1 };
  }
  return { ...m, board, history, result, score };
}

function rebuild(m: Match, history: number[]): Match {
  let board = emptyBoard();
  for (const i of history) board = play(board, i, nextTurn(board));
  return { ...m, board, history };
}

/** Undo is offered vs Easy and Medium, and on the same phone. Not vs Hard. */
export const undoAllowed = (m: Match): boolean => m.mode === 'samePhone' || m.level !== 'hard';

export function canUndo(m: Match): boolean {
  if (m.result || !undoAllowed(m)) return false;
  if (m.mode === 'samePhone') return m.history.length > 0;
  // Something of yours to take back.
  const firstYours = m.you.mark === 'X' ? 0 : 1;
  return m.history.length > firstYours;
}

/** vs computer: takes back your last move and the computer's reply. Same phone: one move. */
export function undo(m: Match): Match {
  if (!canUndo(m)) return m;
  const h = m.history.slice();
  if (m.mode === 'samePhone') {
    h.pop();
    return rebuild(m, h);
  }
  // Pop until one of your moves is gone and it's your turn again.
  do {
    h.pop();
  } while (h.length > 0 && nextTurn(rebuild(m, h).board) !== m.you.mark);
  return rebuild(m, h);
}

/** Same round again: empty board, no score change. */
export function restart(m: Match): Match {
  return { ...m, board: emptyBoard(), history: [], result: null };
}

/** Next round. "Take turns" swaps sides so the starter alternates; "Me" makes you X (X goes first); "Them" makes you O. */
export function nextRound(m: Match): Match {
  const youMark: Mark = m.first === 'me' ? 'X' : m.first === 'them' ? 'O' : m.you.mark === 'X' ? 'O' : 'X';
  return {
    ...m,
    round: m.round + 1,
    board: emptyBoard(),
    history: [],
    result: null,
    you: { ...m.you, mark: youMark },
    them: { ...m.them, mark: youMark === 'X' ? 'O' : 'X' },
  };
}
