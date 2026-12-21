// Everything the app saves, in one localStorage key: playbox:v1.
// Pure functions (easy to test) plus a tiny live store with React hooks.

import { useSyncExternalStore } from 'react';

export const STORAGE_KEY = 'playbox:v1';
const OLD_PRIME_KEY = 'prime:v1';
const OLD_XO_KEY = 'xo:v1';

export type Result = 'win' | 'lose' | 'draw';
/** Text size: Default, Large, Larger. */
export type TextScale = 0 | 1 | 2;
export const TEXT_SCALES = [1, 1.13, 1.27];
export type StampId = 'first-win' | 'in-3-tries' | 'xo-3-row' | 'walls-3-left';
export const STAMP_IDS: StampId[] = ['first-win', 'in-3-tries', 'xo-3-row', 'walls-3-left'];

export interface GameScores {
  played: number;
  won: number;
  lost: number;
  draws: number;
  /** Game-defined. Guessing: fewest tries in a win. */
  best?: number;
  lastPlayedAt?: string;
  /** Wins in a row in this game. */
  streak?: number;
}

export interface SharedSettings {
  sound: boolean;
  vibration: boolean;
  animations: boolean;
  textScale: TextScale;
}

export interface GameData {
  settings: Record<string, unknown>;
  scores: GameScores;
}

export interface Data {
  version: 1;
  profile: { name: string | null; deviceId: string; avatar: number };
  settings: SharedSettings;
  games: Record<string, GameData>;
  streak: number;
  lastPlayedGameId: string | null;
  stamps: StampId[];
}

/** Minimal Storage interface so tests can pass a fake. */
export interface KV {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

// ---------------------------------------------------------------- helpers

export const emptyScores = (): GameScores => ({ played: 0, won: 0, lost: 0, draws: 0 });

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }
}

const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : d);
const bool = (v: unknown, d: boolean) => (typeof v === 'boolean' ? v : d);
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function defaults(): Data {
  return {
    version: 1,
    profile: { name: null, deviceId: newId(), avatar: 0 },
    settings: { sound: true, vibration: true, animations: !prefersReducedMotion(), textScale: 0 },
    games: {},
    streak: 0,
    lastPlayedGameId: null,
    stamps: [],
  };
}

function cleanScores(v: unknown): GameScores {
  const s = isObj(v) ? v : {};
  const out: GameScores = { played: num(s.played), won: num(s.won), lost: num(s.lost), draws: num(s.draws) };
  if (typeof s.best === 'number' && s.best > 0) out.best = Math.floor(s.best);
  if (typeof s.lastPlayedAt === 'string') out.lastPlayedAt = s.lastPlayedAt;
  if (num(s.streak) > 0) out.streak = num(s.streak);
  return out;
}

/** Reads saved data defensively: bad or missing fields fall back to defaults. */
export function parse(raw: unknown): Data {
  const d = defaults();
  if (!isObj(raw)) return d;
  const p = isObj(raw.profile) ? raw.profile : {};
  const s = isObj(raw.settings) ? raw.settings : {};
  const games: Record<string, GameData> = {};
  if (isObj(raw.games)) {
    for (const [id, g] of Object.entries(raw.games)) {
      if (!isObj(g)) continue;
      games[id] = { settings: isObj(g.settings) ? { ...g.settings } : {}, scores: cleanScores(g.scores) };
    }
  }
  return {
    version: 1,
    profile: {
      name: typeof p.name === 'string' && p.name.trim() ? p.name : null,
      deviceId: typeof p.deviceId === 'string' && p.deviceId.length > 10 ? p.deviceId : d.profile.deviceId,
      avatar: typeof p.avatar === 'number' && p.avatar >= 0 && p.avatar <= 5 ? Math.floor(p.avatar) : 0,
    },
    settings: {
      sound: bool(s.sound, d.settings.sound),
      vibration: bool(s.vibration, d.settings.vibration),
      animations: bool(s.animations, d.settings.animations),
      // Old saves had textSize: 'normal' | 'large'.
      textScale: s.textScale === 1 || s.textScale === 2 ? s.textScale : s.textSize === 'large' ? 1 : 0,
    },
    games,
    streak: num(raw.streak),
    lastPlayedGameId: typeof raw.lastPlayedGameId === 'string' ? raw.lastPlayedGameId : latestPlayed(games),
    stamps: Array.isArray(raw.stamps) ? STAMP_IDS.filter((x) => (raw.stamps as unknown[]).includes(x)) : [],
  };
}

export function gameData(d: Data, id: string): GameData {
  return d.games[id] ?? { settings: {}, scores: emptyScores() };
}

// ---------------------------------------------------------------- pure updates

