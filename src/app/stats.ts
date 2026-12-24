// Play stats for the founder dashboard (/founder). Each phone tells the server
// who it is (device id, name, avatar), where in the app it is, and the totals
// kept on the phone, when the app opens and about once a minute while it is on
// screen. After each finished game it sends one line: game, mode, result.
// Nothing here ever blocks the game: failures are kept and sent later.

import { afterPlay, syncInvites } from './invite';
import { getData } from './store/store';
import { onlineConfigured, rpc } from './online/api';
import { syncStreak } from './streak';
import { startReminders } from './remind';

export type PlayMode = 'solo' | 'computer' | 'friend' | 'phone';
export interface Play {
  game: string;
  mode: PlayMode;
  result: 'win' | 'lose' | 'draw';
  level?: string;
  tries?: number;
  /** For the server's points_for(...): Guessing tries not used, Walls walls not used and moves made. */
  triesLeft?: number;
  wallsLeft?: number;
  moves?: number;
  /** The room code of an online game: the server records both players as friends. */
  room?: string;
  /** When the game ended on this phone (ms). A game sent late still counts at the time it was played. */
  at?: number;
}

const QUEUE_KEY = 'pg:stats-queue';
const PING_EVERY = 60_000;
let place = 'home';
let lastPing = 0;
let lastPlace = '';
let timer = 0;

function who() {
  const d = getData();
  return d.profile.name ? { p_player: d.profile.deviceId, p_name: d.profile.name, p_avatar: d.profile.avatar } : null;
}

function installed(): boolean {
  try {
    return window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  } catch {
    return false;
  }
}

function lifetime() {
  const out: Record<string, unknown> = {};
  for (const [id, g] of Object.entries(getData().games)) {
    const s = g.scores;
    out[id] = { played: s.played, won: s.won, lost: s.lost, draws: s.draws, best: s.best ?? 0, streak: s.streak ?? 0 };
  }
  return out;
}

function readQueue(): Play[] {
  try {
    const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
    return Array.isArray(q) ? q : [];
  } catch {
    return [];
  }
}

function writeQueue(q: Play[]) {
  try {
    if (q.length) localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-50)));
    else localStorage.removeItem(QUEUE_KEY);
  } catch {
    /* storage full or blocked: drop it */
  }
}

async function send(p: Play): Promise<boolean> {
  const w = who();
  if (!w) return true;
  try {
    await rpc('stats_play', {
      ...w,
      p_game: p.game,
      p_mode: p.mode,
      p_result: p.result,
      p_level: p.level ?? null,
      p_tries: p.tries ?? null,
      p_tries_left: p.triesLeft ?? null,
      p_walls_left: p.wallsLeft ?? null,
      p_moves: p.moves ?? null,
      p_room: p.room ?? null,
      // the challenge counts only games played on this app, at the time they were played
      p_build: __BUILD__,
      p_at: typeof p.at === 'number' ? new Date(p.at).toISOString() : null,
    });
    return true;
  } catch {
    return false;
  }
}

async function flush() {
  const q = readQueue();
  if (!q.length) return;
  const left: Play[] = [];
  for (const p of q) if (!(await send(p))) left.push(p);
  writeQueue(left);
}

/** Tell the server this phone is here. Cheap; call as often as you like. */
export async function ping(force = false): Promise<void> {
  if (!onlineConfigured || document.visibilityState === 'hidden') return;
  const w = who();
  if (!w) return;
  const now = Date.now();
  if (!force && place === lastPlace && now - lastPing < PING_EVERY - 5000) return;
  lastPing = now;
  lastPlace = place;
  try {
    await rpc('stats_ping', { ...w, p_place: place, p_installed: installed(), p_lifetime: lifetime(), p_build: __BUILD__ });
    await flush();
    await syncStreak();
    startReminders();
    void afterPlay();
    syncInvites();
  } catch {
    /* offline: try again on the next tick */
  }
}

/** Where the player is: 'home', 'guessing', 'xo', ... (from the route). */
export function setPlace(path: string) {
  if (path.startsWith('/founder')) return; // looking at the dashboard is not playing
  const m = path.match(/^\/play\/([a-z-]+)/);
  place = m ? m[1] : 'home';
  void ping();
}

/** One finished game. */
export function reportPlay(play: Play) {
  if (!onlineConfigured || !who()) return;
  const p = { ...play, at: play.at ?? Date.now() };
  void send(p).then((ok) => {
    if (!ok) writeQueue([...readQueue(), p]);
    else void afterPlay();
  });
}

/** Start the once-a-minute ping. Returns a stop function. */
export function startStats(): () => void {
  const onShow = () => {
    if (document.visibilityState === 'visible') void ping(true);
  };
  document.addEventListener('visibilitychange', onShow);
  window.clearInterval(timer);
  timer = window.setInterval(() => void ping(true), PING_EVERY);
  void ping(true);
  return () => {
    document.removeEventListener('visibilitychange', onShow);
    window.clearInterval(timer);
  };
}
