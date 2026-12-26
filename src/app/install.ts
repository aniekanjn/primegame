/**
 * "Install the app" pop-up support.
 *
 * Chrome-type browsers (Android, desktop) fire `beforeinstallprompt` once the
 * app can be installed; we keep that event so a button can open the phone's
 * own install dialog. iPhone browsers have no such event: there the pop-up
 * shows the Share → Add to Home Screen steps instead.
 *
 * Imported from main.tsx before the app renders, so the event is never missed.
 */
import { useSyncExternalStore } from 'react';

interface InstallEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/** Set when this phone has opened the installed app, installed it, or said "I already have it". */
// Set only when the app is really installed (opened from the Home Screen, or the install finished).
// The old 'pg:installed' was also set by "I already have it", so it is no longer read.
const HAVE_KEY = 'pg:app-installed';
/** Set once the pop-up has been shown in this visit (a fresh tab or launch is a new visit). */
const ASKED_KEY = 'pg:install-asked';
const DUE_KEY = 'pg:install-due';

let deferred: InstallEvent | null = null;
/** When the app started: Android gets its install event within a few seconds of this. */
export const startedAt = Date.now();
let justInstalled = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function store(kind: 'local' | 'session', key: string, value?: string): string | null {
  try {
    const s = kind === 'local' ? localStorage : sessionStorage;
    if (value !== undefined) s.setItem(key, value);
    return s.getItem(key);
  } catch {
    return null;
  }
}

export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    (navigator as { standalone?: boolean }).standalone === true
  );
}

if (typeof window !== 'undefined') {
  // Opened from the home screen: remember it, so the browser tab never nags this phone.
  // (Android shares this storage between Chrome and the installed app.)
  if (isStandalone()) store('local', HAVE_KEY, '1');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // we show our own pop-up instead of the browser's mini bar
    deferred = e as InstallEvent;
    emit();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    justInstalled = true;
    store('local', HAVE_KEY, '1');
    emit();
  });
}

export type InstallWay =
  /** The browser can install right now: one button opens its install dialog. */
  | 'prompt'
  /** iPhone / iPad: Share → Add to Home Screen. */
  | 'ios'
  /** Android browser that gave no install event (yet): menu → Install app. */
  | 'android'
  /** Inside Instagram, Facebook, TikTok… which cannot install: open in the real browser. */
  | 'inapp-android'
  | 'inapp-ios'
  /** Nothing to offer (installed, or a computer without install support). */
  | null;

export function device(ua = navigator.userAgent, platform = navigator.platform, touch = navigator.maxTouchPoints) {
  const ios = /iPhone|iPad|iPod/i.test(ua) || (platform === 'MacIntel' && touch > 1);
  const android = /Android/i.test(ua);
  // "; wv)" marks an Android WebView: the browser inside WhatsApp and other apps, which can't install.
  const inApp = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|Snapchat|TikTok|musical_ly|BytedanceWebview|Twitter|WhatsApp|; wv\)/i.test(ua);
  return { ios, android, inApp };
}

/** How this phone can install, given whether the browser has handed us its install event. */
export function wayFor(d: { ios: boolean; android: boolean; inApp: boolean }, canPrompt: boolean): InstallWay {
  if (canPrompt) return 'prompt';
  if (d.inApp) return d.ios ? 'inapp-ios' : d.android ? 'inapp-android' : null;
  if (d.ios) return 'ios';
  if (d.android) return 'android';
  return null;
}

function snapshot() {
  return `${deferred ? 1 : 0}${justInstalled ? 1 : 0}`;
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useInstall() {
  useSyncExternalStore(subscribe, snapshot, () => '00');
  return {
    canPrompt: deferred !== null,
    justInstalled,
    way: wayFor(device(), deferred !== null),
  };
}

/** Opens the browser's own install dialog. Resolves true if the player said yes. */
export async function promptInstall(): Promise<boolean> {
  const e = deferred;
  if (!e) return false;
  deferred = null; // each event can be used once
  emit();
  try {
    await e.prompt();
    const { outcome } = await e.userChoice;
    if (outcome === 'accepted') {
      store('local', HAVE_KEY, '1');
      return true;
    }
  } catch {
    /* the browser refused; nothing else to do */
  }
  return false;
}

/** True when the pop-up should not appear at all on this phone. */
export function alreadyHave(): boolean {
  return isStandalone() || store('local', HAVE_KEY) === '1';
}
/** "I already have it": quiet for this visit only, so it keeps coming back until the app is really installed. */
export function markHave() {
  store('session', ASKED_KEY, '1');
  store('session', DUE_KEY, '0');
}
/** True when the pop-up was already shown this visit and no game has finished since. */
export function askedThisVisit(): boolean {
  return store('session', ASKED_KEY) === '1' && store('session', DUE_KEY) !== '1';
}
export function markAsked() {
  store('session', ASKED_KEY, '1');
  store('session', DUE_KEY, '0');
}
/** A round just finished: ask again on the next calm screen (Home, a game's start page …). */
export function markInstallDue() {
  store('session', DUE_KEY, '1');
}

/** On Android, opens this page in Chrome (out of an in-app browser). */
export function chromeIntentUrl(href = window.location.href): string {
  const u = new URL(href);
  return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u.href)};end`;
}
