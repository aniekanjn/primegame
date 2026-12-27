// The ₦20,000 Challenge (23 Dec update). The server's `challenges` row is the
// one source for the dates and prizes, and challenge_state works out the
// standing (game points between the dates, real friends brought in). Nothing
// shows when there is no active challenge. The Home card hides once it ends;
// the Leaderboard banner stays for the 7-day claim window.
import { useEffect, useState } from 'react';
import { onlineConfigured, rpc } from './online/api';
import { getData } from './store/store';

/** The channel link; one place to change it. */
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9kjyx30LKV7usfZ838';

export interface ChallengeState {
  active: boolean;
  id?: string;
  title?: string;
  starts_at?: string;
  ends_at?: string;
  server_now?: string;
  ended?: boolean;
  prizes?: { performer: number; referrer: number };
  rank?: number;
  points?: number;
  to_first?: number;
  friends?: number;
  min_referrals?: number;
  /** The top referrer race: up to three, most friends who count first. */
  referrers?: { name: string; avatar: number; friends: number; me: boolean }[];
  /** Set by the owner once it ends: what the results pop-up says. */
  results?: {
    performer?: { name: string; avatar: number; points: number; founder?: boolean };
    runner_up?: { name: string; avatar: number; points: number };
    referrer_carry?: number;
  } | null;
  won?: { performer: boolean; referrer: boolean };
}

const KEY = 'pg:challenge';
let cache: (ChallengeState & { skew: number }) | null = (() => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
})();
const subs = new Set<() => void>();
let loading: Promise<void> | null = null;
let loadedAt = 0;

async function load() {
  const id = getData().profile.deviceId;
  if (!onlineConfigured || !id) return;
  try {
    const s = await rpc<ChallengeState>('challenge_state', { p_player: id });
    if (!s || typeof s.active !== 'boolean') return;
    const skew = s.server_now ? Date.parse(s.server_now) - Date.now() : 0;
    cache = { ...s, skew };
    loadedAt = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(cache));
    } catch {
      /* full */
    }
    subs.forEach((f) => f());
  } catch {
    /* offline: keep the last one */
  }
}

export function refreshChallenge() {
  if (!loading) loading = load().finally(() => (loading = null));
  return loading;
}

const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');
const naira = (n: number) => '₦' + n.toLocaleString('en-US');

export interface ChallengeView {
  s: ChallengeState;
  ended: boolean;
  left: number;
  cdD: string;
  cdH: string;
  cdM: string;
  cdS: string;
  cdShort: string;
  cdPoster: string;
  naira: (n: number) => string;
}

/** The challenge as it stands now, ticking every second; null when hidden. */
export function useChallenge(where: 'home' | 'board'): ChallengeView | null {
  const [, bump] = useState(0);
  useEffect(() => {
    const f = () => bump((n) => n + 1);
    subs.add(f);
    if (Date.now() - loadedAt > 30_000) void refreshChallenge();
    const t = window.setInterval(f, 1000);
    const r = window.setInterval(() => void refreshChallenge(), 60_000);
    return () => {
      subs.delete(f);
      clearInterval(t);
      clearInterval(r);
    };
  }, []);
  const s = cache;
  if (!s?.active || !s.ends_at || !s.starts_at) return null;
  const now = Date.now() + (s.skew || 0);
  const end = Date.parse(s.ends_at);
  if (now < Date.parse(s.starts_at)) return null;
  if (now >= end + 7 * 86400_000) return null;
  const ended = now >= end;
  if (ended && !s.ended && Date.now() - loadedAt > 5000) void refreshChallenge();
  if (ended && where === 'home') return null;
  const left = Math.max(0, Math.floor((end - now) / 1000));
  const d = Math.floor(left / 86400);
  const h = Math.floor((left % 86400) / 3600);
  const m = Math.floor((left % 3600) / 60);
  const sec = left % 60;
  return {
    s,
    ended,
    left,
    cdD: pad(d),
    cdH: pad(h),
    cdM: pad(m),
    cdS: pad(sec),
    cdShort: `${d} days ${h} hours ${m} minutes`,
    cdPoster: ended ? 'ENDED' : d > 0 ? `ENDS IN ${d}D ${h}H` : h > 0 ? `ENDS IN ${h}H ${m}M` : `ENDS IN ${m}M`,
    naira,
  };
}