function latestPlayed(games: Record<string, GameData>): string | null {
  let best: string | null = null;
  let at = '';
  for (const [id, g] of Object.entries(games)) {
    if (g.scores.lastPlayedAt && g.scores.lastPlayedAt > at) {
      at = g.scores.lastPlayedAt;
      best = id;
    }
  }
  return best;
}

/** best: lower is better (Guessing tries, Walls moves). wallsLeft: Walls walls unused in a win. */
export interface ResultExtra {
  best?: number;
  wallsLeft?: number;
}

/** Records one finished round. */
export function applyResult(d: Data, gameId: string, result: Result, extra?: ResultExtra, now = new Date()): Data {
  const g = gameData(d, gameId);
  const s = { ...g.scores };
  s.played += 1;
  if (result === 'win') s.won += 1;
  else if (result === 'lose') s.lost += 1;
  else s.draws += 1;
  if (result === 'win' && extra?.best != null && extra.best > 0 && (s.best == null || extra.best < s.best)) s.best = extra.best;
  s.lastPlayedAt = now.toISOString();
  s.streak = result === 'win' ? (s.streak ?? 0) + 1 : result === 'lose' ? 0 : (s.streak ?? 0);
  const streak = result === 'win' ? d.streak + 1 : result === 'lose' ? 0 : d.streak;
  const stamps = new Set(d.stamps);
  if (result === 'win') stamps.add('first-win');
  if (result === 'win' && gameId === 'guessing' && extra?.best != null && extra.best <= 3) stamps.add('in-3-tries');
  if (result === 'win' && gameId === 'xo' && s.streak >= 3) stamps.add('xo-3-row');
  if (result === 'win' && gameId === 'walls' && (extra?.wallsLeft ?? 0) >= 3) stamps.add('walls-3-left');
  return {
    ...d,
    streak,
    lastPlayedGameId: gameId,
    stamps: STAMP_IDS.filter((x) => stamps.has(x)),
    games: { ...d.games, [gameId]: { ...g, scores: s } },
  };
}

/** Marks a game as the last one played (Home shows its card with the lavender border). */
export function touchGame(d: Data, gameId: string): Data {
  return d.lastPlayedGameId === gameId ? d : { ...d, lastPlayedGameId: gameId };
}

export function totals(d: Data): { played: number; won: number; streak: number } {
  let played = 0;
  let won = 0;
  for (const g of Object.values(d.games)) {
    played += g.scores.played;
    won += g.scores.won;
  }
  return { played, won, streak: d.streak };
}

export function resetAllScores(d: Data): Data {
  const games: Record<string, GameData> = {};
  for (const [id, g] of Object.entries(d.games)) games[id] = { ...g, scores: emptyScores() };
  return { ...d, games, streak: 0 };
}

export function resetGameScores(d: Data, gameId: string): Data {
  const g = gameData(d, gameId);
  return { ...d, streak: 0, games: { ...d.games, [gameId]: { ...g, scores: emptyScores() } } };
}

export function setGameSettings(d: Data, gameId: string, patch: Record<string, unknown>): Data {
  const g = gameData(d, gameId);
  return { ...d, games: { ...d.games, [gameId]: { ...g, settings: { ...g.settings, ...patch } } } };
}

// ---------------------------------------------------------------- loading + moving old data

