// The computer player. Pure: pass `rand` to make it predictable in tests.

import { LINES, legalMoves, nextTurn, other, winner, type Board, type Level, type Mark } from './logic';

const pick = <T,>(list: readonly T[], rand: () => number): T => list[Math.min(list.length - 1, Math.floor(rand() * list.length))];

/** Boxes where `m` would complete a line right now. */
export function winningMoves(b: Board, m: Mark): number[] {
  const out = new Set<number>();
  for (const line of LINES) {
    const marks = line.map((i) => b[i]);
    if (marks.filter((c) => c === m).length === 2 && marks.includes(null)) {
      out.add(line[marks.indexOf(null)]);
    }
  }
  return [...out];
}

/** Score for `ai` with perfect play from here. Faster wins score higher, slower losses lower. */
function minimax(b: Board, ai: Mark, depth: number): number {
  const w = winner(b);
  if (w) return w.mark === ai ? 10 - depth : depth - 10;
  const moves = legalMoves(b);
  if (moves.length === 0) return 0;
  const turn = nextTurn(b);
  let best = turn === ai ? -Infinity : Infinity;
  for (const i of moves) {
    const next = b.slice();
    next[i] = turn;
    const s = minimax(next, ai, depth + 1);
    best = turn === ai ? Math.max(best, s) : Math.min(best, s);
  }
  return best;
}

export function bestMoves(b: Board, ai: Mark): number[] {
  let top = -Infinity;
  let out: number[] = [];
  for (const i of legalMoves(b)) {
    const next = b.slice();
    next[i] = ai;
    const s = minimax(next, ai, 1);
    if (s > top) {
      top = s;
      out = [i];
    } else if (s === top) {
      out.push(i);
    }
  }
  return out;
}

export function chooseMove(b: Board, ai: Mark, level: Level, rand: () => number = Math.random): number {
  const moves = legalMoves(b);
  if (moves.length === 0) throw new Error('board is full');

  if (level === 'easy') {
    if (rand() < 0.3) {
      const win = winningMoves(b, ai);
      if (win.length) return pick(win, rand);
    }
    return pick(moves, rand);
  }

  if (level === 'medium') {
    if (rand() < 0.2) return pick(moves, rand);
    const win = winningMoves(b, ai);
    if (win.length) return pick(win, rand);
    const block = winningMoves(b, other(ai));
    if (block.length) return pick(block, rand);
    if (b[4] === null) return 4;
    const corners = [0, 2, 6, 8].filter((i) => b[i] === null);
    if (corners.length) return pick(corners, rand);
    return pick(moves, rand);
  }

  return pick(bestMoves(b, ai), rand);
}
