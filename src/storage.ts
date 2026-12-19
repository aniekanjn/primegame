import type { LevelId } from './game/logic';

export interface Settings {
  sound: boolean;
  vibration: boolean;
  animations: boolean;
  textSize: 'normal' | 'large';
}

export interface Stats {
  played: number;
  wins: number;
  bestTries: Partial<Record<LevelId, number>>;
}

export interface Saved {
  player: { name: string } | null;
  settings: Settings;
  levelId: LevelId;
  stats: Stats;
  deviceId: string;
}

const KEY = 'prime:v1';

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    // Fallback UUID v4
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }
}

export const emptyStats = (): Stats => ({ played: 0, wins: 0, bestTries: {} });

export function defaults(): Saved {
  return {
    player: null,
    settings: { sound: true, vibration: true, animations: !prefersReducedMotion(), textSize: 'normal' },
    levelId: 'easy',
    stats: emptyStats(),
    deviceId: newId(),
  };
}

export function load(): Saved {
  const d = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return d;
    const p = JSON.parse(raw) as Partial<Saved>;
    return {
      player: p.player && typeof p.player.name === 'string' ? { name: p.player.name } : null,
      settings: { ...d.settings, ...(p.settings ?? {}) },
      levelId: p.levelId === 'medium' || p.levelId === 'hard' ? p.levelId : 'easy',
      stats: { ...d.stats, ...(p.stats ?? {}) },
      deviceId: typeof p.deviceId === 'string' && p.deviceId.length > 10 ? p.deviceId : d.deviceId,
    };
  } catch {
    return d;
  }
}

export function save(s: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: the game still works for this session */
  }
}
