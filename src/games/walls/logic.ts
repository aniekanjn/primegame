// Walls: a simpler Quoridor. Pure functions, no React. Matches the reference
// logic in Walls.dc.html (WALLS_GAME_SPEC.md §1.1).
//
// Board N×N, positions [row, col] with row 0 at the top.
// Side 'a' starts in the middle of the bottom row and races to row 0.
// Side 'b' starts in the middle of the top row and races to row N-1.
// Walls [r, c, o] with r, c in 0…N-2:
//   'h' lies in the gap below row r, covering columns c and c+1;
//   'v' stands in the gap right of column c, covering rows r and r+1.

export type Side = 'a' | 'b';
export type Pos = [number, number];
export type Orient = 'h' | 'v';
export type Wall = [number, number, Orient];
export type BoardSize = 5 | 7 | 9;

export const BOARD_SIZES: BoardSize[] = [5, 7, 9];
export const WALLS_FOR: Record<BoardSize, number> = { 5: 4, 7: 6, 9: 10 };

export interface Game {
  n: BoardSize;
  pos: Record<Side, Pos>;
  walls: Wall[];
  left: Record<Side, number>;
  /** Turns taken (moves and walls) by each side. */
  turns: Record<Side, number>;
  turn: Side;
  winner: Side | null;
  /** The last thing that happened, for animation and screen readers. */
  last: { side: Side; kind: 'move' | 'wall' } | null;
}

export const other = (s: Side): Side => (s === 'a' ? 'b' : 'a');
export const goalRow = (n: number, s: Side): number => (s === 'a' ? 0 : n - 1);
export const isSize = (n: unknown): n is BoardSize => n === 5 || n === 7 || n === 9;

export function newGame(n: BoardSize = 7, first: Side = 'a'): Game {
  const mid = Math.floor(n / 2);
  return {
    n,
    pos: { a: [n - 1, mid], b: [0, mid] },
    walls: [],
    left: { a: WALLS_FOR[n], b: WALLS_FOR[n] },
    turns: { a: 0, b: 0 },
    turn: first,
    winner: null,
    last: null,
  };
}

// ------------------------------------------------------------------ walls and movement

/** Fast lookup of walls: "r,c,o". */
export type WallSet = Set<string>;
const key = (r: number, c: number, o: Orient) => `${r},${c},${o}`;
export const wallSet = (ws: readonly Wall[]): WallSet => new Set(ws.map(([r, c, o]) => key(r, c, o)));

export function hasWall(ws: WallSet, r: number, c: number, o: Orient): boolean {
  return ws.has(key(r, c, o));
}

/** Is the step from (r, c) by (dr, dc) blocked by a wall? */
export function blocked(ws: WallSet, r: number, c: number, dr: number, dc: number): boolean {
  if (dr === 1) return hasWall(ws, r, c, 'h') || hasWall(ws, r, c - 1, 'h');
  if (dr === -1) return hasWall(ws, r - 1, c, 'h') || hasWall(ws, r - 1, c - 1, 'h');
  if (dc === 1) return hasWall(ws, r, c, 'v') || hasWall(ws, r - 1, c, 'v');
  return hasWall(ws, r, c - 1, 'v') || hasWall(ws, r - 1, c - 1, 'v');
}

const STEPS: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const inside = (n: number, r: number, c: number) => r >= 0 && c >= 0 && r < n && c < n;

export const NO_PATH = 999;

/** Fewest steps from `from` to `row`, ignoring the other piece (breadth-first search). */
export function dist(n: number, ws: WallSet, from: Pos, row: number): number {
  return path(n, ws, from, row)?.length ?? NO_PATH;
}

/** A shortest list of squares from `from` (not included) to `row`, or null if there is none. */
export function path(n: number, ws: WallSet, from: Pos, row: number): Pos[] | null {
  if (from[0] === row) return [];
  const prev = new Int16Array(n * n).fill(-1);
  const start = from[0] * n + from[1];
  prev[start] = start;
  const q = [start];
  for (let h = 0; h < q.length; h++) {
    const cur = q[h];
    const r = Math.floor(cur / n);
    const c = cur % n;
    for (const [dr, dc] of STEPS) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inside(n, nr, nc) || blocked(ws, r, c, dr, dc)) continue;
      const k = nr * n + nc;
      if (prev[k] !== -1) continue;
      prev[k] = cur;
      if (nr === row) {
        const out: Pos[] = [];
        for (let x = k; x !== start; x = prev[x]) out.push([Math.floor(x / n), x % n]);
        return out.reverse();
      }
      q.push(k);
    }
  }
  return null;
}

