// The daily streak, on the server. The phone claims the day at once (so it
// works offline) and the server confirms it; until then the day waits in
// daily.unsent and is sent again the next time the app is online.
import { confirmDay, getData, localDay, update, type ClaimResult } from './store/store';
import { onlineConfigured, rpc } from './online/api';

export function timeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Lagos';
  } catch {
    return 'Africa/Lagos';
  }
}

let sending = false;

export async function syncStreak(): Promise<void> {
  const d = getData();
  const day = d.daily.unsent;
  if (!day || !onlineConfigured || !d.profile.name || sending) return;
  sending = true;
  try {
    const r = await rpc<Partial<ClaimResult> & { error?: string }>('streak_claim', {
      p_player: d.profile.deviceId,
      p_day: day,
      p_tz: timeZone(),
      p_name: d.profile.name,
      p_avatar: d.profile.avatar,
    });
    const now = new Date();
    update((x) => {
      if (x.daily.unsent !== day) return x;
      if (r && typeof r.day === 'number' && day === localDay(now)) {
        return confirmDay(x, { day: r.day, points: r.points ?? 0, bonus: r.bonus ?? 0, already: !!r.already }, now);
      }
      // Stored (or refused as too old): either way it is done.
      return { ...x, daily: { ...x.daily, unsent: null } };
    });
  } catch {
    /* offline: kept for next time */
  } finally {
    sending = false;
  }
}
