// Points, the daily streak, Recent games, All your games and the leaderboards.
// Markup lives in src/views (ported from the design); this file feeds it data.
import { LEADERBOARD } from '../app/features';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { StreakSheetView } from '../views/StreakSheet';
import { HistoryView } from '../views/History';
import { HelpFab } from '../ui/Help';
import { useHelpUnread } from '../app/support';
import { LeaderboardView } from '../views/Leaderboard';
import { GuessLeadersView } from '../views/GuessLeaders';
import { XLeadersView } from '../views/XLeaders';
import { WallsLeadersView } from '../views/WallsLeaders';
import { PointsView } from '../views/Points';
import { AVATAR_NAMES } from '../ui/Avatar';
import { cardPng, download, sharePng } from '../app/share';
import { inviteLink } from '../app/invite';
import { at, claimDay, claimToday, getData, liveStreak, localDay, useData, weekPoints, type Data, type HistoryItem } from '../app/store/store';
import { streakPoints } from '../games/points';
import { syncStreak } from '../app/streak';
import { useBoard, type BoardGame, type BoardPeriod, type BoardRank, type BoardRow, type BoardScope } from '../app/leaders';
import { useFx } from '../app/feedback';
import { holdPopups } from '../app/popups';
import { askReminders } from '../app/remind';
import { useChallengeBoard } from './challenge';

const fmt = (n: number) => n.toLocaleString('en-US');
const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/** Back to wherever the player came from, else `home`. */
export function useBack(home: string) {
  const navigate = useNavigate();
  return () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(home, { replace: true });
  };
}

// ---------------------------------------------------------------- Home: points pill, streak card, streak pop-up

/** The 7 days around today's streak day: 1–7, 8–14, … */
function streakWindow(day: number) {
  const cycle = day > 0 ? ((day - 1) % 7) + 1 : 0;
  const start = day > 0 ? day - cycle + 1 : 1;
  return Array.from({ length: 7 }, (_, i) => {
    const n = start + i;
    const { points, bonus } = streakPoints(n);
    return { n, pts: points, bonus, done: n <= day, today: n === day, gift: bonus > 0 && n > day };
  });
}

export function homeStreakVals(d: Data) {
  const { day, claimedToday } = liveStreak(d);
  const week = weekPoints(d);
  const dots = streakWindow(day).map((x) => ({ done: x.done, today: x.today && claimedToday, gift: x.gift }));
  const cycle = day > 0 ? ((day - 1) % 7) + 1 : 0;
  return {
    pts: fmt(week),
    ptsAria: `${fmt(week)} points this week. Open ${LEADERBOARD ? 'the leaderboard' : 'your scores'}`,
    streakTitle: day > 0 ? `${day}-day streak` : 'Start a streak',
    streakSub: claimedToday ? `+${d.daily.todayPoints} pts today` : 'Tap to claim today’s points',
    streakAria: day > 0 ? `${day}-day streak, day ${cycle} of 7. Open your streak` : 'Daily streak. Open your streak',
    dots,
  };
}

/** Opens the streak pop-up on Home until today has been claimed. */
export function useDailyStreak(): { open: boolean; show: () => void; hide: () => void } {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const d = getData();
    if (!d.profile.name) return;
    void syncStreak();
    if (d.daily.lastClaimed !== localDay(new Date())) setOpen(true);
  }, []);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
}

/**
 * The streak pop-up. Before today is claimed its one button claims the day's
 * points and closes it; after that it only shows the day as claimed.
 */
