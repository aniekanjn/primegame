import { describe, expect, it } from 'vitest';
import {
  LEVELS, decideWinner, newRound, pressDelete, pressDigit, submitGuess, triesLeft, validate, type Round,
} from './logic';
import { CODE_ALPHABET, makeRoomCode, normalizeCode, validateName } from '../../app/validate';

const easy = LEVELS.easy;
const easyRound = (secret: number): Round => ({ level: easy, secret, guesses: [], status: 'playing' });

describe('logic', () => {
  it('1. newRound picks the full range', () => {
    expect(newRound(easy, () => 0).secret).toBe(1);
    expect(newRound(easy, () => 0.9999).secret).toBe(10);
  });

  it('2. win flow', () => {
    let r = easyRound(5);
    r = submitGuess(r, 3); expect(r.guesses[0].result).toBe('low');
    r = submitGuess(r, 7); expect(r.guesses[1].result).toBe('high');
    r = submitGuess(r, 5); expect(r.guesses[2].result).toBe('correct');
    expect(r.status).toBe('won');
    expect(triesLeft(r)).toBe(0);
  });

  it('3. lose flow', () => {
    let r = easyRound(5);
    r = submitGuess(r, 3); expect(r.status).toBe('playing');
    r = submitGuess(r, 7); expect(r.status).toBe('playing');
    r = submitGuess(r, 4); expect(r.status).toBe('lost');
  });

  it('4. validate', () => {
    expect(validate('', easyRound(5))).toBe('empty');
    expect(validate('14', easyRound(5))).toBe('out_of_range');
    expect(validate('0', easyRound(5))).toBe('out_of_range');
    expect(validate('3', submitGuess(easyRound(5), 3))).toBe('repeat');
    expect(validate('3', easyRound(5))).toBeNull();
  });

  it('5. keypad', () => {
    expect(pressDigit('', '0', easy)).toBe('');
    expect(pressDigit('14', '5', easy)).toBe('14');
    expect(pressDigit('10', '0', LEVELS.hard)).toBe('100');
    expect(pressDigit('1', 'e', easy)).toBe('1');
    expect(pressDelete('14')).toBe('1');
    expect(pressDelete('')).toBe('');
  });

  it('6. invalid guesses never change tries', () => {
    const r = easyRound(5);
    for (const input of ['', '14', '0']) {
      expect(validate(input, r)).not.toBeNull();
    }
    expect(r.guesses.length).toBe(0);
    expect(triesLeft(r)).toBe(3);
  });

  it('7. secret ranges', () => {
    for (let i = 0; i < 1000; i++) {
      const m = newRound(LEVELS.medium).secret;
      const h = newRound(LEVELS.hard).secret;
      expect(m).toBeGreaterThanOrEqual(1); expect(m).toBeLessThanOrEqual(50);
      expect(h).toBeGreaterThanOrEqual(1); expect(h).toBeLessThanOrEqual(100);
      expect(Number.isInteger(m) && Number.isInteger(h)).toBe(true);
    }
  });

  it('8. validateName', () => {
    expect(validateName('  Ada ')).toEqual({ ok: true, name: 'Ada' });
    expect(validateName('')).toEqual({ ok: false, error: 'empty' });
    expect(validateName('a'.repeat(21))).toEqual({ ok: false, error: 'invalid' });
    expect(validateName('Ada2')).toEqual({ ok: false, error: 'invalid' });
    expect(validateName("Zoë O'Neil-Smith").ok).toBe(true);
  });

  it('9. room codes', () => {
    for (let i = 0; i < 500; i++) {
      const c = makeRoomCode();
      expect(c).toHaveLength(4);
      expect(/[01OIL]/.test(c)).toBe(false);
      for (const ch of c) expect(CODE_ALPHABET).toContain(ch);
    }
    expect(normalizeCode(' k7p-2 ')).toBe('K7P2');
  });

  it('10. winner rule', () => {
    expect(decideWinner({ found: true, tries: 2 }, { found: true, tries: 3 })).toBe('a');
    expect(decideWinner({ found: true, tries: 2, timeMs: 40000 }, { found: true, tries: 2, timeMs: 31000 })).toBe('b');
    expect(decideWinner({ found: false, tries: 3 }, { found: false, tries: 3 })).toBe('draw');
    expect(decideWinner({ found: false, tries: 3 }, { found: true, tries: 3 })).toBe('b');
  });
});
