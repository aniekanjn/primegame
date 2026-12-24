// Invites (spec §6.3). A link ?ref=<username>&src=<channel> is logged once per
// phone (log_ref_open) and kept as the pending invite. When the new player has
// a username and their first finished game reaches the server, record_referral
// gives the inviter REFERRAL_POINTS. The new player gets nothing for joining.
import { onlineConfigured, rpc } from './online/api';
import { addBonusPoints, getData } from './store/store';

export const REFERRAL_POINTS = 200;
const REF_KEY = 'pg:ref';
const SEEN_KEY = 'pg:ref-points-seen';
const SRCS = ['wa', 'x', 'ig', 'share', 'copy', 'receipt', 'rank', 'room', 'challenge'];

export type Src = 'wa' | 'x' | 'ig' | 'share' | 'copy' | 'receipt' | 'rank' | 'room' | 'challenge';

export const APP_URL = () => new URL(import.meta.env.BASE_URL, window.location.origin).href;

/** https://…/primegame/?ref=tobi&src=wa */
export function inviteLink(username: string, src?: Src): string {
  const u = new URL(APP_URL());
  u.searchParams.set('ref', username);
  if (src) u.searchParams.set('src', src);
  return u.href;
}

interface Pending {
  ref: string;
  src: string;
}

function read(): Pending | null {
  try {
    const p = JSON.parse(localStorage.getItem(REF_KEY) || 'null');
    return p && typeof p.ref === 'string' ? p : null;
  } catch {
    return null;
  }
}

export function pendingInvite(): Pending | null {
  return read();
}

async function deviceHash(): Promise<string> {
  const id = getData().profile.deviceId;
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('prime-ref:' + id));
    return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('').slice(0, 40);
  } catch {
    return ('dev-' + id).slice(0, 40);
  }
}

/** On load: keep ?ref= (unless it's our own name or we already played), log the open, tidy the address. */
export function captureInvite() {
  const url = new URL(window.location.href);
  const ref = (url.searchParams.get('ref') || '').toLowerCase().replace(/^@/, '');
  if (!url.searchParams.has('ref')) return;
  const src = url.searchParams.get('src') || 'link';
  url.searchParams.delete('ref');
  url.searchParams.delete('src');
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  if (!/^[a-z0-9_]{3,15}$/.test(ref)) return;
  const d = getData();
  const isNew = !d.profile.username && d.history.length === 0;
  if (isNew && ref !== d.profile.username && !read()) {
    try {
      localStorage.setItem(REF_KEY, JSON.stringify({ ref, src: SRCS.includes(src) ? src : 'link' }));
    } catch {
      /* private mode */
    }
  }
  if (!onlineConfigured) return;
  const loggedKey = 'pg:ref-open:' + ref;
  if (localStorage.getItem(loggedKey)) return;
  void deviceHash().then((h) =>
    rpc('log_ref_open', { p_ref: ref, p_src: SRCS.includes(src) ? src : 'link', p_device: h })
      .then(() => localStorage.setItem(loggedKey, '1'))
      .catch(() => {}),
  );
}

let sending = false;
/** After a finished game reached the server: claim the invite for whoever sent the link. */
export async function afterPlay() {
  const p = read();
  const d = getData();
  // only once a finished game is on the server: asking earlier gets "no" and used to drop the invite
  if (!p || !onlineConfigured || sending || !d.profile.username || d.history.length === 0) return;
  sending = true;
  try {
    const ok = await rpc<boolean>('record_referral', { p_player: d.profile.deviceId, p_ref: p.ref, p_src: p.src });
    // true: the inviter got the points. false with several games played: it can't count
    // (own link, not a new player, …). false after only a game or so: the game may not have
    // reached the server yet, so keep the invite and try again after the next one.
    if (ok || d.history.length >= 6) localStorage.removeItem(REF_KEY);
  } catch {
    /* offline: next game or next ping */
  }
  sending = false;
}

export interface Invites {
  opened: number;
  joined: number;
  points: number;
  latest: { username: string; avatar: number }[];
}

export async function myInvites(): Promise<Invites | null> {
  const d = getData();
  if (!onlineConfigured || !d.profile.username) return null;
  try {
    const r = await rpc<Invites | null>('my_invites', { p_player: d.profile.deviceId });
    if (r) creditInvites(r.points);
    return r;
  } catch {
    return null;
  }
}

/** Invite points the server gave us that the phone hasn't counted yet go into the phone's tally. */
function creditInvites(serverPoints: number) {
  const seen = Number(localStorage.getItem(SEEN_KEY) || '0');
  if (serverPoints > seen) {
    localStorage.setItem(SEEN_KEY, String(serverPoints));
    addBonusPoints(serverPoints - seen, 'invite');
  }
}

let lastCheck = 0;
/** On ping: a cheap look every 10 minutes for new invite points. */
export function syncInvites() {
  if (Date.now() - lastCheck < 10 * 60_000) return;
  lastCheck = Date.now();
  void myInvites();
}