/** Squares `me` can move to: one step, a hop over the other piece, or a diagonal hop. */
export function movesFrom(n: number, ws: WallSet, me: Pos, them: Pos): Pos[] {
  const out: Pos[] = [];
  for (const [dr, dc] of STEPS) {
    const r = me[0] + dr;
    const c = me[1] + dc;
    if (!inside(n, r, c) || blocked(ws, me[0], me[1], dr, dc)) continue;
    if (r === them[0] && c === them[1]) {
      const jr = r + dr;
      const jc = c + dc;
      if (inside(n, jr, jc) && !blocked(ws, r, c, dr, dc)) out.push([jr, jc]);
      else {
        for (const [sr, sc] of dr ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]]) {
          const nr = r + sr;
          const nc = c + sc;
          if (inside(n, nr, nc) && !blocked(ws, r, c, sr, sc) && !(nr === me[0] && nc === me[1])) out.push([nr, nc]);
        }
      }
    } else out.push([r, c]);
  }
  return out;
}

export function legalMoves(g: Game, side: Side = g.turn): Pos[] {
  return movesFrom(g.n, wallSet(g.walls), g.pos[side], g.pos[other(side)]);
}

export type WallProblem = '' | 'A wall is already there' | 'That overlaps another wall' | 'That would close every path' | 'Off the board';

/** Why `w` can't go on the board, or '' when it can. */
export function wallProblem(g: Pick<Game, 'n' | 'walls' | 'pos'>, w: Wall, ws: WallSet = wallSet(g.walls)): WallProblem {
  const [r, c, o] = w;
  if (r < 0 || c < 0 || r > g.n - 2 || c > g.n - 2 || (o !== 'h' && o !== 'v')) return 'Off the board';
  if (hasWall(ws, r, c, o) || hasWall(ws, r, c, o === 'h' ? 'v' : 'h')) return 'A wall is already there';
  if (o === 'h' && (hasWall(ws, r, c - 1, 'h') || hasWall(ws, r, c + 1, 'h'))) return 'That overlaps another wall';
  if (o === 'v' && (hasWall(ws, r - 1, c, 'v') || hasWall(ws, r + 1, c, 'v'))) return 'That overlaps another wall';
  const nw = new Set(ws);
  nw.add(key(r, c, o));
  if (dist(g.n, nw, g.pos.a, goalRow(g.n, 'a')) >= NO_PATH || dist(g.n, nw, g.pos.b, goalRow(g.n, 'b')) >= NO_PATH) {
    return 'That would close every path';
  }
  return '';
}

/** Every wall that could be placed now. */
export function validWalls(g: Game): Wall[] {
  const ws = wallSet(g.walls);
  const out: Wall[] = [];
  for (let r = 0; r < g.n - 1; r++)
    for (let c = 0; c < g.n - 1; c++)
      for (const o of ['h', 'v'] as Orient[]) {
        const w: Wall = [r, c, o];
        if (!wallProblem(g, w, ws)) out.push(w);
      }
  return out;
}

// ------------------------------------------------------------------ turns

export type Action = { kind: 'move'; to: Pos } | { kind: 'wall'; wall: Wall };
export type ActionError = 'over' | 'not-your-turn' | 'bad-move' | 'no-walls' | Exclude<WallProblem, ''>;

/** Apply one turn. Returns the new game, or the reason it isn't allowed. */
export function play(g: Game, side: Side, a: Action): Game | ActionError {
  if (g.winner) return 'over';
  if (g.turn !== side) return 'not-your-turn';
  if (a.kind === 'move') {
    if (!legalMoves(g, side).some((m) => m[0] === a.to[0] && m[1] === a.to[1])) return 'bad-move';
    const pos = { ...g.pos, [side]: [a.to[0], a.to[1]] as Pos };
    const won = pos[side][0] === goalRow(g.n, side);
    return {
      ...g,
      pos,
      turns: { ...g.turns, [side]: g.turns[side] + 1 },
      turn: won ? g.turn : other(side),
      winner: won ? side : null,
      last: { side, kind: 'move' },
    };
  }
  if (g.left[side] <= 0) return 'no-walls';
  const p = wallProblem(g, a.wall);
  if (p) return p;
  return {
    ...g,
    walls: [...g.walls, [a.wall[0], a.wall[1], a.wall[2]]],
    left: { ...g.left, [side]: g.left[side] - 1 },
    turns: { ...g.turns, [side]: g.turns[side] + 1 },
    turn: other(side),
    last: { side, kind: 'wall' },
  };
}

export const isError = (x: Game | ActionError): x is ActionError => typeof x === 'string';

/** Steps `side` still needs (ignoring the other piece). */
export function stepsLeft(g: Game, side: Side): number {
  return dist(g.n, wallSet(g.walls), g.pos[side], goalRow(g.n, side));
}

/** The wall picked by tapping square (r, c) in wall mode: it drops below/right of it. */
export function wallAt(n: number, r: number, c: number, o: Orient): Wall {
  return [Math.min(r, n - 2), Math.min(c, n - 2), o];
}
