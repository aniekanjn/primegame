import { useGameSettings } from '../../app/store/store';
import type { Level } from './logic';
import type { First } from './match';

export const GAME_ID = 'xo';
export const BASE = `/play/${GAME_ID}`;

export interface XoSettings {
  level: Level;
  first: First;
}

export function cleanXoSettings(s: Record<string, unknown>): XoSettings {
  const level: Level = s.level === 'medium' || s.level === 'hard' ? s.level : 'easy';
  const first: First = s.first === 'me' ? 'me' : 'turns';
  return { level, first };
}

export function useXoSettings() {
  const r = useGameSettings<Record<string, unknown>>(GAME_ID, { level: 'easy', first: 'turns' });
  return { settings: cleanXoSettings(r.settings), set: (p: Partial<XoSettings>) => r.set(p) };
}
