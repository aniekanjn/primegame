// Play reminders: a normal phone notification when Prime has not been opened for
// 12 hours (so at most about two a day), sent by the remind edge function.
// On by default; Settings can turn it off. The phone asks for notification
// permission on a tap (signing up, claiming the daily streak, or the Settings
// switch), because browsers only ask after a tap.
import { useEffect, useSyncExternalStore } from 'react';
import { rpc, onlineConfigured } from './online/api';
import { keyBytes, pushSupported, VAPID_PUBLIC_KEY, worker } from './notify';
import { getData } from './store/store';
import { timeZone } from './streak';

const KEY = 'pg:remind';
const listeners = new Set<() => void>();
const read = () => {
  try {
    return localStorage.getItem(KEY) !== '0';
  } catch {
    return true;
  }
};
let on = read();

export function remindersOn(): boolean {
  return on;
}

export type RemindState = 'on' | 'off' | 'blocked' | 'unsupported' | 'ask';

function state(): RemindState {
  if (!on) return 'off';
  if (!pushSupported()) return 'unsupported';
  const p = Notification.permission;
  return p === 'granted' ? 'on' : p === 'denied' ? 'blocked' : 'ask';
}
let snap: RemindState = typeof window === 'undefined' ? 'off' : state();
const emit = () => {
  snap = state();
  listeners.forEach((l) => l());
};

/** Reads the phone's permission again (it can change in the phone's settings). */
export function refreshReminders(): void {
  const before = snap;
  emit();
  if (before !== snap) void syncReminders();
}

export function useReminders(): RemindState {
  useEffect(() => {
    refreshReminders();
    const onShow = () => document.visibilityState === 'visible' && refreshReminders();
    document.addEventListener('visibilitychange', onShow);
    return () => document.removeEventListener('visibilitychange', onShow);
  }, []);
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => snap,
    () => snap,
  );
}

/** Saves this phone's subscription with the server (or tells it to stop). */
export async function syncReminders(): Promise<void> {
  const player = getData().profile.deviceId;
  if (!onlineConfigured || !player || !getData().profile.name || !pushSupported()) return;
  try {
    const reg = await worker();
    if (!reg) return;
    if (on && Notification.permission === 'granted') {
      const sub =
        (await reg.pushManager.getSubscription()) ??
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) }));
      await rpc('push_remind', { p_player: player, p_sub: sub.toJSON(), p_on: true, p_tz: timeZone() });
    } else if (!on) {
      const sub = await reg.pushManager.getSubscription();
      if (sub) await rpc('push_remind', { p_player: player, p_sub: sub.toJSON(), p_on: false, p_tz: timeZone() });
    }
  } catch {
    /* offline: tried again next time the app opens */
  }
}

/** Call from a tap: asks for notification permission once, if reminders are on. */
export function askReminders(): void {
  if (!on || !pushSupported() || Notification.permission !== 'default') return;
  void Notification.requestPermission()
    .then(() => {
      emit();
      return syncReminders();
    })
    .catch(() => undefined);
}

export function setReminders(next: boolean): void {
  on = next;
  try {
    localStorage.setItem(KEY, next ? '1' : '0');
  } catch {
    /* private mode */
  }
  emit();
  if (next) askReminders();
  void syncReminders();
}

let synced = false;
/** Once per app start. */
export function startReminders(): void {
  emit();
  if (synced) return;
  synced = true;
  void syncReminders();
}
