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

const INTENT = 'pg:email-intent';
const LINK = 'pg:email-link';
const APP = () => new URL(import.meta.env.BASE_URL, window.location.origin).href;

/** Emails a code (the email also has a link that opens Prime). `mode` says what the link should do. */
export async function sendCode(email: string, mode: 'link' | 'recover' = 'recover'): Promise<void> {
  await auth(`otp?redirect_to=${encodeURIComponent(APP())}`, { email: email.trim().toLowerCase(), create_user: true });
  try {
    localStorage.setItem(INTENT, JSON.stringify({ mode, at: Date.now() }));
  } catch {
    /* private mode */
  }
}

/** Run before the app draws: a tapped email link comes back as #access_token=… (or #error=…). Keep it, clean the address. */
export function captureEmailLink() {
  const h = window.location.hash;
  if (!/access_token=|error_code=/.test(h)) return;
  const q = new URLSearchParams(h.slice(1));
  const token = q.get('access_token');
  try {
    sessionStorage.setItem(LINK, token ? token : `error:${q.get('error_code') ?? 'other'}`);
  } catch {
    /* private mode */
  }
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
}

/** The email link waiting to be used, once, and what it was asked for on this phone (if it was). */
export function takeEmailLink(): { token?: string; error?: string; mode?: 'link' | 'recover' } | null {
  let v: string | null = null;
  let intent: { mode?: 'link' | 'recover'; at?: number } = {};
  try {
    v = sessionStorage.getItem(LINK);
    sessionStorage.removeItem(LINK);
    intent = JSON.parse(localStorage.getItem(INTENT) || '{}');
  } catch {
    /* ignore */
  }
  if (!v) return null;
  const mode = intent.at && Date.now() - intent.at < 3 * 3600_000 ? intent.mode : undefined;
  return v.startsWith('error:') ? { error: v.slice(6) } : { token: v, mode };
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
