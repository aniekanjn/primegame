import { describe, expect, it } from 'vitest';
import { GAMES, findGame } from './registry';
import { emptyScores } from '../app/store/store';

describe('registry (brief §11.1)', () => {
  it('has unique ids', () => {
    const ids = GAMES.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('every game has exactly 3 score tiles and the fields the shell needs', () => {
    for (const g of GAMES) {
      expect(g.scoreTiles(emptyScores())).toHaveLength(3);
      expect(g.name && g.tagline && g.shortTagline && g.cardLabel).toBeTruthy();
      expect(typeof g.routes).toBe('object');
    }
  });
  it('Guessing is in, named Guessing, and shows its best guess', () => {
    const g = findGame('guessing')!;
    expect(g.name).toBe('Guessing');
    expect(g.online).toBe(true);
    expect(g.scoreTiles({ ...emptyScores(), won: 9, played: 14, best: 1 })).toEqual([
      { value: '9', label: 'Won' },
      { value: '14', label: 'Played' },
      { value: '1 try', label: 'Best guess' },
    ]);
    expect(g.scoreTiles(emptyScores())[2].value).toBe('–');
    expect(g.scoreTiles({ ...emptyScores(), best: 3 })[2].value).toBe('3 tries');
  });
  it('unknown games are not found', () => {
    expect(findGame('xo')).toBeUndefined();
  });
});
