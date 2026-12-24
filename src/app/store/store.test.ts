import { describe, expect, it } from 'vitest';
import {
  STORAGE_KEY, applyResult, claimDay, confirmDay, defaults, liveStreak, loadData, parse, resetAllScores, resetGameScores, totals, weekPoints, type Data, type KV,
} from './store';

function fakeKV(init: Record<string, unknown> = {}): KV & { map: Map<string, string> } {
  const map = new Map(Object.entries(init).map(([k, v]) => [k, JSON.stringify(v)]));
  return { map, getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v), removeItem: (k) => void map.delete(k) };
}

const base = (): Data => defaults();

describe('scores (brief §11.2–4)', () => {
  it('recordResult updates played/won/lost/draws and the streak', () => {
    let d = base();
    d = applyResult(d, 'guessing', 'win', { best: 3 });
    expect(d.games.guessing.scores).toMatchObject({ played: 1, won: 1, lost: 0, draws: 0, best: 3 });
    expect(d.streak).toBe(1);
    d = applyResult(d, 'guessing', 'win', { best: 5 });
    expect(d.games.guessing.scores.best).toBe(3);
    expect(d.streak).toBe(2);
    d = applyResult(d, 'xo', 'draw');
    expect(d.streak).toBe(2);
    expect(d.games.xo.scores).toMatchObject({ played: 1, draws: 1 });
    d = applyResult(d, 'guessing', 'lose');
    expect(d.streak).toBe(0);
    expect(d.games.guessing.scores).toMatchObject({ played: 3, won: 2, lost: 1 });
    expect(typeof d.games.guessing.scores.lastPlayedAt).toBe('string');
  });

  it('a loss never sets a best score', () => {
    const d = applyResult(base(), 'guessing', 'lose', { best: 1 });
    expect(d.games.guessing.scores.best).toBeUndefined();
  });

  it('overallTotals adds up all games', () => {
    let d = base();
    d = applyResult(d, 'guessing', 'win');
    d = applyResult(d, 'guessing', 'lose');
    d = applyResult(d, 'xo', 'win');
    expect(totals(d)).toEqual({ played: 3, won: 2, streak: 1 });
  });

  it('reset all clears every game; reset one clears only that game', () => {
    let d = base();
    d = applyResult(d, 'guessing', 'win');
    d = applyResult(d, 'xo', 'win');
    const one = resetGameScores(d, 'guessing');
    expect(one.games.guessing.scores.played).toBe(0);
    expect(one.games.xo.scores.played).toBe(1);
    expect(one.streak).toBe(0);
    const all = resetAllScores(d);
    expect(all.games.guessing.scores.played).toBe(0);
    expect(all.games.xo.scores.played).toBe(0);
    expect(all.streak).toBe(0);
    expect(all.profile).toEqual(d.profile);
    expect(all.settings).toEqual(d.settings);
  });
});

describe('stamps, streaks and last played', () => {
  it('unlocks FIRST WIN, IN 3 TRIES and 3 XO WINS IN A ROW', () => {
    let d = base();
    d = applyResult(d, 'guessing', 'win', { best: 5 });
    expect(d.stamps).toEqual(['first-win']);
    expect(d.lastPlayedGameId).toBe('guessing');
    d = applyResult(d, 'guessing', 'win', { best: 3 });
    expect(d.stamps).toEqual(['first-win', 'in-3-tries']);
    d = applyResult(d, 'xo', 'win');
    d = applyResult(d, 'xo', 'draw');
    d = applyResult(d, 'xo', 'win');
    expect(d.stamps).not.toContain('xo-3-row');
    d = applyResult(d, 'xo', 'win');
    expect(d.games.xo.scores.streak).toBe(3);
    expect(d.stamps).toEqual(['first-win', 'in-3-tries', 'xo-3-row']);
    expect(d.lastPlayedGameId).toBe('xo');
    d = applyResult(d, 'xo', 'lose');
    expect(d.games.xo.scores.streak).toBe(0);
  });

  it('Walls keeps the fewest moves and unlocks WIN WITH 3 WALLS LEFT', () => {
    let d = base();
    d = applyResult(d, 'walls', 'win', { best: 14, wallsLeft: 2 });
    expect(d.stamps).toEqual(['first-win']);
    d = applyResult(d, 'walls', 'lose');
    d = applyResult(d, 'walls', 'win', { best: 11, wallsLeft: 3 });
    d = applyResult(d, 'walls', 'win', { best: 20, wallsLeft: 6 });
    expect(d.games.walls.scores).toMatchObject({ played: 4, won: 3, lost: 1, best: 11 });
    expect(d.stamps).toEqual(['first-win', 'walls-3-left']);
    // the stamp survives a reload
    expect(parse(JSON.parse(JSON.stringify(d))).stamps).toContain('walls-3-left');
  });
});