export function StreakSheet({ onClose }: { onClose: () => void }) {
  const d = useData();
  const fx = useFx();
  const [justClaimed, setJustClaimed] = useState(0);
  useEffect(() => {
    holdPopups(true);
    return () => holdPopups(false);
  }, []);
  useEffect(() => {
    if (!justClaimed) return;
    const t = window.setTimeout(onClose, 650);
    return () => window.clearTimeout(t);
  }, [justClaimed, onClose]);
  const claimed = d.daily.lastClaimed === localDay(new Date());
  // Before claiming: the day that claiming would give (yesterday + 1, or Day 1 after a gap).
  const n = claimed ? Math.max(1, d.daily.day) : claimDay(d).claim.day;
  const { points, bonus } = streakPoints(n);
  const gain = points + bonus;
  const next = streakPoints(n + 1).points;
  const nextBonusDay = n < 7 ? 7 : n < 30 ? 30 : 0;
  const days = streakWindow(n).map((x) => (x.n === n && !claimed ? { ...x, done: false, gift: false, pending: true } : x));
  let btnLabel = `Claim +${gain} points`;
  if (justClaimed) btnLabel = `+${justClaimed} points added ✓`;
  else if (claimed) btnLabel = `Claimed for today ✓ · +${d.daily.todayPoints || gain}`;
  const green = claimed;
  return (
    <StreakSheetView
      v={{
        burst: `+${gain}`,
        title: n === 1 ? 'Day 1! Your streak starts' : `Day ${n}! You’re on fire`,
        rowAria: `Streak rewards, day ${((n - 1) % 7) + 1} of 7`,
        days,
        tomorrow: next,
        nextBonus: nextBonusDay ? streakPoints(nextBonusDay).bonus : 0,
        nextBonusDay,
        btnLabel,
        btnBg: green ? '#E3F7EA' : '#1B1830',
        btnFg: green ? '#157A43' : '#FFFFFF',
        collect: () => {
          if (claimed) return justClaimed ? undefined : onClose();
          const r = claimToday();
          void syncStreak();
          askReminders();
          fx('win');
          fx('buzz-tap');
          setJustClaimed(r.points + r.bonus || gain);
        },
        // Before claiming, the claim button is the only way on.
        close: claimed && !justClaimed ? onClose : undefined,
      }}
    />
  );
}

// ---------------------------------------------------------------- Recent games and All your games

const GAME_NAME: Record<string, string> = { guessing: 'Guessing', xo: 'XO', walls: 'Walls' };
const TILE: Record<string, string> = { guessing: '#EEEAFE', xo: '#F3F0FF', walls: '#FFF6D6' };
const PILL = { win: ['Won', '#E3F7EA', '#157A43'], lose: ['Lost', '#F5F5F7', '#6B6785'], draw: ['Draw', '#EEEAFE', '#4B3FA8'] } as const;
const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function levelLabel(game: string, level?: string) {
  if (!level) return '';
  if (game === 'guessing' && level === 'medium') return 'Normal';
  return level[0].toUpperCase() + level.slice(1);
}

export function gameTitle(h: HistoryItem) {
  const g = GAME_NAME[h.game] ?? h.game;
  if (h.mode === 'friend') return `${g} · Online${h.opponentName ? ` with ${h.opponentName}` : ''}`;
  const lv = levelLabel(h.game, h.level);
  return lv ? `${g} · ${lv}` : g;
}

/** "Today", "Yesterday", "Sunday" (this week), else "12 Dec". */
export function dayLabel(at: Date, now = new Date(), short = false) {
  const days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - new Date(at.getFullYear(), at.getMonth(), at.getDate()).getTime()) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return short ? WEEKDAY[at.getDay()].slice(0, 3) : WEEKDAY[at.getDay()];
  return `${at.getDate()} ${MONTH[at.getMonth()]}${at.getFullYear() === now.getFullYear() ? '' : ' ' + at.getFullYear()}`;
}
const clock = (at: Date) => `${at.getHours()}:${String(at.getMinutes()).padStart(2, '0')}`;

function gameRow(h: HistoryItem, i: number) {
  const [result, pillBg, pillFg] = PILL[h.result];
  return {
    isGuess: h.game === 'guessing',
    isXO: h.game === 'xo',
    isWalls: h.game === 'walls',
    tile: TILE[h.game] ?? '#F5F5F7',
    title: gameTitle(h),
    result,
    pillBg,
    pillFg,
    pts: `+${h.points} pts`,
    d: Math.min(i, 8) * 40 + 'ms',
  };
}

