// A play session (spec §6.4): vs computer, from opening a game until Home;
// online, one room. finishRound adds each finished round here. Back on Home,
// a session with at least one finished round becomes the game card.
import type { Round } from './finish';

export type RoundResult = 'win' | 'loss' | 'draw';
export interface SessionRound {
  result: RoundResult;
  points: number;
  /** Guessing: tries (found rounds). Walls: walls you placed. */
  stat?: number;
}
export interface Session {
  id: string;
  key: string;
  game: string;
  mode: 'computer' | 'solo' | 'friend';
  level?: string;
  opponent: { username: string; avatar: number } | 'cpu';
  room?: string;
  startedAt: string;
  rounds: SessionRound[];
  /** Vs computer: left in the middle of a round (it didn't count). */
  unfinished?: boolean;
  /** Online: left in the middle of a round (the friend wins that round, and the game). */
  leftEarly?: boolean;
  /** The friend left. */
  friendLeft?: boolean;
  /** ...in the middle of a round: you win the game. (Between rounds the score decides.) */
  friendLeftMid?: boolean;
}

const KEY = 'pg:session';
const PENDING = 'pg:session-card';

function load(k: string): Session | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(k) || 'null');
    return s && Array.isArray(s.rounds) ? s : null;
  } catch {
    return null;
  }
}
function save(k: string, s: Session | null) {
  try {
    if (s) sessionStorage.setItem(k, JSON.stringify(s));
    else sessionStorage.removeItem(k);
  } catch {
    /* private mode */
  }
}

export function currentSession(): Session | null {
  return load(KEY);
}

/** Called by finishRound. Two players on one phone have no card. */
export function noteRound(r: Round, points: number) {
  if (r.mode === 'phone') return;
  const mode = r.mode === 'friend' ? 'friend' : r.mode === 'solo' ? 'solo' : 'computer';
  const key = `${r.game}|${mode}|${r.room ?? ''}`;
  let s = load(KEY);
  if (!s || s.key !== key) {
    // a different game without passing Home: keep the old one for the card
    if (s && s.rounds.length && !load(PENDING)) save(PENDING, s);
    s = {
      id: Math.random().toString(36).slice(2, 10),
      key,
      game: r.game,
      mode,
      level: r.level,
      opponent: mode === 'friend' ? { username: r.opponentName ?? 'friend', avatar: r.opponentAvatar ?? 0 } : 'cpu',
      room: r.room,
      startedAt: new Date().toISOString(),
      rounds: [],
    };
  }
  if (r.level) s.level = r.level;
  if (mode === 'friend' && r.opponentName) s.opponent = { username: r.opponentName, avatar: r.opponentAvatar ?? 0 };
  const stat = r.stat ??
    (r.game === 'guessing' ? (r.result === 'win' ? r.tries : undefined) : undefined);
  s.rounds.push({ result: r.result === 'lose' ? 'loss' : r.result, points, stat });
  s.unfinished = false;
  save(KEY, s);
}

/** Leaving a game in the middle of a round (vs computer): that round didn't count. */
export function markUnfinished() {
  const s = load(KEY);
  if (s) save(KEY, { ...s, unfinished: true });
}

/**
 * Leaving an online room in the middle of a round: the friend wins that round
 * (it goes on the score, the same as on the friend's phone) and the game. The
 * session exists even with no finished round (the card says how it went).
 */
export function markLeftEarly(game: string, room: string, friend: { username: string; avatar: number }) {
  const key = `${game}|friend|${room}`;
  let s = load(KEY);
  if (!s || s.key !== key) {
    s = { id: Math.random().toString(36).slice(2, 10), key, game, mode: 'friend', opponent: friend, room, startedAt: new Date().toISOString(), rounds: [] };
  }
  if (s.leftEarly) return;
  save(KEY, { ...s, opponent: friend, leftEarly: true, rounds: [...s.rounds, { result: 'loss', points: 0 }] });
}

/** The friend left the room. In the middle of a round, the game is yours. */
export function markFriendLeft(game: string, room: string, mid = true) {
  const s = load(KEY);
  if (s && s.key === `${game}|friend|${room}` && !s.friendLeft) save(KEY, { ...s, friendLeft: true, friendLeftMid: mid });
}

let lastTaken: { at: number; s: Session | null } = { at: 0, s: null };
/** Ends the session: the card to show on Home, if any. (A second call right after returns the same: React's dev double render.) */
export function takeCard(): Session | null {
  if (Date.now() - lastTaken.at < 800) return lastTaken.s;
  const s = takeCardNow();
  lastTaken = { at: Date.now(), s };
  return s;
}

function takeCardNow(): Session | null {
  const pending = load(PENDING);
  const s = load(KEY);
  save(PENDING, null);
  save(KEY, null);
  const pick = s && (s.rounds.length || s.leftEarly) ? s : pending && pending.rounds.length ? pending : null;
  return pick;
}

/** Ends the session without a card (e.g. it was only a pass-the-phone game). */
export function dropSession() {
  save(KEY, null);
}
