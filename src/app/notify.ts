// "Notify me when a new game is here" (Home, More games coming).
// The choice is saved on the phone. When the phone allows notifications and
// supports Web Push, it also subscribes, so the founder can send one push to
// everyone when a new game is released (supabase/functions/notify-all).
import { useSyncExternalStore } from 'react';
import { rpc } from './online/api';
import { remindersOn } from './remind';

const KEY = 'pg:notify';
const PERM_KEY = 'pg:notify-permission';
/** Public half of the push key pair (the private half lives only in Supabase). */
export const VAPID_PUBLIC_KEY = 'BJYskozaPRhLCc6JSrR0M9pwqJ0u0u3pAWmxvfd1kUfF63tg7ZAJXkE3j8KuT0rWjasK6OeV7fjAwDrC4crfzIc';

const listeners = new Set<() => void>();
const read = () => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};
let on = read();

function save(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? '1' : '0');
  } catch {
    /* private mode: keep it for this visit */
  }
  listeners.forEach((l) => l());
}

export function useNotifyOn(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => on,
    () => on,
  );
}

export const pushSupported = () =>
  typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;

export function keyBytes(base64: string): Uint8Array<ArrayBuffer> {
  const pad = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

/** The service worker, if one is running (never waits forever, e.g. in dev). */
export async function worker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;
  return Promise.race([navigator.serviceWorker.ready, new Promise<null>((r) => window.setTimeout(() => r(null), 3000))]);
}

/**
 * Turns the heads-up on or off. The first time it is turned on, the phone asks
 * for notification permission; the answer is saved on the phone.
 */
export async function setNotify(next: boolean, player: string): Promise<void> {
  save(next);
  if (!pushSupported()) return;
  try {
    if (next) {
      let perm = Notification.permission;
      if (perm === 'default') perm = await Notification.requestPermission();
      localStorage.setItem(PERM_KEY, perm);
      if (perm !== 'granted') return;
      const reg = await worker();
      if (!reg) return;
      const sub =
        (await reg.pushManager.getSubscription()) ??
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) }));
      await rpc('push_subscribe', { p_player: player, p_sub: sub.toJSON() });
    } else {
      const reg = await worker();
      const sub = await reg?.pushManager.getSubscription();
      if (!sub) return;
      await rpc('push_unsubscribe', { p_endpoint: sub.endpoint }).catch(() => undefined);
      // The same subscription also brings play reminders: keep it while those are on.
      if (!remindersOn()) await sub.unsubscribe();
    }
  } catch {
    // Offline or the phone said no: the choice is still saved on the phone.
  }
}