/** The 5 newest games, for Scores. */
export function recentRows(d: Data, now = new Date()) {
  return d.history.slice(0, 5).map((h, i) => {
    const at = new Date(h.at);
    return { ...gameRow(h, i), detail: `${dayLabel(at, now, true)}, ${clock(at)}${h.detail ? ' · ' + h.detail : ''}`, line: i === 0 ? '0' : '1px solid #EAEAEE' };
  });
}

function rate(d: Data, game: string) {
  const s = d.games[game]?.scores;
  const played = s?.played ?? 0;
  const pc = (n: number) => (played ? Math.round((n / played) * 100) : 0);
  const won = pc(s?.won ?? 0);
  const draw = game === 'xo' ? pc(s?.draws ?? 0) : 0;
  const lost = played ? Math.max(0, 100 - won - draw) : 0;
  const aria = played
    ? game === 'xo'
      ? `${won} percent won, ${draw} percent draw, ${lost} percent lost`
      : `${won} percent won, ${lost} percent lost`
    : 'No games yet';
  return { played: played === 1 ? '1 game played' : `${played} games played`, won, draw, lost, aria, n: played };
}

type Filter = 'all' | 'guessing' | 'xo' | 'walls';

/** All your games (/history) */
export function History() {
  const d = useData();
  const back = useBack('/scores');
  const [filter, setFilter] = useState<Filter>('all');
  const now = new Date();
  const list = d.history.filter((h) => filter === 'all' || h.game === filter);
  let last = '';
  const games = list.map((h, i) => {
    const at = new Date(h.at);
    const head = dayLabel(at, now);
    const hasHead = head !== last;
    last = head;
    return {
      ...gameRow(h, i),
      hasHead,
      head,
      headLine: i === 0 ? '0' : '1px solid #EAEAEE',
      detail: `${clock(at)}${h.detail ? ' · ' + h.detail : ''}`,
      line: hasHead ? '0' : '1px solid #EAEAEE',
      d: Math.min(i, 8) * 30 + 'ms',
    };
  });
  const filters = (
    [
      ['all', 'All'],
      ['guessing', 'Guessing'],
      ['xo', 'XO'],
      ['walls', 'Walls'],
    ] as [Filter, string][]
  ).map(([id, label]) => ({
    label,
    on: filter === id ? 'true' : 'false',
    bg: filter === id ? '#1B1830' : '#FFFFFF',
    fg: filter === id ? '#FFFFFF' : '#1B1830',
    bd: filter === id ? '#1B1830' : '#EAEAEE',
    pick: () => setFilter(id),
  }));
  const wr = { guess: rate(d, 'guessing'), xo: rate(d, 'xo'), walls: rate(d, 'walls') };
  const total = wr.guess.n + wr.xo.n + wr.walls.n;
  return (
    <HistoryView
      v={{
        on: { Scores: back },
        wr,
        totalLabel: total === 1 ? '1 game in all' : `${total} games in all`,
        filters,
        games,
        countLabel: list.length ? `${list.length} shown · newest first` : 'No games yet',
        empty: list.length === 0,
      }}
    />
  );
}

/** How points work (/points) */
export function PointsInfo() {
  const back = useBack(LEADERBOARD ? '/leaderboard' : '/scores');
  return <PointsView v={{ on: { Leaderboard: back } }} />;
}

// ---------------------------------------------------------------- Leaderboards

const TINT: Record<string, string> = { Pip: '#EEEAFE', Ex: '#F3F0FF', Oh: '#EEEAFE', Tri: '#FFF6D6', Bun: '#FFEFE7', Cubo: '#E6F7EC' };
const PLAB: Record<BoardPeriod, string> = { week: 'This week', month: 'This month', year: 'This year', all: 'All time' };
const SINCE: Record<BoardPeriod, string> = { week: 'this week', month: 'this month', year: 'this year', all: '' };
const GL: Record<BoardGame, string> = { all: 'All games', guessing: 'Guessing', xo: 'XO', walls: 'Walls' };
const GD: Record<BoardGame, string> = { all: '#1B1830', guessing: '#B7ACFA', xo: '#8C7DEB', walls: '#FFC94D' };

