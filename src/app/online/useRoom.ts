import { useCallback, useEffect, useRef, useState } from 'react';
import { rooms, type RoomState } from './api';

export type Conn = 'ok' | 'reconnecting' | 'lost';

/** Polls the room (once a second by default). Tracks connection health for the banner. */
export function useRoom<G>(code: string | null, player: string, intervalMs = 1000) {
  const [state, setState] = useState<RoomState<G> | null>(null);
  const [conn, setConn] = useState<Conn>('ok');
  const failingSince = useRef<number | null>(null);
  const alive = useRef(true);

  const refresh = useCallback(async () => {
    if (!code) return;
    try {
      const s = await rooms.state<G>(code, player);
      if (!alive.current) return;
      failingSince.current = null;
      setConn('ok');
      setState(s);
    } catch {
      if (!alive.current) return;
      const now = Date.now();
      if (failingSince.current == null) failingSince.current = now;
      setConn(now - failingSince.current > 30000 ? 'lost' : 'reconnecting');
    }
  }, [code, player]);

  useEffect(() => {
    alive.current = true;
    setState(null);
    setConn('ok');
    failingSince.current = null;
    if (!code) return;
    void refresh();
    const id = window.setInterval(() => void refresh(), intervalMs);
    const onOnline = () => void refresh();
    window.addEventListener('online', onOnline);
    return () => {
      alive.current = false;
      window.clearInterval(id);
      window.removeEventListener('online', onOnline);
    };
  }, [code, refresh, intervalMs]);

  return { state, conn, refresh };
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return online;
}
