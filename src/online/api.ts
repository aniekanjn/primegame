// Talks to the Supabase database functions in supabase/schema.sql.
// The secret number never reaches this app before a round is finished.

import type { LevelId } from '../game/logic';

const URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const onlineConfigured = Boolean(URL && KEY);

export class NetError extends Error {}

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  if (!URL || !KEY) throw new NetError('not configured');
  let res: Response;
  try {
    res = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
  } catch {
    throw new NetError('network');
  }
  if (!res.ok) throw new NetError(`http ${res.status}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

export interface PlayerSummary {
  tries: number;
  found: boolean;
  done: boolean;
  time_ms: number | null;
  done_at: string | null;
}

export interface RoomState {
  exists: boolean;
  member?: boolean;
  code?: string;
  status?: 'waiting' | 'ready' | 'playing' | 'finished' | 'cancelled';
  level?: LevelId;
  round?: number;
  role?: 'host' | 'guest';
  host_name?: string;
  guest_name?: string | null;
  expires_at?: string;
  server_now?: string;
  me?: PlayerSummary & { guesses: { value: number; result: 'low' | 'high' | 'correct' }[] };
  opponent?: PlayerSummary | null;
  secret?: number | null;
  winner?: 'host' | 'guest' | 'draw' | null;
}

export type JoinResult = 'ok' | 'not_found' | 'full' | 'expired';

export type GuessReply =
  | { ok: true; result: 'low' | 'high' | 'correct'; tries_left: number }
  | { ok: false; error: 'empty' | 'out_of_range' | 'repeat' | 'no_tries' | 'not_playing' };

export const api = {
  createRoom: (player: string, name: string, level: LevelId) =>
    rpc<string>('prime_create_room', { p_player: player, p_name: name, p_level: level }),
  joinRoom: (code: string, player: string, name: string) =>
    rpc<JoinResult>('prime_join_room', { p_code: code, p_player: player, p_name: name }),
  setLevel: (code: string, player: string, level: LevelId) =>
    rpc<boolean>('prime_set_level', { p_code: code, p_player: player, p_level: level }),
  start: (code: string, player: string) => rpc<boolean>('prime_start_room', { p_code: code, p_player: player }),
  guess: (code: string, player: string, value: number) =>
    rpc<GuessReply>('prime_submit_guess', { p_code: code, p_player: player, p_value: value }),
  rematch: (code: string, player: string) => rpc<boolean>('prime_rematch', { p_code: code, p_player: player }),
  leave: (code: string, player: string) => rpc<null>('prime_leave_room', { p_code: code, p_player: player }),
  state: (code: string, player: string) => rpc<RoomState>('prime_room_state', { p_code: code, p_player: player }),
};
