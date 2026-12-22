/**
 * Points: the one source of truth (spec Part 5 §2).
 *
 * supabase/schema.sql has the same rules in points_for(...). The server works
 * out the points it stores, so nobody can send their own score; this copy is
 * for the phone (win badges, Recent games, the points pill) and must agree.
 */

export type PointsGame = 'guessing' | 'xo' | 'walls';
export type PointsMode = 'solo' | 'computer' | 'friend' | 'phone';
export type PointsResult = 'win' | 'lose' | 'draw';

export interface PlayFacts {
  game: string;
  mode: PointsMode;
  result: PointsResult;
  /** easy | medium | hard (Guessing's "Normal" is medium). */
  level?: string;
  /** Guessing: tries not used in a win. */
  triesLeft?: number;
  /** Walls: walls not used in a win. */
  wallsLeft?: number;
  /** Walls: moves the player made. */
  moves?: number;
}

const LEVEL_WIN: Record<PointsGame, Record<string, number>> = {
  guessing: { easy: 10, medium: 20, hard: 30 },
  xo: { easy: 10, medium: 20, hard: 30 }, // Hard never loses, so a Hard win cannot happen; 30 keeps the ladder.
  walls: { easy: 15, medium: 30, hard: 45 },
};

const n = (v: number | undefined) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

export function pointsFor(p: PlayFacts): number {
  const game = p.game as PointsGame;
  if (!(game in LEVEL_WIN)) return 0;
  // Two players on one phone can't be checked.
  if (p.mode === 'phone') return 0;

  const tryBonus = game === 'guessing' ? 5 * n(p.triesLeft) : 0;
  const wallBonus = game === 'walls' ? 3 * n(p.wallsLeft) : 0;

  if (p.mode === 'friend') {
    if (p.result === 'win') return (game === 'walls' ? 35 : 25) + tryBonus + wallBonus;
    return p.result === 'draw' ? 8 : 2;
  }

  const level = p.level === 'easy' || p.level === 'medium' || p.level === 'hard' ? p.level : 'easy';
  if (p.result === 'win') {
    const fast = game === 'walls' && n(p.moves) > 0 && n(p.moves) < 15 ? 10 : 0;
    return LEVEL_WIN[game][level] + tryBonus + wallBonus + fast;
  }
  if (p.result === 'draw') {
    if (game === 'xo') return level === 'hard' ? 15 : 5;
    return 5;
  }
  // A loss.
  return game === 'xo' ? 1 : 2;
}

/** Daily streak: Day N gives 5 × N (50 a day from Day 10), +50 on Day 7, +300 on Day 30. */
export function streakPoints(day: number): { points: number; bonus: number } {
  const d = Math.max(1, Math.floor(day));
  const points = Math.min(5 * d, 50);
  const bonus = d === 7 ? 50 : d === 30 ? 300 : 0;
  return { points, bonus };
}

/** Points cap per player per hour, on the phone and the server alike. */
export const HOURLY_CAP = 300;