function av(i: number | null) {
  const name = i === null ? '' : AVATAR_NAMES[i] ?? AVATAR_NAMES[0];
  const o: Record<string, unknown> = { bg: TINT[name] ?? '#F5F5F7', ring: '#FFFFFF' };
  AVATAR_NAMES.forEach((k, j) => (o['a' + j] = k === name));
  return o;
}

const winsText = (n: number) => plural(n, 'win');

/** The small line under a name ('' when there is nothing to add). */
function extra(game: BoardGame, r: BoardRow) {
  if (game === 'all') return `${r.streakPoints} streak pts`;
  if (game === 'guessing') return r.best ? `best ${plural(r.best, 'try', 'tries')}` : '';
  if (game === 'xo') return plural(r.draws, 'draw');
  return r.best ? `fastest ${plural(r.best, 'move')}` : '';
}
const join = (...parts: string[]) => parts.filter(Boolean).join(' · ');

export interface BoardOpts {
  game: BoardGame;
  period: BoardPeriod;
  scope: BoardScope;
  rank: BoardRank;
}

interface ShareState {
  open: boolean;
  shared: boolean;
  saved: boolean;
}
const posterNode: { el: HTMLElement | null } = { el: null };
/** "primegame/?ref=tobi" */
function shortLink(username: string) {
  const u = new URL(inviteLink(username));
  return (u.pathname.replace(/^\/|\/$/g, '') || u.host) + '/?ref=' + username;
}

/** Tapping your rank bar: the rank picture (dark indigo; purple at #1) with Share and Download. */
function rankPoster(o: BoardOpts, me: BoardRow | null, meSub: string, username: string, st: ShareState, set: (s: ShareState) => void, inCh = false) {
  const first = me?.rank === 1;
  const byWins = o.rank === 'wins';
  const rankTxt = me ? `#${me.rank}` : '–';
  const pts = me ? fmt(me.points) : '0';
  const wins = me ? String(me.wins) : '0';
  const file = `prime-rank-${username}.png`;
  const png = () => (posterNode.el ? cardPng(posterNode.el, { width: 1080 }) : Promise.resolve(null));
  const link = inviteLink(username, 'rank');
  const cta = first ? 'Think you can beat me? ' : 'Catch me if you can: ';
  return {
    shareOpen: st.open,
    openShare: () => me && set({ open: true, shared: false, saved: false }),
    closeShare: () => set({ ...st, open: false }),
    posterRef: (el: HTMLElement | null) => (posterNode.el = el),
    posterTitle: first ? (byWins ? 'Top wins' : 'Top performer') : 'My rank · ' + (byWins ? 'wins' : 'points'),
    posterScope: `${inCh ? '₦20,000 Challenge' : PLAB[o.period]} · ${o.game === 'all' ? 'all games' : GL[o.game]} · ${o.scope === 'friends' ? 'with friends' : 'everyone'}`,
    posterBg: first ? 'linear-gradient(160deg, #7A68E6 0%, #6A58D6 45%, #4B3FA8 100%)' : 'linear-gradient(160deg, #2E2670 0%, #231E4A 50%, #1B1830 100%)',
    posterSoft: first ? '#E4DFFF' : '#CFC7FB',
    posterMove: !inCh && !first && me?.change !== undefined && me.change > 0 && o.period !== 'all',
    posterCta: cta,
    meRankBig: rankTxt,
    posterPts: pts,
    posterWins: wins,
    posterLink: shortLink(username),
    posterAria: `${first ? 'Number 1' : 'Rank ' + rankTxt} on Prime Games: @${username}, ${pts} points, ${wins} wins`,
    shLabel: st.shared ? 'Shared ✓' : 'Share',
    shBg: st.shared ? '#E3F7EA' : '#1B1830',
    shFg: st.shared ? '#157A43' : '#FFFFFF',
    svLabel: st.saved ? 'Saved ✓' : 'Download',
    svBg: st.saved ? '#E3F7EA' : '#F5F5F7',
    svFg: st.saved ? '#157A43' : '#1B1830',
    shareIt: async () => {
      const r = await sharePng(await png(), file, `${cta.trim()} I’m ${rankTxt} on Prime Games.`, link);
      if (r === 'shared') set({ ...st, shared: true });
      if (r === 'saved') set({ ...st, saved: true });
    },
    saveIt: async () => {
      const b = await png();
      if (b) {
        download(b, file);
        set({ ...st, saved: true });
      }
    },
    _meSub: meSub,
  };
}