function readJSON(kv: KV, key: string): unknown {
  try {
    const raw = kv.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Loads playbox:v1. If the old single-game keys exist (prime:v1 from the
 * Prime app, which is now the Guessing game, and xo:v1), copies the name,
 * scores and game settings across once, then deletes the old keys.
 */
export function loadData(kv: KV): Data {
  const current = readJSON(kv, STORAGE_KEY);
  let d = current ? parse(current) : defaults();

  const prime = readJSON(kv, OLD_PRIME_KEY);
  const xo = readJSON(kv, OLD_XO_KEY);
  if (!prime && !xo) return d;

  const takeName = (n: unknown) => {
    if (!d.profile.name && typeof n === 'string' && n.trim()) d = { ...d, profile: { ...d.profile, name: n.trim() } };
  };

  if (isObj(prime)) {
    const player = isObj(prime.player) ? prime.player : null;
    takeName(player?.name);
    if (typeof prime.deviceId === 'string' && prime.deviceId.length > 10 && !current) {
      d = { ...d, profile: { ...d.profile, deviceId: prime.deviceId } };
    }
    const st = isObj(prime.stats) ? prime.stats : {};
    const played = num(st.played);
    const won = Math.min(num(st.wins), played);
    const bests = isObj(st.bestTries) ? Object.values(st.bestTries).filter((v): v is number => typeof v === 'number' && v > 0) : [];
    const g = gameData(d, 'guessing');
    const scores: GameScores = {
      played: g.scores.played + played,
      won: g.scores.won + won,
      lost: g.scores.lost + (played - won),
      draws: g.scores.draws,
    };
    const best = Math.min(...bests, g.scores.best ?? Infinity);
    if (Number.isFinite(best)) scores.best = best;
    const level = prime.levelId === 'medium' || prime.levelId === 'hard' ? prime.levelId : prime.levelId === 'easy' ? 'easy' : undefined;
    d = {
      ...d,
      games: { ...d.games, guessing: { settings: level ? { ...g.settings, level } : g.settings, scores } },
    };
    if (!current && isObj(prime.settings)) {
      const s = prime.settings;
      d = {
        ...d,
        settings: {
          ...d.settings,
          sound: bool(s.sound, d.settings.sound),
          vibration: bool(s.vibration, d.settings.vibration),
          animations: bool(s.animations, d.settings.animations),
          textScale: s.textSize === 'large' ? 1 : d.settings.textScale,
        },
      };
    }
  }

  if (isObj(xo)) {
    const player = isObj(xo.player) ? xo.player : isObj(xo.profile) ? xo.profile : null;
    takeName(player?.name ?? xo.name);
    const st = isObj(xo.stats) ? xo.stats : isObj(xo.scores) ? xo.scores : {};
    const g = gameData(d, 'xo');
    const won = num(st.wins ?? st.won);
    const lost = num(st.losses ?? st.lost);
    const draws = num(st.draws);
    const played = Math.max(num(st.played), won + lost + draws);
    const settings = { ...g.settings };
    if (typeof xo.level === 'string') settings.level = xo.level;
    if (isObj(xo.settings) && typeof xo.settings.level === 'string') settings.level = xo.settings.level;
    if (isObj(xo.settings) && typeof xo.settings.first === 'string') settings.first = xo.settings.first;
    d = {
      ...d,
      games: {
        ...d.games,
        xo: { settings, scores: { ...g.scores, played: g.scores.played + played, won: g.scores.won + won, lost: g.scores.lost + lost, draws: g.scores.draws + draws } },
      },
    };
  }

  try {
    kv.setItem(STORAGE_KEY, JSON.stringify(d));
    kv.removeItem(OLD_PRIME_KEY);
    kv.removeItem(OLD_XO_KEY);
  } catch {
    /* storage unavailable: try again next time */
  }
  return d;
}

// ---------------------------------------------------------------- live store

const memory: KV = (() => {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
})();

function storage(): KV {
  try {
    const t = '__pg_test__';
    localStorage.setItem(t, t);
    localStorage.removeItem(t);
    return localStorage;
  } catch {
    return memory;
  }
}

let kv: KV | null = null;
let state: Data | null = null;
const listeners = new Set<() => void>();

/** Called once at start-up with the registry's game ids. */
export function initStore(): Data {
  kv = storage();
  state = loadData(kv);
  return state;
}

export function getData(): Data {
  if (!state) state = initStore();
  return state;
}

export function update(fn: (d: Data) => Data): void {
  state = fn(getData());
  try {
    kv?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* the app still works for this session */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useData(): Data {
  return useSyncExternalStore(subscribe, getData, getData);
}

// ---------------------------------------------------------------- public API (brief §5)

export function recordResult(gameId: string, result: Result, extra?: ResultExtra): void {
  update((d) => applyResult(d, gameId, result, extra));
}

export function overallTotals() {
  return totals(getData());
}

export function useProfile() {
  const d = useData();
  return {
    name: d.profile.name,
    deviceId: d.profile.deviceId,
    avatar: d.profile.avatar,
    setName: (name: string) => update((x) => ({ ...x, profile: { ...x.profile, name } })),
  };
}

export function useSettings() {
  const d = useData();
  return {
    ...d.settings,
    set: (patch: Partial<SharedSettings>) => update((x) => ({ ...x, settings: { ...x.settings, ...patch } })),
  };
}

export function useScores(gameId: string) {
  const d = useData();
  return gameData(d, gameId).scores;
}

export function useGameSettings<T extends Record<string, unknown>>(gameId: string, fallback: T) {
  const d = useData();
  const settings = { ...fallback, ...(gameData(d, gameId).settings as Partial<T>) } as T;
  return {
    settings,
    set: (patch: Partial<T>) => update((x) => setGameSettings(x, gameId, patch)),
  };
}

export const resetAll = () => update(resetAllScores);
export const resetGame = (gameId: string) => update((d) => resetGameScores(d, gameId));
export const markPlayed = (gameId: string) => update((d) => touchGame(d, gameId));

export function setAvatar(avatar: number) {
  update((d) => ({ ...d, profile: { ...d.profile, avatar } }));
}
