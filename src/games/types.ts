/** Add new game ids here. */
export type GameId = 'guessing' | 'xo' | 'walls';

export interface GameDefinition {
  id: GameId;
  /** "Guessing" */
  name: string;
  /** Where the game opens. */
  path: string;
}
