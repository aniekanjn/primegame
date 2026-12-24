// Leaderboards from the server's leaderboard(...) function, kept for 60 s on
// the phone so flipping between tabs is instant.
import { useEffect, useState } from 'react';
import { getData, setServerWeek } from './store/store';
import { onlineConfigured, rpc } from './online/api';
import { timeZone } from './streak';

export type BoardGame = 'all' | 'guessing' | 'xo' | 'walls';
export type BoardPeriod = 'week' | 'month' | 'year' | 'all';
export type BoardScope = 'friends' | 'everyone';
export type BoardRank = 'pts' | 'wins';

export interface BoardRow {
  rank: number;
  name: string;
  avatar: number;
  points: number;
  wins: number;
  draws: number;
  streakPoints: number;
  best: number | null;
  me?: boolean;
  change?: number;
}
export interface Board {
  rows: BoardRow[];
  me: BoardRow | null;
  /** Set while a challenge runs: the board then counts only games since this time. */
  challenge?: string | null;
}
export interface BoardQuery {
  game: BoardGame;
  period: BoardPeriod;
  scope: BoardScope;
  rank: BoardRank;
}

const TTL = 60_000;
const cache = new Map<string, { at: number; board: Board }>();
const keyOf = (q: BoardQuery) => `${q.game}|${q.period}|${q.scope}|${q.rank}`;

export function cachedBoard(q: BoardQuery): Board | null {
  return cache.get(keyOf(q))?.board ?? null;
}

export async function fetchBoard(q: BoardQuery, force = false): Promise<Board> {
  const k = keyOf(q);
  const hit = cache.get(k);
  if (hit && !force && Date.now() - hit.at < TTL) return hit.board;
  const d = getData();
  const r = await rpc<{ rows?: BoardRow[]; me?: BoardRow | null; challenge?: string | null }>('leaderboard', {
    p_player: d.profile.deviceId,
    p_game: q.game,
    p_period: q.period,
    p_scope: q.scope,
    p_rank: q.rank,
    p_tz: timeZone(),
  });
  const board: Board = { rows: Array.isArray(r?.rows) ? r.rows : [], me: r?.me ?? null, challenge: r?.challenge ?? null };
  cache.set(k, { at: Date.now(), board });
  // This week's points as the server counts them win over the phone's own sum.
  if (q.game === 'all' && q.period === 'week' && board.me && !board.challenge) setServerWeek(board.me.points);
  return board;
}

export type BoardState = { board: Board | null; loading: boolean; failed: boolean };

export function useBoard(q: BoardQuery): BoardState {
  const k = keyOf(q);
  const [st, setSt] = useState<BoardState & { k: string }>(() => ({ k, board: cachedBoard(q), loading: true, failed: false }));
  useEffect(() => {
    let live = true;
    setSt({ k, board: cachedBoard(q), loading: true, failed: false });
    if (!onlineConfigured) {
      setSt({ k, board: null, loading: false, failed: true });
      return;
    }
    fetchBoard(q).then(
      (board) => live && setSt({ k, board, loading: false, failed: false }),
      () => live && setSt((s) => ({ ...s, k, loading: false, failed: true })),
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);
  return st.k === k ? st : { board: cachedBoard(q), loading: true, failed: false };
}
