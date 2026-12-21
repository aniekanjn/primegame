// The computer player for Walls (WALLS_GAME_SPEC.md §1.2). Pure: pass `rand`
// to make it predictable in tests.
//
// Easy   follows its shortest path 70% of the time, otherwise any legal move;
//        drops a wall only when you are 1 step from winning.
// Medium the reference logic: when behind in the race it tries every wall and
//        scores (your path growth) − (its path growth); places the best one if
//        the score is ≥ 2 or you are ≤ 2 steps away; otherwise it moves.
// Hard   like Medium but places walls from a score of 1, keeps its last 2
//        walls until you are within 3 steps, and checks your best reply
//        (2-move look-ahead) before choosing.

import {
  NO_PATH,
  dist,
  goalRow,
  legalMoves,
  other,
  path,
  validWalls,
  wallSet,
  type Action,
  type Game,
  type Pos,
  type Side,
  type Wall,
  type WallSet,
} from './logic';

export type Level = 'easy' | 'medium' | 'hard';
export const LEVELS: Level[] = ['easy', 'medium', 'hard'];

const pick = <T,>(list: readonly T[], rand: () => number): T => list[Math.min(list.length - 1, Math.floor(rand() * list.length))];
const withWall = (ws: WallSet, [r, c, o]: Wall) => new Set(ws).add(`${r},${c},${o}`);

/** The move that follows the shortest path (ties broken at random). */
function bestMove(g: Game, me: Side, ws: WallSet, rand: () => number): Pos {
  const opts = legalMoves(g, me);
  const goal = goalRow(g.n, me);
  let best = opts[0];
  let bd = Infinity;
  for (const m of opts) {
    const d = (m[0] === goal ? 0 : dist(g.n, ws, m, goal)) + rand() * 0.5;
    if (d < bd) {
      bd = d;
      best = m;
    }
  }
  return best;
}

/** Best wall by (their growth) − (my growth). */
function bestWall(g: Game, me: Side, ws: WallSet): { wall: Wall | null; score: number } {
  const them = other(me);
  const dThem = dist(g.n, ws, g.pos[them], goalRow(g.n, them));
  const dMe = dist(g.n, ws, g.pos[me], goalRow(g.n, me));
  let wall: Wall | null = null;
  let score = 0;
  for (const w of validWalls(g)) {
    const nw = withWall(ws, w);
    const s = dist(g.n, nw, g.pos[them], goalRow(g.n, them)) - dThem - (dist(g.n, nw, g.pos[me], goalRow(g.n, me)) - dMe);
    if (s > score) {
      score = s;
      wall = w;
    }
  }
  return { wall, score };
}

export function chooseAction(g: Game, level: Level, rand: () => number = Math.random): Action {
  const me = g.turn;
  const them = other(me);
  const ws = wallSet(g.walls);
  const dThem = dist(g.n, ws, g.pos[them], goalRow(g.n, them));
  const dMe = dist(g.n, ws, g.pos[me], goalRow(g.n, me));
  const canWall = g.left[me] > 0;

  if (level === 'easy') {
    if (canWall && dThem <= 1) {
      const { wall } = bestWall(g, me, ws);
      if (wall) return { kind: 'wall', wall };
    }
    if (rand() < 0.7) return { kind: 'move', to: bestMove(g, me, ws, rand) };
    return { kind: 'move', to: pick(legalMoves(g, me), rand) };
  }

  if (level === 'medium') {
    if (canWall && dMe > dThem) {
      const { wall, score } = bestWall(g, me, ws);
      if (wall && (score >= 2 || dThem <= 2)) return { kind: 'wall', wall };
    }
    return { kind: 'move', to: bestMove(g, me, ws, rand) };
  }

  return hardAction(g, me, ws, dMe, dThem, rand);
}

// ------------------------------------------------------------------ hard

