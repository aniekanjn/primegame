import { describe, expect, it } from 'vitest';
import {
  BOARD_SIZES,
  NO_PATH,
  dist,
  goalRow,
  isError,
  legalMoves,
  newGame,
  play,
  stepsLeft,
  validWalls,
  wallProblem,
  wallSet,
  type Game,
  type Pos,
  type Wall,
} from './logic';
import { chooseAction, LEVELS, type Level } from './ai';

const sorted = (ps: Pos[]) => ps.map((p) => p.join(',')).sort();
const seeded = (seed: number) => () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
};
const at = (g: Game, a: Pos, b: Pos, walls: Wall[] = []): Game => ({ ...g, pos: { a, b }, walls });

describe('setup', () => {
  it('starts in the middle of the bottom and top rows with the right walls', () => {
    expect(newGame(7)).toMatchObject({ pos: { a: [6, 3], b: [0, 3] }, left: { a: 6, b: 6 }, turn: 'a', winner: null });
    expect(newGame(5).left).toEqual({ a: 4, b: 4 });
    expect(newGame(9)).toMatchObject({ pos: { a: [8, 4], b: [0, 4] }, left: { a: 10, b: 10 } });
  });
});

describe('moving', () => {
  it('moves one square up, down, left or right', () => {
    const g = at(newGame(7), [3, 3], [0, 0]);
    expect(sorted(legalMoves(g))).toEqual(sorted([[2, 3], [4, 3], [3, 2], [3, 4]]));
  });

  it('cannot cross a wall', () => {
    // h(2,2) lies below row 2 over columns 2 and 3: blocks (3,3) going up
    const g = at(newGame(7), [3, 3], [0, 0], [[2, 2, 'h']]);
    expect(sorted(legalMoves(g))).toEqual(sorted([[4, 3], [3, 2], [3, 4]]));
    // v(3,3) right of column 3 over rows 3 and 4: blocks going right
    const g2 = at(newGame(7), [3, 3], [0, 0], [[3, 3, 'v']]);
    expect(sorted(legalMoves(g2))).toEqual(sorted([[2, 3], [4, 3], [3, 2]]));
  });

  it('hops straight over the other piece', () => {
    const g = at(newGame(7), [3, 3], [2, 3]);
    expect(sorted(legalMoves(g))).toEqual(sorted([[1, 3], [4, 3], [3, 2], [3, 4]]));
  });

  it('hops diagonally when a wall is behind the other piece', () => {
    const g = at(newGame(7), [3, 3], [2, 3], [[1, 3, 'h']]);
    expect(sorted(legalMoves(g))).toEqual(sorted([[2, 2], [2, 4], [4, 3], [3, 2], [3, 4]]));
  });

  it('hops diagonally when the board edge is behind the other piece', () => {
    const g = at(newGame(7), [1, 3], [0, 3]);
    expect(sorted(legalMoves(g))).toEqual(sorted([[0, 2], [0, 4], [2, 3], [1, 2], [1, 4]]));
  });

  it('wins on reaching the far row, and refuses moves after', () => {
    let g = at(newGame(7), [1, 0], [5, 6]);
    const r = play(g, 'a', { kind: 'move', to: [0, 0] });
    expect(isError(r)).toBe(false);
    g = r as Game;
    expect(g.winner).toBe('a');
    expect(play(g, 'b', { kind: 'move', to: [6, 6] })).toBe('over');
  });

  it('refuses moves out of turn and illegal squares', () => {
    const g = newGame(7);
    expect(play(g, 'b', { kind: 'move', to: [1, 3] })).toBe('not-your-turn');
    expect(play(g, 'a', { kind: 'move', to: [4, 3] })).toBe('bad-move');
  });
});

