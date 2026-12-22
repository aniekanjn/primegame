// One pop-up at a time: while a sheet such as the daily streak is open, the
// install pop-up waits its turn.
import { useSyncExternalStore } from 'react';

let held = 0;
const listeners = new Set<() => void>();

export function holdPopups(on: boolean) {
  held = Math.max(0, held + (on ? 1 : -1));
  listeners.forEach((l) => l());
}

export function usePopupsHeld(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => held > 0,
    () => false,
  );
}
