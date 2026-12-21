import { describe, expect, it } from 'vitest';
import { GAMES, GAME_IDS, findGame } from './registry';

describe('game registry', () => {
  it('lists Guessing then XO', () => {
    expect(GAME_IDS).toEqual(['guessing', 'xo']);
    expect(GAMES.map((g) => g.name)).toEqual(['Guessing', 'XO']);
  });
  it('finds games by id and ignores unknown ones', () => {
    expect(findGame('xo')?.path).toBe('/play/xo');
    expect(findGame('chess')).toBeUndefined();
    expect(findGame(undefined)).toBeUndefined();
  });
});