describe('walls', () => {
  it('names the problem with a wall', () => {
    const g = at(newGame(7), [6, 3], [0, 3], [[2, 2, 'h']]);
    expect(wallProblem(g, [2, 2, 'h'])).toBe('A wall is already there');
    expect(wallProblem(g, [2, 2, 'v'])).toBe('A wall is already there'); // crossing
    expect(wallProblem(g, [2, 1, 'h'])).toBe('That overlaps another wall');
    expect(wallProblem(g, [2, 3, 'h'])).toBe('That overlaps another wall');
    expect(wallProblem(g, [2, 4, 'h'])).toBe('');
    const g2 = at(newGame(7), [6, 3], [0, 3], [[2, 2, 'v']]);
    expect(wallProblem(g2, [1, 2, 'v'])).toBe('That overlaps another wall');
    expect(wallProblem(g2, [3, 2, 'v'])).toBe('That overlaps another wall');
    expect(wallProblem(g2, [4, 2, 'v'])).toBe('');
  });

  it('never lets a wall close every path', () => {
    // a 5×5 row of walls under row 0 with one gap at the right
    const g = at(newGame(5), [4, 2], [2, 0], [
      [0, 0, 'h'],
      [0, 2, 'h'],
    ]);
    expect(wallProblem(g, [0, 3, 'v'])).toBe(''); // the gap is column 4: still open
    const g2 = { ...g, walls: [...g.walls, [0, 3, 'v'] as Wall] };
    expect(wallProblem(g2, [1, 3, 'h'])).toBe('That would close every path');
  });

  for (const n of BOARD_SIZES) {
    it(`random walls on ${n}×${n} always leave a way through for both`, () => {
      const rand = seeded(n * 7);
      for (let game = 0; game < 25; game++) {
        let g: Game = { ...newGame(n), left: { a: 99, b: 99 } };
        for (let i = 0; i < 40; i++) {
          const ws = validWalls(g);
          if (!ws.length) break;
          const w = ws[Math.floor(rand() * ws.length)];
          const next = play({ ...g, turn: g.turn }, g.turn, { kind: 'wall', wall: w });
          expect(isError(next)).toBe(false);
          g = next as Game;
          const set = wallSet(g.walls);
          expect(dist(n, set, g.pos.a, goalRow(n, 'a'))).toBeLessThan(NO_PATH);
          expect(dist(n, set, g.pos.b, goalRow(n, 'b'))).toBeLessThan(NO_PATH);
        }
        // and no two walls overlap or cross
        const keys = new Set<string>();
        for (const [r, c, o] of g.walls) {
          const cells = o === 'h' ? [`h${r},${c}`, `h${r},${c + 1}`] : [`v${r},${c}`, `v${r + 1},${c}`];
          for (const k of [...cells, `x${r},${c}`]) {
            expect(keys.has(k)).toBe(false);
            keys.add(k);
          }
        }
      }
    }, 30_000); // 25 games of 40 walls each
  }

  it('uses up walls and refuses when none are left', () => {
    let g: Game = { ...newGame(5), left: { a: 1, b: 4 } };
    g = play(g, 'a', { kind: 'wall', wall: [1, 1, 'h'] }) as Game;
    expect(g.left.a).toBe(0);
    expect(g.turn).toBe('b');
    g = play(g, 'b', { kind: 'move', to: [1, 2] }) as Game;
    expect(play(g, 'a', { kind: 'wall', wall: [3, 0, 'h'] })).toBe('no-walls');
  });
});

describe('computer', () => {
  function race(levelA: Level | 'path', levelB: Level, n: 5 | 7 | 9, seed: number) {
    const rand = seeded(seed);
    let g = newGame(n);
    for (let i = 0; i < 400 && !g.winner; i++) {
      const lv = g.turn === 'a' ? levelA : levelB;
      const a =
        lv === 'path'
          ? { kind: 'move' as const, to: legalMoves(g).sort((x, y) => stepsLeft({ ...g, pos: { ...g.pos, a: x } }, 'a') - stepsLeft({ ...g, pos: { ...g.pos, a: y } }, 'a'))[0] }
          : chooseAction(g, lv, rand);
      const next = play(g, g.turn, a);
      expect(isError(next), `${lv} made an illegal ${a.kind}`).toBe(false);
      g = next as Game;
    }
    return g;
  }

  for (const lv of LEVELS)
    for (const n of BOARD_SIZES) {
      it(`${lv} always plays legal turns and finishes on ${n}×${n}`, () => {
        const g = race(lv, lv, n, n * 31 + lv.length);
        expect(g.winner).not.toBeNull();
      }, 30_000); // whole games: slow machines need more than the 5 s default
    }

  it('easy drops a wall when you are one step from winning', () => {
    const g: Game = { ...at(newGame(7), [1, 3], [0, 0]), turn: 'b' };
    // b is the computer here: a is one step from row 0
    expect(chooseAction(g, 'easy', seeded(1)).kind).toBe('wall');
  });

  it('medium blocks when it is behind and you are close', () => {
    const g: Game = { ...at(newGame(7), [2, 3], [1, 3]), turn: 'b' };
    const a = chooseAction(g, 'medium', seeded(2));
    expect(a.kind).toBe('wall');
  });

  it('hard beats a straight runner on every board, and usually beats easy', () => {
    for (const n of BOARD_SIZES) expect(race('path', 'hard', n, 5).winner).toBe('b');
    let hardWins = 0;
    for (let s = 0; s < 6; s++) if (race('easy', 'hard', 7, 100 + s).winner === 'b') hardWins++;
    expect(hardWins).toBeGreaterThanOrEqual(5);
  });

  it('a straight runner can beat easy', () => {
    let wins = 0;
    for (let s = 0; s < 6; s++) if (race('path', 'easy', 7, 200 + s).winner === 'a') wins++;
    expect(wins).toBeGreaterThanOrEqual(4);
  });
});
