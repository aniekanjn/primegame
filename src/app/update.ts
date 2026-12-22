/**
 * Keeping installed copies up to date, without reinstalling.
 *
 * The offline cache (service worker) is told to look for a new version every
 * time the app opens, comes back to the front, comes back online, and every
 * 30 minutes. The new worker takes over by itself (skipWaiting + clientsClaim
 * in vite.config.ts). The page then reloads into the new version, but only on
 * a calm screen: never in the middle of a game, a room or typing a name. If a
 * game is on, the reload waits until the player is back on a calm screen.
 */

/** Screens where a quick reload loses nothing. */
const CALM = /^\/(home|scores|settings|points|history|leaderboard(\/\w+)?|play\/(guessing|xo|walls)(\/settings)?)?\/?$/;
const CHECK_EVERY = 30 * 60 * 1000;
const RELOAD_KEY = 'pg:reloaded-at';

let calm = false;
let pending = false;
let reg: ServiceWorkerRegistration | null = null;

function reloadNow() {
  // Never loop: at most one reload every 30 seconds.
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < 30_000) return;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    /* storage blocked: reload anyway, once */
  }
  window.location.reload();
}

function maybeReload() {
  if (pending && calm) {
    pending = false;
    reloadNow();
  }
}

/** Called on every route change. */
export function setUpdateCalm(pathname: string) {
  calm = CALM.test(pathname);
  maybeReload();
}

function check() {
  if (!reg || !navigator.onLine) return;
  reg.update().catch(() => {});
  // A worker stuck waiting (older copies): tell it to take over.
  reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
}

export function startUpdates() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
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

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check();
  });
  window.addEventListener('online', check);
  window.addEventListener('pageshow', (e) => (e as PageTransitionEvent).persisted && check());
  window.setInterval(check, CHECK_EVERY);
}
