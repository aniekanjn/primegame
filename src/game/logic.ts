export type LevelId = 'easy' | 'medium' | 'hard';

export interface Level {
  id: LevelId;
  name: string;
  min: number;
  max: number;
  tries: number;
  maxDigits: number;
}

export const LEVELS: Record<LevelId, Level> = {
  easy: { id: 'easy', name: 'Easy', min: 1, max: 10, tries: 3, maxDigits: 2 },
  medium: { id: 'medium', name: 'Medium', min: 1, max: 50, tries: 5, maxDigits: 2 },
  hard: { id: 'hard', name: 'Hard', min: 1, max: 100, tries: 7, maxDigits: 3 },
};

export const LEVEL_IDS: LevelId[] = ['easy', 'medium', 'hard'];

export type GuessResult = 'low' | 'high' | 'correct';

export interface Round {
  level: Level;
  secret: number;
  guesses: { value: number; result: GuessResult }[];
  status: 'playing' | 'won' | 'lost';
}

export type GuessError = 'empty' | 'out_of_range' | 'repeat';

export function randomInt(min: number, max: number, rand: () => number = Math.random): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

export function newRound(level: Level, rand: () => number = Math.random): Round {
  return { level, secret: randomInt(level.min, level.max, rand), guesses: [], status: 'playing' };
}

export function triesLeft(r: Round): number {
  return r.level.tries - r.guesses.length;
}

export function pressDigit(input: string, d: string, level: Level): string {
  if (!/^[0-9]$/.test(d)) return input;
  if (input.length >= level.maxDigits) return input;
  if (input === '' && d === '0') return input;
  return input + d;
}

export function pressDelete(input: string): string {
  return input.slice(0, -1);
}

/** Shared by single player and challenge mode. */
export function validateValue(
  input: string,
  level: Level,
  previous: number[],
): GuessError | null {
  const n = parseInt(input, 10);
  if (input.trim() === '' || Number.isNaN(n)) return 'empty';
  if (n < level.min || n > level.max) return 'out_of_range';
  if (previous.includes(n)) return 'repeat';
  return null;
}

export function validate(input: string, r: Round): GuessError | null {
  return validateValue(input, r.level, r.guesses.map((g) => g.value));
}

export function compare(value: number, secret: number): GuessResult {
  if (value < secret) return 'low';
  if (value > secret) return 'high';
  return 'correct';
}

export function submitGuess(r: Round, value: number): Round {
  const result = compare(value, r.secret);
  const guesses = [...r.guesses, { value, result }];
  const next: Round = { ...r, guesses };
  if (result === 'correct') next.status = 'won';
  else if (triesLeft(next) <= 0) next.status = 'lost';
  else next.status = 'playing';
  return next;
}

const NAME_RE = /^[\p{L}\p{M}' \-’]+$/u;

export function validateName(
  raw: string,
): { ok: true; name: string } | { ok: false; error: 'empty' | 'invalid' } {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (name.length === 0) return { ok: false, error: 'empty' };
  if (name.length > 20 || !NAME_RE.test(name)) return { ok: false, error: 'invalid' };
  return { ok: true, name };
}

// ---------- Friend mode helpers ----------

export const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export function makeRoomCode(rand: () => number = Math.random): string {
  let s = '';
  for (let i = 0; i < 4; i++) s += CODE_ALPHABET[Math.floor(rand() * CODE_ALPHABET.length)];
  return s;
}

export function normalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
}

export interface DuelPlayerResult {
  found: boolean;
  tries: number;
  /** milliseconds from round start to the correct guess */
  timeMs?: number;
}

/** Returns 'a', 'b' or 'draw'. */
export function decideWinner(a: DuelPlayerResult, b: DuelPlayerResult): 'a' | 'b' | 'draw' {
  if (a.found && !b.found) return 'a';
  if (b.found && !a.found) return 'b';
  if (!a.found && !b.found) return 'draw';
  if (a.tries !== b.tries) return a.tries < b.tries ? 'a' : 'b';
  const ta = a.timeMs ?? Infinity;
  const tb = b.timeMs ?? Infinity;
  if (ta === tb) return 'draw';
  return ta < tb ? 'a' : 'b';
}

export function triesWord(n: number): string {
  return n === 1 ? '1 try' : `${n} tries`;
}