/** Shared by the Prime leaderboard and the three game leaderboards. */
function useBoardVals(o: BoardOpts, set: (p: Partial<BoardOpts & { open: string }>) => void, open: string) {
  const d = useData();
  const [share, setShare] = useState<ShareState>({ open: false, shared: false, saved: false });
  const { board, loading, failed } = useBoard(o);
  const byWins = o.rank === 'wins';
  const isAll = o.game === 'all';
  const unit = byWins ? 'wins' : 'pts';
  const valOf = (r: BoardRow) => (byWins ? String(r.wins) : fmt(r.points));
  const subOf = (r: BoardRow) => (byWins ? join(`${fmt(r.points)} pts`, extra(o.game, r)) : join(winsText(r.wins), extra(o.game, r)));
  const rows = board?.rows ?? [];
  // during the challenge every period shows the same thing: games since it started
  const inCh = !!board?.challenge;
  const perLabel = (p: BoardPeriod) => (inCh ? 'Challenge' : PLAB[p]);
  const list = rows.map((r, i) => ({
    ...av(r.avatar),
    rank: String(r.rank),
    name: r.me ? `${at(r.name)} (you)` : at(r.name),
    sub: subOf(r),
    value: valOf(r),
    unit,
    bd: r.me ? '#B7ACFA' : 'transparent',
    rowBg: r.me ? '#F7F5FF' : 'transparent',
    d: Math.min(i, 10) * 40 + 'ms',
  }));
  const c0 = rows[0];
  const champ = c0
    ? {
        ...av(c0.avatar),
        ring: '#B7ACFA',
        label: byWins ? 'Top wins' : 'Top performer',
        name: c0.me ? `${at(c0.name)} (you)` : at(c0.name),
        big: valOf(c0),
        unit,
        sub: subOf(c0),
        aria: '',
      }
    : null;
  if (champ) champ.aria = `Number 1. ${champ.label}: ${champ.name}, ${champ.big} ${champ.unit}`;

  const me = board?.me ?? null;
  const since = SINCE[o.period];
  let meSub = 'Keep playing to climb';
  if (inCh) meSub = 'Since the challenge started';
  else if (me?.change !== undefined) {
    const c = me.change;
    meSub = c > 0 ? `↑ ${plural(c, 'place')} ${since}` : c < 0 ? `↓ ${plural(-c, 'place')} ${since}` : `Same place as last ${o.period}`;
  } else if (o.period === 'all') meSub = 'Since you joined';

  let note = '';
  if (!board && loading) note = 'Loading the leaderboard…';
  else if (!board && failed) note = 'You’re offline. The leaderboard comes back when you’re online.';
  else if (o.scope === 'friends' && rows.length <= 1) note = 'Play a friend online and they show up here.';
  else if (rows.length === 0) note = inCh ? 'Nobody has played since the challenge started. Be the first!' : 'Nobody has played yet. Be the first!';

  const scopes = (
    [
      ['everyone', 'Everyone'],
      ['friends', 'Friends'],
    ] as [BoardScope, string][]
  ).map(([id, label]) => ({
    label,
    on: o.scope === id ? 'true' : 'false',
    bg: o.scope === id ? '#FFFFFF' : 'transparent',
    fg: o.scope === id ? '#1B1830' : '#6B6785',
    sh: o.scope === id ? '0 1px 3px rgba(27,24,48,.12)' : 'none',
    pick: () => set({ scope: id }),
  }));
  const ranks = (
    [
      ['pts', '★ Points'],
      ['wins', '🏆 Wins'],
    ] as [BoardRank, string][]
  ).map(([id, label]) => ({
    label,
    on: o.rank === id ? 'true' : 'false',
    bg: o.rank === id ? '#FFFFFF' : 'transparent',
    fg: o.rank === id ? '#1B1830' : '#CFC7FB',
    pick: () => set({ rank: id }),
  }));
  const periods = ((inCh ? [o.period] : ['week', 'month', 'year', 'all']) as BoardPeriod[]).map((id) => ({
    label: perLabel(id),
    on: o.period === id ? 'true' : 'false',
    bg: o.period === id ? '#F7F5FF' : 'transparent',
    fw: o.period === id ? 700 : 500,
    tick: o.period === id ? 1 : 0,
    dot: 'transparent',
    pick: () => set({ period: id, open: '' }),
  }));
  const games = (['all', 'guessing', 'xo', 'walls'] as BoardGame[]).map((id) => ({
    label: GL[id],
    on: o.game === id ? 'true' : 'false',
    bg: o.game === id ? '#F7F5FF' : 'transparent',
    fw: o.game === id ? 700 : 500,
    tick: o.game === id ? 1 : 0,
    dot: GD[id],
    pick: () => set({ game: id, open: '' }),
  }));
  return {
    scopes,
    ranks,
    periods,
    games,
    periodLabel: perLabel(o.period),
    periodOpen: open === 'period',
    periodOpenChev: open === 'period' ? 180 : 0,
    togglePeriod: () => set({ open: open === 'period' ? '' : 'period' }),
    gameLabel: GL[o.game],
    gameOpen: open === 'game',
    gameOpenChev: open === 'game' ? 180 : 0,
    toggleGame: () => set({ open: open === 'game' ? '' : 'game' }),
    champ,
    listTitle: (byWins ? 'Top wins · ' : 'Top performer · ') + (isAll ? 'all games' : GL[o.game]),
    rows: list.slice(1),
    note,
    meShow: !!me,
    meName: at(d.profile.username ?? d.profile.name),
    meAvatar: d.profile.avatar,
    meBg: av(d.profile.avatar).bg,
    meRank: me ? `#${me.rank}` : '',
    meSub,
    meValue: me ? valOf(me) : '',
    meUnit: unit,
    ...rankPoster(o, me, meSub, d.profile.username ?? 'player', share, setShare, inCh),
  };
}

