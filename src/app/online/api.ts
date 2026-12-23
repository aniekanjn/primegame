// Shared "Play with a friend" API for every game. Talks to the hub_* database
// functions in supabase/schema.sql. Each game reads its own part of the room
// from `game` and sends its own moves through `move`.

const URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const onlineConfigured = Boolean(URL && KEY);
export const SUPABASE_URL = URL;
export const SUPABASE_KEY = KEY;

export class NetError extends Error {}

/** token: a signed-in user's access token (email recovery); otherwise the public key. */
export async function rpc<T>(fn: string, args: Record<string, unknown>, token?: string): Promise<T> {
  if (!URL || !KEY) throw new NetError('not configured');
  let res: Response;
  try {
    res = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: `Bearer ${token ?? KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
  } catch {
    throw new NetError('network');
  }
  if (!res.ok) throw new NetError(`http ${res.status}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

export type RoomStatus = 'waiting' | 'ready' | 'playing' | 'finished' | 'cancelled';
export type Role = 'host' | 'guest';

export interface RoomState<G = unknown> {
  exists: boolean;
  member?: boolean;
  code?: string;
  game_id?: string;
  status?: RoomStatus;
  round?: number;
  role?: Role;
  host_name?: string;
  guest_name?: string | null;
  score?: { host: number; guest: number; draws: number };
  expires_at?: string;
  server_now?: string;
  /** The game's own view of the room. */
  game?: G;
}

export type JoinResult =
  | { result: 'ok'; game_id: string }
  | { result: 'not_found' | 'full' | 'expired' | 'game_unknown'; game_id?: string };

export const rooms = {
  create: (gameId: string, player: string, name: string, options: Record<string, unknown> = {}) =>
    rpc<string>('hub_create_room', { p_game: gameId, p_player: player, p_name: name, p_options: options }),
  join: (code: string, player: string, name: string, games: string[]) =>
    rpc<JoinResult>('hub_join_room', { p_code: code, p_player: player, p_name: name, p_games: games }),
  state: <G>(code: string, player: string) => rpc<RoomState<G>>('hub_room_state', { p_code: code, p_player: player }),
  setOptions: (code: string, player: string, options: Record<string, unknown>) =>
    rpc<boolean>('hub_set_options', { p_code: code, p_player: player, p_options: options }),
  start: (code: string, player: string) => rpc<boolean>('hub_start', { p_code: code, p_player: player }),
  move: <R>(code: string, player: string, payload: Record<string, unknown>) =>
    rpc<R>('hub_move', { p_code: code, p_player: player, p_payload: payload }),
  nextRound: (code: string, player: string) => rpc<boolean>('hub_next_round', { p_code: code, p_player: player }),
  /** 'forfeit' (a move was made: the friend wins the round), 'left' (it cost nothing) or 'no'. */
  leave: (code: string, player: string) => rpc<'forfeit' | 'left' | 'no' | null>('hub_leave_room', { p_code: code, p_player: player }),
};
