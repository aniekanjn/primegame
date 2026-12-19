import { useGameSettings } from '../../app/store/store';
import type { LevelId } from './logic';

export const GAME_ID = 'guessing';
export const BASE = `/play/${GAME_ID}`;

export function useGuessingSettings() {
  const r = useGameSettings<{ level: LevelId }>(GAME_ID, { level: 'easy' });
  const level: LevelId = r.settings.level === 'medium' || r.settings.level === 'hard' ? r.settings.level : 'easy';
  return { settings: { level }, set: r.set };
}