/** Race margin for `me`: positive is good. A finished race counts big. */
function margin(g: Game, me: Side, pos: Record<Side, Pos>, ws: WallSet, toMove: Side): number {
  const them = other(me);
  if (pos[me][0] === goalRow(g.n, me)) return 1000;
  if (pos[them][0] === goalRow(g.n, them)) return -1000;
  const a = dist(g.n, ws, pos[me], goalRow(g.n, me));
  const b = dist(g.n, ws, pos[them], goalRow(g.n, them));
  if (a >= NO_PATH || b >= NO_PATH) return -1000;
  // the side to move is effectively half a step ahead
  return b - a + (toMove === me ? 0.5 : -0.5);
}

/** Walls that would lengthen `who`'s shortest path: those touching its next few steps. */
function blockingWalls(g: Game, who: Side, pos: Record<Side, Pos>, ws: WallSet, wallsNow: Wall[]): Wall[] {
  const p = path(g.n, ws, pos[who], goalRow(g.n, who));
  if (!p) return [];
  const steps = [pos[who], ...p].slice(0, 6);
  const near = new Set<string>();
  for (let i = 0; i + 1 < steps.length; i++) {
    const [r1, c1] = steps[i];
    const [r2, c2] = steps[i + 1];
    if (r1 !== r2) {
      const r = Math.min(r1, r2);
      near.add(`${r},${c1},h`).add(`${r},${c1 - 1},h`);
    } else {
      const c = Math.min(c1, c2);
      near.add(`${r1},${c},v`).add(`${r1 - 1},${c},v`);
    }
  }
  return wallsNow.filter(([r, c, o]) => near.has(`${r},${c},${o}`));
}

function hardAction(g: Game, me: Side, ws: WallSet, dMe: number, dThem: number, rand: () => number): Action {
  const them = other(me);
  const all = validWalls(g);
  // candidate actions: every move, plus walls that pass the Hard rules
  const cands: Action[] = legalMoves(g, me).map((to) => ({ kind: 'move', to }));
  const keepBack = g.left[me] <= 2 && dThem > 3;
  if (g.left[me] > 0 && !keepBack && (dMe >= dThem || dThem <= 3)) {
    for (const w of all) {
      const nw = withWall(ws, w);
      const s = dist(g.n, nw, g.pos[them], goalRow(g.n, them)) - dThem - (dist(g.n, nw, g.pos[me], goalRow(g.n, me)) - dMe);
      if (s >= 1) cands.push({ kind: 'wall', wall: w });
    }
  }

  let best: Action = cands[0];
  let bestScore = -Infinity;
  for (const a of cands) {
    const pos = a.kind === 'move' ? { ...g.pos, [me]: a.to } : g.pos;
    const nws = a.kind === 'wall' ? withWall(ws, a.wall) : ws;
    // what the action gains now, then what is left after their best reply
    const now = margin(g, me, pos, nws, them);
    let worst: number;
    if (pos[me][0] === goalRow(g.n, me)) worst = 1000;
    else {
      // their best reply: a move along their path, or a wall in our way
      const after: Game = { ...g, pos, walls: a.kind === 'wall' ? [...g.walls, a.wall] : g.walls, left: { ...g.left, [me]: g.left[me] - (a.kind === 'wall' ? 1 : 0) }, turn: them };
      worst = Infinity;
      for (const to of legalMoves(after, them)) {
        worst = Math.min(worst, margin(g, me, { ...pos, [them]: to }, nws, me));
      }
      if (after.left[them] > 0) {
        const theirWalls = blockingWalls(after, me, pos, nws, validWalls(after));
        for (const w of theirWalls) worst = Math.min(worst, margin(g, me, pos, withWall(nws, w), me));
      }
    }
    // a small nudge so equal plans prefer moving over spending walls, plus jitter
    const score = now + 0.5 * worst - (a.kind === 'wall' ? 0.1 : 0) + rand() * 0.05;
    if (score > bestScore) {
      bestScore = score;
      best = a;
    }
  }
  return best;
}
