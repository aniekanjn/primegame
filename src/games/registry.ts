// The list of games. The app shell only knows about games through this file.
// To add a game: create src/games/<id>/, add its id to GameId, add one entry here.

import { lazy } from 'react';
import type { GameDefinition } from './types';
import { GuessingArt, GuessingIcon, guessingTiles } from './guessing/meta';
import { XoArt, XoIcon, xoTiles } from './xo/meta';

export const GAMES: GameDefinition[] = [
  {
    id: 'guessing',
    name: 'Guessing',
    tagline: 'Guess the secret number',
    shortTagline: 'Guess the secret number',
    card: 'accent',
    cardLabel: 'Play Guessing, the number guessing game',
    Art: GuessingArt,
    Icon: GuessingIcon,
    online: true,
    roomOptions: (s) => ({ level: typeof s.level === 'string' ? s.level : 'easy' }),
    settingsSummary: 'Levels and number of tries',
    scoreTiles: guessingTiles,
    routes: lazy(() => import('./guessing')),
  },
  {
    id: 'xo',
    name: 'XO',
    tagline: 'Get three in a row',
    shortTagline: 'Three in a row',
    card: 'white',
    cardLabel: 'Play XO, three in a row',
    Art: XoArt,
    Icon: XoIcon,
    online: true,
    roomOptions: () => ({}),
    settingsSummary: 'Computer level and who goes first',
    scoreTiles: xoTiles,
    routes: lazy(() => import('./xo')),
  },
];

export const GAME_IDS = GAMES.map((g) => g.id);

export function findGame(id: string | undefined): GameDefinition | undefined {
  return GAMES.find((g) => g.id === id);
}
