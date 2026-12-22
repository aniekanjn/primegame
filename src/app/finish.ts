/**
 * The end of every round, in one place: save it on the phone (scores, stamps,
 * history, points) and tell the server (which works out the same points
 * itself). Returns the points the round earned, for the win screen's badge.
 */
import { recordResult, type Result } from './store/store';
import { reportPlay, type PlayMode } from './stats';
import { markInstallDue } from './install';
import { noteRound } from './session';

export interface Round {
  game: string;
  mode: PlayMode;
  result: Result;
  level?: string;
  /** Lower is better: Guessing tries, Walls moves (only used for a win). */
  best?: number;
  tries?: number;
  triesLeft?: number;
  wallsLeft?: number;
  moves?: number;
  detail?: string;
  opponentName?: string;
  opponentAvatar?: number;
  /** The game card's number for this round, when the game knows better (Walls: walls you placed). */
  stat?: number;
  /** The room code, online (the server records both players as friends). */
  room?: string;
}

export function finishRound(r: Round): number {
  markInstallDue();
  // Two players on one phone: no scores (they can't be checked), but the server still counts the game.
  const pts =
    r.mode === 'phone'
      ? 0
      : recordResult(r.game, r.result, {
          best: r.result === 'win' ? r.best : undefined,
          wallsLeft: r.wallsLeft,
          mode: r.mode,
          level: r.level,
          triesLeft: r.triesLeft,
          moves: r.moves,
          detail: r.detail,
          opponentName: r.opponentName,
        });
  reportPlay({
    game: r.game,
    mode: r.mode,
    result: r.result,
    level: r.level,
    tries: r.tries,
    triesLeft: r.triesLeft,
    wallsLeft: r.wallsLeft,
    moves: r.moves,
    room: r.room,
  });
  noteRound(r, pts);
  return pts;
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
