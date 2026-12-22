// Usernames (spec §6.2): 3 to 15 of a-z 0-9 _, lowercase, unique, shown with @.
// The username is also the invite code. Checked on the phone first, then on
// the server (username_available); claim_username takes it for good.
import { onlineConfigured, rpc } from './online/api';

export type UState = 'empty' | 'short' | 'bad' | 'taken' | 'ok' | 'checking' | 'offline';

export const RESERVED = ['prime', 'admin', 'support', 'help', 'official', 'primegames'];

/** What the player typed, as a username: lowercase, no leading @, at most 15. */
export function cleanInput(raw: string): string {
  return raw.toLowerCase().replace(/^@+/, '').slice(0, 15);
}

/** The checks the phone can do without the server. null = ask the server. */
export function localState(u: string): UState | null {
  if (!u) return 'empty';
  if (/[^a-z0-9_]/.test(u)) return 'bad';
  if (u.length < 3) return 'short';
  if (RESERVED.includes(u) || u.includes('admin')) return 'taken';
  return null;
}

export function suggestions(u: string): string[] {
  const base = u.replace(/[^a-z0-9_]/g, '').slice(0, 11);
  const b = base.length >= 3 ? base : 'player';
  return [b + '_ng', b + '7'];
}

export async function checkUsername(u: string): Promise<{ state: UState; tries: string[] }> {
  const local = localState(u);
  if (local && local !== 'taken') return { state: local, tries: [] };
  if (!onlineConfigured) return { state: local ?? 'ok', tries: local ? suggestions(u) : [] };
  try {
    const r = await rpc<{ state: UState; tries: string[] }>('username_available', { p_u: u });
    return { state: r.state, tries: r.tries ?? [] };
  } catch {
    return { state: 'offline', tries: [] };
  }
}

export async function claimUsername(
  player: string,
  u: string,
  avatar: number,
): Promise<{ ok: true; username: string } | { ok: false; state: UState }> {
  if (!onlineConfigured) return { ok: true, username: u }; // local dev without a server
  try {
    return await rpc('claim_username', { p_player: player, p_u: u, p_avatar: avatar });
  } catch {
    return { ok: false, state: 'offline' };
  }
}
