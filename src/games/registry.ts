// The list of games. Home, Scores and the Play with a friend picker follow this order.
import type { GameDefinition } from './types';

export const GAMES: GameDefinition[] = [
  { id: 'guessing', name: 'Guessing', path: '/play/guessing' },
  { id: 'xo', name: 'XO', path: '/play/xo' },
  { id: 'walls', name: 'Walls', path: '/play/walls' },
];

export const GAME_IDS = GAMES.map((g) => g.id);

export function findGame(id: string | undefined): GameDefinition | undefined {
  return GAMES.find((g) => g.id === id);
}
