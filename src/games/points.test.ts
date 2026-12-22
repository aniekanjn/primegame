import { describe, expect, it } from 'vitest';
import { pointsFor, streakPoints, type PlayFacts } from './points';

const P = (p: Partial<PlayFacts> & Pick<PlayFacts, 'game' | 'result'>) => pointsFor({ mode: 'computer', ...p });

describe('points (spec Part 5 §2)', () => {
  it('Guessing: 10 / 20 / 30 a win, +5 a try not used, 2 for out of tries', () => {
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'easy', triesLeft: 0 })).toBe(10);
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'medium', triesLeft: 0 })).toBe(20);
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'hard', triesLeft: 0 })).toBe(30);
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'hard', triesLeft: 4 })).toBe(50);
    expect(P({ game: 'guessing', mode: 'solo', result: 'lose', level: 'hard' })).toBe(2);
  });
  it('XO: 10 / 20 a win, 15 for a draw with Hard, 5 any other draw, 1 a loss', () => {
    expect(P({ game: 'xo', result: 'win', level: 'easy' })).toBe(10);
    expect(P({ game: 'xo', result: 'win', level: 'medium' })).toBe(20);
    expect(P({ game: 'xo', result: 'draw', level: 'hard' })).toBe(15);
    expect(P({ game: 'xo', result: 'draw', level: 'easy' })).toBe(5);
    expect(P({ game: 'xo', result: 'lose', level: 'hard' })).toBe(1);
  });
  it('Walls: 15 / 30 / 45 a win, +3 a wall not used, +10 under 15 moves, 2 a loss', () => {
    expect(P({ game: 'walls', result: 'win', level: 'easy', wallsLeft: 0, moves: 20 })).toBe(15);
    expect(P({ game: 'walls', result: 'win', level: 'medium', wallsLeft: 0, moves: 20 })).toBe(30);
    expect(P({ game: 'walls', result: 'win', level: 'hard', wallsLeft: 0, moves: 20 })).toBe(45);
    expect(P({ game: 'walls', result: 'win', level: 'easy', wallsLeft: 2, moves: 20 })).toBe(21);
    expect(P({ game: 'walls', result: 'win', level: 'easy', wallsLeft: 0, moves: 14 })).toBe(25);
    expect(P({ game: 'walls', result: 'win', level: 'easy', wallsLeft: 0, moves: 15 })).toBe(15);
    expect(P({ game: 'walls', result: 'lose', level: 'hard', wallsLeft: 6, moves: 9 })).toBe(2);
  });
  it('online with a friend: 25 / 35 a win plus try and wall bonuses, 8 a draw, 2 a loss', () => {
    expect(P({ game: 'guessing', mode: 'friend', result: 'win', level: 'hard', triesLeft: 2 })).toBe(35);
    expect(P({ game: 'xo', mode: 'friend', result: 'win' })).toBe(25);
    expect(P({ game: 'walls', mode: 'friend', result: 'win', wallsLeft: 4, moves: 10 })).toBe(47);
    expect(P({ game: 'xo', mode: 'friend', result: 'draw' })).toBe(8);
    expect(P({ game: 'walls', mode: 'friend', result: 'lose' })).toBe(2);
    expect(P({ game: 'guessing', mode: 'friend', result: 'draw' })).toBe(8);
  });
  it('two players on one phone: 0 whatever happens', () => {
    expect(P({ game: 'xo', mode: 'phone', result: 'win', level: 'medium' })).toBe(0);
    expect(P({ game: 'walls', mode: 'phone', result: 'win', wallsLeft: 6, moves: 8 })).toBe(0);
  });
  it('the spec examples', () => {
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'medium', triesLeft: 1 })).toBe(25); // found in 4 of 5
    expect(P({ game: 'walls', result: 'win', level: 'medium', moves: 12, wallsLeft: 5 })).toBe(55);
    expect(P({ game: 'xo', result: 'draw', level: 'medium' })).toBe(5);
  });
  it('unknown games and bad numbers give nothing extra', () => {
    expect(P({ game: 'chess', result: 'win' })).toBe(0);
    expect(P({ game: 'guessing', mode: 'solo', result: 'win', level: 'easy', triesLeft: -3 })).toBe(10);
  });
});

describe('daily streak points', () => {
  it('Day N gives 5 × N, 50 a day from Day 10, bonuses on Days 7 and 30', () => {
    expect(streakPoints(1)).toEqual({ points: 5, bonus: 0 });
    expect(streakPoints(5)).toEqual({ points: 25, bonus: 0 });
    expect(streakPoints(7)).toEqual({ points: 35, bonus: 50 });
    expect(streakPoints(10)).toEqual({ points: 50, bonus: 0 });
    expect(streakPoints(30)).toEqual({ points: 50, bonus: 300 });
    expect(streakPoints(31)).toEqual({ points: 50, bonus: 0 });
  });
});
