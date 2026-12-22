// Email recovery (owner's choice): a one-time 6-digit code from Supabase Auth.
// Settings links an email to this phone's player; on a new phone the Name
// screen gets the username back with the same email.
import { NetError, SUPABASE_KEY, SUPABASE_URL, rpc } from './online/api';

async function auth<T>(path: string, body: Record<string, unknown>): Promise<T> {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new NetError('not configured');
  let res: Response;
  try {
    res = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new NetError('network');
  }
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const code = String(data.error_code ?? data.code ?? res.status);
    throw new NetError(code);
  }
  return data as T;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type CodeError = 'network' | 'rate' | 'wrong' | 'other';
export function codeError(e: unknown): CodeError {
  const m = e instanceof Error ? e.message : '';
  if (m === 'network') return 'network';
  if (/429|rate|over_email_send_rate_limit/.test(m)) return 'rate';
  if (/otp_expired|invalid|403|401|token/.test(m)) return 'wrong';
  return 'other';
}

/** Emails a 6-digit code. */
export async function sendCode(email: string): Promise<void> {
  await auth('otp', { email: email.trim().toLowerCase(), create_user: true });
}

/** Checks the code; returns an access token for the rpc calls below. */
export async function verifyCode(email: string, code: string): Promise<string> {
  const r = await auth<{ access_token?: string }>('verify', {
    type: 'email',
    email: email.trim().toLowerCase(),
    token: code.replace(/\D/g, ''),
  });
  if (!r.access_token) throw new NetError('wrong');
  return r.access_token;
}

export async function linkRecovery(token: string, player: string) {
  return rpc<{ ok?: boolean; error?: 'signin' | 'no_username' | 'email_used' }>('link_recovery', { p_player: player }, token);
}

export async function recoverPlayer(token: string) {
  return rpc<{ id?: string; username?: string; avatar?: number; error?: 'signin' | 'none' }>('recover_player', {}, token);
}

export async function myRecovery(player: string): Promise<string | null> {
  try {
    return await rpc<string | null>('my_recovery', { p_player: player });
  } catch {
    return null;
  }
}
