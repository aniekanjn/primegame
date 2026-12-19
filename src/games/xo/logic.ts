// XO rules as pure functions. Boxes are numbered 0–8, left to right, top to bottom.

export type Mark = 'X' | 'O';
export type Cell = Mark | null;
export type Board = Cell[];
export type Level = 'easy' | 'medium' | 'hard';

export const LEVELS: Level[] = ['easy', 'medium', 'hard'];
export const LEVEL_NAMES: Record<Level, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const;

export const other = (m: Mark): Mark => (m === 'X' ? 'O' : 'X');

export function emptyBoard(): Board {
  return Array<Cell>(9).fill(null);
}

export function legalMoves(b: Board): number[] {
  const out: number[] = [];
  b.forEach((c, i) => {
    if (c === null) out.push(i);
  });
  return out;
}

/** A new board with the mark placed. Throws if the box is taken or out of range. */
export function play(b: Board, i: number, m: Mark): Board {
  if (!Number.isInteger(i) || i < 0 || i > 8) throw new Error(`bad box ${i}`);
  if (b[i] !== null) throw new Error(`box ${i} is taken`);
  const next = b.slice();
  next[i] = m;
  return next;
}

export function winner(b: Board): { mark: Mark; line: number[] } | null {
  for (const [a, c, d] of LINES) {
    const m = b[a];
    if (m && m === b[c] && m === b[d]) return { mark: m, line: [a, c, d] };
  }
  return null;
}

export function isDraw(b: Board): boolean {
  return b.every((c) => c !== null) && !winner(b);
}

/** X if both have played the same number of times, else O. */
export function nextTurn(b: Board): Mark {
  let x = 0;
  let o = 0;
  for (const c of b) {
    if (c === 'X') x++;
    else if (c === 'O') o++;
  }
  return x === o ? 'X' : 'O';
}