describe('moving old data (brief §11.5)', () => {
  const oldPrime = {
    player: { name: 'Ada' },
    settings: { sound: false, vibration: true, animations: false, textSize: 'large' },
    levelId: 'medium',
    stats: { played: 14, wins: 9, bestTries: { easy: 2, hard: 1 } },
    deviceId: '11111111-2222-4333-8444-555555555555',
  };
  const oldXo = { player: { name: 'Bola' }, settings: { level: 'hard', first: 'me' }, stats: { played: 10, wins: 6, losses: 1, draws: 3 } };

  it('copies name, scores and settings, then removes the old keys', () => {
    const kv = fakeKV({ 'prime:v1': oldPrime, 'xo:v1': oldXo });
    const d = loadData(kv);
    expect(d.profile.name).toBe('Ada'); // first one wins
    expect(d.profile.deviceId).toBe(oldPrime.deviceId);
    expect(d.games.guessing.scores).toMatchObject({ played: 14, won: 9, lost: 5, draws: 0, best: 1 });
    expect(d.games.guessing.settings.level).toBe('medium');
    expect(d.games.xo.scores).toMatchObject({ played: 10, won: 6, lost: 1, draws: 3 });
    expect(d.games.xo.settings).toMatchObject({ level: 'hard', first: 'me' });
    expect(d.settings).toMatchObject({ sound: false, animations: false, textScale: 1 });
    expect(kv.map.has('prime:v1')).toBe(false);
    expect(kv.map.has('xo:v1')).toBe(false);
    expect(JSON.parse(kv.map.get(STORAGE_KEY)!).profile.name).toBe('Ada');
  });

  it('does not overwrite a name already saved in the app', () => {
    const existing = { ...base(), profile: { name: 'Chidi', deviceId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee', avatar: 0 } };
    const kv = fakeKV({ [STORAGE_KEY]: existing, 'prime:v1': oldPrime });
    const d = loadData(kv);
    expect(d.profile.name).toBe('Chidi');
    expect(d.profile.deviceId).toBe('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee');
    expect(d.games.guessing.scores.played).toBe(14);
  });

  it('runs only once', () => {
    const kv = fakeKV({ 'prime:v1': oldPrime });
    loadData(kv);
    const again = loadData(kv);
    expect(again.games.guessing.scores.played).toBe(14);
  });

  it('first open: no name, default settings', () => {
    const d = loadData(fakeKV());
    expect(d.profile.name).toBeNull();
    expect(d.profile.avatar).toBe(0);
    expect(d.settings.textScale).toBe(0);
    expect(d.lastPlayedGameId).toBeNull();
    expect(d.stamps).toEqual([]);
  });

  it('reads the old text size and keeps a valid avatar', () => {
    const d = parse({ profile: { name: 'Ada', avatar: 4 }, settings: { textSize: 'large' } });
    expect(d.settings.textScale).toBe(1);
    expect(d.profile.avatar).toBe(4);
    expect(parse({ profile: { avatar: 9 } }).profile.avatar).toBe(0);
    expect(parse({ settings: { textScale: 2 } }).settings.textScale).toBe(2);
  });

  it('bad saved data never crashes and keeps what it can', () => {
    expect(parse('nope').profile.name).toBeNull();
    const d = parse({ profile: { name: 'Ada' }, games: { guessing: { scores: { played: -3, won: 'x' } } }, streak: 'a' });
    expect(d.profile.name).toBe('Ada');
    expect(d.games.guessing.scores).toEqual({ played: 0, won: 0, lost: 0, draws: 0 });
    expect(d.stamps).toEqual([]);
    expect(d.streak).toBe(0);
    const kv = fakeKV();
    kv.map.set(STORAGE_KEY, '{broken');
    expect(loadData(kv).profile.name).toBeNull();
  });
});

describe('points, history and the daily streak', () => {
  const at = (s: string) => new Date(s);
  it('a round adds a history line with its points, newest first', () => {
    let d = defaults();
    d = applyResult(d, 'walls', 'win', { mode: 'computer', level: 'medium', moves: 12, wallsLeft: 5, detail: '12 moves' }, at('2026-12-22T09:40:00'));
    d = applyResult(d, 'xo', 'draw', { mode: 'computer', level: 'medium', detail: 'full board' }, at('2026-12-22T09:50:00'));
    expect(d.history.map((h) => [h.game, h.points, h.detail])).toEqual([
      ['xo', 5, 'full board'],
      ['walls', 55, '12 moves'],
    ]);
    expect(d.points.total).toBe(60);
    expect(d.points.week).toBe(60);
  });
  it('one-phone games earn nothing; rounds without a mode stay out of the history', () => {
    let d = applyResult(defaults(), 'xo', 'win', { mode: 'phone' });
    expect(d.history[0].points).toBe(0);
    d = applyResult(d, 'xo', 'win');
    expect(d.history.length).toBe(1);
  });
  it('caps game points at 700 an hour', () => {
    let d = defaults();
    const t = (i: number) => at(`2026-12-22T10:${String(i).padStart(2, '0')}:00`);
    for (let i = 0; i < 21; i++) d = applyResult(d, 'walls', 'win', { mode: 'friend', wallsLeft: 0 }, t(i));
    expect(d.points.total).toBe(700); // 20 × 35 = 700, then 0 of the 21st's 35
    expect(d.history[0].points).toBe(0);
    d = applyResult(d, 'walls', 'win', { mode: 'friend' }, at('2026-12-22T10:30:00'));
    expect(d.history[0].points).toBe(0);
    d = applyResult(d, 'walls', 'win', { mode: 'friend' }, at('2026-12-22T11:30:00'));
    expect(d.history[0].points).toBe(35);
  });
  it('keeps the last 200 games', () => {
    let d = defaults();
    for (let i = 0; i < 205; i++) d = applyResult(d, 'xo', 'lose', { mode: 'computer', level: 'easy' }, new Date(2026, 0, 1, 0, i * 70));
    expect(d.history.length).toBe(200);
  });
  it('a new week starts from 0 on Monday', () => {
    let d = applyResult(defaults(), 'xo', 'win', { mode: 'friend' }, at('2026-12-20T12:00:00')); // Sunday
    expect(weekPoints(d, at('2026-12-20T20:00:00'))).toBe(25);
    expect(weekPoints(d, at('2026-12-21T08:00:00'))).toBe(0); // Monday
    d = applyResult(d, 'xo', 'win', { mode: 'friend' }, at('2026-12-21T09:00:00'));
    expect(d.points.week).toBe(25);
    expect(d.points.total).toBe(50);
  });
  it('the streak: once a day, +1 after yesterday, back to Day 1 after a gap', () => {
    let d = defaults();
    let r = claimDay(d, at('2026-12-20T08:00:00'));
    expect(r.claim).toEqual({ day: 1, points: 5, bonus: 0, already: false });
    d = r.data;
    r = claimDay(d, at('2026-12-20T22:00:00'));
    expect(r.claim.already).toBe(true);
    expect(r.data.points.total).toBe(5);
    d = claimDay(d, at('2026-12-21T07:00:00')).data;
    expect(d.daily.day).toBe(2);
    expect(d.points.total).toBe(15);
    d = claimDay(d, at('2026-12-23T07:00:00')).data; // skipped the 22nd
    expect(d.daily.day).toBe(1);
  });
  it('Day 7 adds the +50 bonus', () => {
    let d = defaults();
    for (let i = 0; i < 7; i++) d = claimDay(d, new Date(2026, 11, 1 + i, 9)).data;
    expect(d.daily.day).toBe(7);
    expect(d.daily.todayPoints).toBe(35 + 50);
  });
  it('the server answer wins over the phone guess', () => {
    let d = claimDay(defaults(), at('2026-12-22T08:00:00')).data;
    d = confirmDay(d, { day: 4, points: 20, bonus: 0, already: false }, at('2026-12-22T08:00:01'));
    expect(d.daily.day).toBe(4);
    expect(d.points.total).toBe(20);
    expect(d.daily.unsent).toBeNull();
  });
  it('old saves load with an empty history and no streak', () => {
    const d = parse({ profile: { name: 'Ada' }, games: { xo: { scores: { played: 3, won: 1 } } } });
    expect(d.history).toEqual([]);
    expect(d.daily.day).toBe(0);
    expect(d.points.total).toBe(0);
    expect(liveStreak(d).day).toBe(0);
  });
});
