// Help: one conversation between a player and the founder (support_* on the server).
// The player writes from the Help sheet; the founder answers from the dashboard.
import { useEffect, useState } from 'react';
import { onlineConfigured, rpc } from './online/api';
import { getData } from './store/store';

export interface HelpMessage {
  id: number;
  /** true: the player wrote it. false: a reply from Prime. */
  mine: boolean;
  body: string;
  at: string;
}
export interface HelpThread {
  messages: HelpMessage[];
  unread: number;
}
export type SendResult = 'ok' | 'empty' | 'long' | 'slow' | 'player' | 'offline';

const subs = new Set<(n: number) => void>();
let unread = 0;
let lastCheck = 0;

function setUnread(n: number) {
  unread = n;
  subs.forEach((f) => f(n));
}

export async function fetchHelp(markRead: boolean): Promise<HelpThread | null> {
  const d = getData();
  if (!onlineConfigured || !d.profile.name) return null;
  try {
    const r = await rpc<HelpThread>('support_thread', { p_player: d.profile.deviceId, p_mark: markRead });
    if (!r) return null;
    setUnread(markRead ? 0 : r.unread ?? 0);
    lastCheck = Date.now();
    return { messages: Array.isArray(r.messages) ? r.messages : [], unread: r.unread ?? 0 };
  } catch {
    return null;
  }
}

export async function sendHelp(body: string): Promise<SendResult> {
  const d = getData();
  if (!onlineConfigured) return 'offline';
  try {
    const r = await rpc<string>('support_send', { p_player: d.profile.deviceId, p_body: body });
    return (r as SendResult) || 'offline';
  } catch {
    return 'offline';
  }
}

/** Replies from Prime not read yet, for the dot on the Help buttons. Checks at most every 2 minutes. */
export function useHelpUnread(): number {
  const [n, setN] = useState(unread);
  useEffect(() => {
    subs.add(setN);
    if (Date.now() - lastCheck > 120_000) void fetchHelp(false);
    return () => {
      subs.delete(setN);
    };
  }, []);
  return n;
}
