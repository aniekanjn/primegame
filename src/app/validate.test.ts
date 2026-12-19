import { describe, expect, it } from 'vitest';
import { applyCodeInput, cleanCodeChars, normalizeCode, validateName } from './validate';

describe('name validation (brief §11.6)', () => {
  it('trims, rejects empty, digits and long names', () => {
    expect(validateName('  Ada ')).toEqual({ ok: true, name: 'Ada' });
    expect(validateName('   ')).toEqual({ ok: false, error: 'empty' });
    expect(validateName('Ada123')).toEqual({ ok: false, error: 'invalid' });
    expect(validateName('a'.repeat(21))).toEqual({ ok: false, error: 'invalid' });
    expect(validateName('a'.repeat(20)).ok).toBe(true);
    expect(validateName('Mary  Jane').ok && validateName('Mary  Jane')).toEqual({ ok: true, name: 'Mary Jane' });
  });
});

describe('code input (brief §11.7)', () => {
  const empty = ['', '', '', ''];
  it('uppercases lowercase letters', () => {
    expect(applyCodeInput(empty, 0, 'x')).toEqual({ boxes: ['X', '', '', ''], focus: 1 });
  });
  it('rejects 0, O, 1, I, L and symbols', () => {
    for (const bad of ['0', 'O', 'o', '1', 'I', 'i', 'L', 'l', '#', ' ', '-']) {
      expect(applyCodeInput(empty, 0, bad).boxes).toEqual(empty);
    }
    expect(cleanCodeChars('a0b1c-d')).toBe('ABCD');
  });
  it('pasting x4n8 fills all four boxes from any box', () => {
    expect(applyCodeInput(empty, 0, 'x4n8')).toEqual({ boxes: ['X', '4', 'N', '8'], focus: 3 });
    expect(applyCodeInput(['A', 'B', '', ''], 2, ' x4n8 ')).toEqual({ boxes: ['X', '4', 'N', '8'], focus: 3 });
  });
  it('typing moves to the next box', () => {
    expect(applyCodeInput(['X', '', '', ''], 1, '4')).toEqual({ boxes: ['X', '4', '', ''], focus: 2 });
    expect(applyCodeInput(['X', '4', 'N', ''], 3, '8')).toEqual({ boxes: ['X', '4', 'N', '8'], focus: 3 });
  });
  it('normalizeCode', () => {
    expect(normalizeCode(' k7p-2 ')).toBe('K7P2');
    expect(normalizeCode('x4n8zz')).toBe('X4N8');
  });
});
