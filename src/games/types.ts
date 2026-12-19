import type { ComponentType, LazyExoticComponent } from 'react';
import type { GameScores } from '../app/store/store';

/** Add new game ids here. */
export type GameId = 'guessing' | 'xo';

export interface ScoreTile {
  value: string;
  label: string;
}

export interface GameDefinition {
  id: GameId;
  /** "Guessing" */
  name: string;
  /** Games card: "Guess the secret number" */
  tagline: string;
  /** Scores card; may equal tagline */
  shortTagline: string;
  /** Games card style */
  card: 'accent' | 'white';
  /** Accessible name of the Games card link */
  cardLabel: string;
  /** The drawing on the right of its Games card */
  Art: ComponentType;
  /** Small tile icon (Scores, Friends, Settings) */
  Icon: ComponentType<{ size: number }>;
  /** Shows in Friends › Invite a friend */
  online: boolean;
  /** Options for a new online room, from the game's saved settings */
  roomOptions?: (settings: Record<string, unknown>) => Record<string, unknown>;
  /** Settings › Game settings row; omit if the game has no settings screen */
  settingsSummary?: string;
  /** Exactly 3 tiles for Your scores */
  scoreTiles: (s: GameScores) => ScoreTile[];
  /**
   * The game's own screens, lazy-loaded. Mounted at /play/<id>/*.
   * Conventions: /play/<id>/settings is its settings screen,
   * /play/<id>/room/<CODE> opens an online room.
   */
  routes: LazyExoticComponent<ComponentType<GameProps>>;
  minAppVersion?: string;
}

export interface GameProps {
  /** Back to where the player came from (Games, Scores, Friends or Settings). */
  onExit: () => void;
}
