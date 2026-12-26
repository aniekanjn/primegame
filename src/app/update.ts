/**
 * Keeping installed copies up to date, without reinstalling.
 *
 * The offline cache (service worker) is told to look for a new version every
 * time the app opens, comes back to the front, comes back online, and every
 * 30 minutes. The new worker takes over by itself (skipWaiting + clientsClaim
 * in vite.config.ts). The page then reloads into the new version, but only on
 * a calm screen: never in the middle of a game, a room or typing a name. If a
 * game is on, the reload waits until the player is back on a calm screen.
 *
 * Spotting a new version fast: every minute while the app is on screen (and
 * each time it comes back), it fetches version.json, never from a cache. When
 * that names a newer build, the worker is told to fetch it at once. If the
 * worker has not brought it within 90 seconds (an old worker stuck waiting,
 * a broken cache), the app drops its offline copy and loads fresh from the
 * site, once per build, on a calm screen.
 */

/** Screens where a quick reload loses nothing. */
const CALM = /^\/(home|scores|settings|points|history|leaderboard(\/\w+)?|play\/(guessing|xo|walls)(\/settings)?)?\/?$/;
// The username page is calm too while nothing is typed and no sheet is open, so a player
// who lost their account (and sits there) still gets fixes.
const NAME = /^\/name\/?$/;
const nameIdle = () =>
  !document.querySelector('[role="dialog"]') && !(document.getElementById('uname') as HTMLInputElement | null)?.value;
const CHECK_EVERY = 30 * 60 * 1000;
const POLL_EVERY = 60 * 1000;
const STUCK_AFTER = 90 * 1000;
const RELOAD_KEY = 'pg:reloaded-at';
const FRESH_KEY = 'pg:fresh-load-for';

let calm = false;
let onName = false;
let held = 0;
let pending = false;
let stuck = false;
let newest: string | null = null;
let newestSeenAt = 0;
let reg: ServiceWorkerRegistration | null = null;

let retry = 0;
/** Reloads, or returns false when it reloaded less than 30 seconds ago (it then tries again later). */
function reloadNow(): boolean {
  // Never loop: at most one reload every 30 seconds.
  try {
    const wait = 30_000 - (Date.now() - Number(sessionStorage.getItem(RELOAD_KEY) || 0));
    if (wait > 0) {
      window.clearTimeout(retry);
      retry = window.setTimeout(maybeReload, wait + 50);
      return false;
    }
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    /* storage blocked: reload anyway, once */
  }
  window.location.reload();
  return true;
}

/** Last resort: forget the offline copy and load the site fresh (once per build). */
async function freshLoad() {
  try {
    if (localStorage.getItem(FRESH_KEY) === newest) return;
    localStorage.setItem(FRESH_KEY, newest ?? '');
  } catch {
    return;
  }
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations?.()) ?? [];
    await Promise.all(regs.map((r) => r.unregister()));
    if ('caches' in window) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
  } catch {
    /* reload anyway */
  }
  window.location.reload();
}

function maybeReload() {
  if (!(calm || (onName && nameIdle())) || held > 0) return;
  if (pending) {
    if (reloadNow()) pending = false;
  } else if (stuck) {
    stuck = false;
    void freshLoad();
  }
}

/** The build that is live on the site, or null when it can't be reached. Never cached. */
async function liveBuild(): Promise<string | null> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return null;
    const build = (await r.json())?.build;
    return typeof build === 'string' && build ? build : null;
  } catch {
    return null;
  }
}

/** The version this phone runs, for Settings. */
export const appBuild = (): string => __BUILD__;

export type UpdateResult = 'latest' | 'updating' | 'offline';

/**
 * Settings · Check for updates. 'latest' when this is the live version;
 * 'updating' when a newer one is on the site: the app fetches it and restarts
 * (from Settings, a calm screen), loading fresh if the worker is slow.
 */
export async function updateNow(): Promise<UpdateResult> {
  const build = await liveBuild();
  if (!build) return 'offline';
  if (build === __BUILD__) return 'latest';
  newest = build;
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    window.location.reload();
    return 'updating';
  }
  check();
  window.setTimeout(() => {
    // the worker hasn't taken over yet: load fresh (asked for, so not limited to once per build)
    try {
      localStorage.removeItem(FRESH_KEY);
    } catch {
      /* ignore */
    }
    void freshLoad();
  }, 12_000);
  return 'updating';
}

/** Is there a newer build on the site? Cheap: a few bytes, never cached. */
async function poll() {
  if (!navigator.onLine || document.visibilityState === 'hidden') return;
  try {
    const build = await liveBuild();
    if (!build) return;
    if (build === __BUILD__) {
      newest = null;
      return;
    }
    if (newest !== build) {
      newest = build;
      newestSeenAt = Date.now();
    }
    check();
    if (!reg || Date.now() - newestSeenAt > STUCK_AFTER) {
      stuck = true;
      maybeReload();
    }
  } catch {
    /* offline or the site is down: try next time */
  }
}

/** Something on screen would be lost by a reload (the game card): wait until it closes. */
export function holdUpdates(on: boolean) {
  held = Math.max(0, held + (on ? 1 : -1));
  maybeReload();
}

/** Called on every route change. */
export function setUpdateCalm(pathname: string) {
  calm = CALM.test(pathname);
  onName = NAME.test(pathname);
  maybeReload();
}

function check() {
  if (!reg || !navigator.onLine) return;
  reg.update().catch(() => {});
  // A worker stuck waiting (older copies): tell it to take over.
  reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
}

export function startUpdates() {
  if (!import.meta.env.PROD) return;
  if (!('serviceWorker' in navigator)) {
    // No offline copy here: the version check alone reloads into a new build.
    window.setInterval(() => void poll(), POLL_EVERY);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && void poll());
    return;
  }
  const base = import.meta.env.BASE_URL;
  // Did a worker already run this page? If not, the first takeover is the first install, not an update.
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) {
      hadController = true;
      return;
    }
    pending = true;
    maybeReload();
  });
  const register = () =>
    navigator.serviceWorker
      // updateViaCache 'none': always fetch the worker and its imports fresh, never from the browser cache.
      .register(`${base}sw.js`, { scope: base, updateViaCache: 'none' })
      .then((r) => {
        reg = r;
        check();
      })
      .catch(() => {});
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', () => void register(), { once: true });

  const both = () => {
    check();
    void poll();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') both();
  });
  window.addEventListener('online', both);
  window.addEventListener('focus', () => void poll());
  window.addEventListener('pageshow', (e) => (e as PageTransitionEvent).persisted && both());
  window.setInterval(check, CHECK_EVERY);
  window.setInterval(() => void poll(), POLL_EVERY);
  window.setTimeout(() => void poll(), 3000);
  // an update that waited (sheet open, name half typed) goes ahead once that is over
  window.setInterval(maybeReload, 10_000);
}