function useBoardState(game: BoardGame) {
  const [s, setS] = useState<BoardOpts & { open: string }>({ game, period: 'week', scope: 'everyone', rank: 'pts', open: '' });
  return [s, (p: Partial<BoardOpts & { open: string }>) => setS((cur) => ({ ...cur, ...p }))] as const;
}

/** Prime leaderboard (/leaderboard): every game, points or wins. */
export function Leaderboard() {
  const back = useBack('/home');
  const [s, set] = useBoardState('all');
  const v = useBoardVals(s, set, s.open);
  const ch = useChallengeBoard();
  const navigate = useNavigate();
  const unread = useHelpUnread();
  return (
    <LeaderboardView
      v={{
        ...v,
        challenge: ch.banner,
        challengeSheet: ch.sheet,
        help: <HelpFab unread={unread} onOpen={() => navigate('/help')} />,
        on: { Scores: back },
      }}
    />
  );
}

/** One game's leaderboard (/leaderboard/guessing|xo|walls), from the 🏆 on its start screen. */
export function GameLeaderboard({ game }: { game: 'guessing' | 'xo' | 'walls' }) {
  const start = { guessing: '/play/guessing', xo: '/play/xo', walls: '/play/walls' }[game];
  const back = useBack(start);
  const [s, set] = useBoardState(game);
  const v = useBoardVals(s, set, s.open);
  const vals = { ...v, on: { 'Guess-Start': back, 'X-Who': back, 'Walls-Start': back } };
  if (game === 'guessing') return <GuessLeadersView v={vals} />;
  if (game === 'xo') return <XLeadersView v={vals} />;
  return <WallsLeadersView v={vals} />;
}
