// The app's own screens (Loading, Welcome, Name, Home, Scores, Settings).
// Markup lives in src/views (ported from the design); this file feeds it data.
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { askReminders, setReminders, useReminders, type RemindState } from '../app/remind';
import { useNavigate } from 'react-router';
import { SplashView } from '../views/Splash';
import { NameView } from '../views/Name';
import { HomeView } from '../views/Home';
import { ScoresView } from '../views/Scores';
import { appBuild, updateNow, type UpdateResult } from '../app/update';
import { useHelpUnread } from '../app/support';
import { SettingsView } from '../views/Settings';
import { isChristmas } from '../app/festive';
import { AVATAR_NAMES } from '../ui/Avatar';
import { STAMP_IDS, at, getData, setAvatar, setUsername, useData, useProfile, useSettings, type TextScale } from '../app/store/store';
import { checkUsername, claimUsername, cleanInput, localState, suggestions, type UState } from '../app/username';
import { onlineConfigured } from '../app/online/api';
import { myRecovery } from '../app/auth';
import { RecoverSheet } from '../ui/RecoverSheet';
import { GameCardSheet } from '../ui/GameCard';
import { takeCard } from '../app/session';
import { useFx } from '../app/feedback';
import { setNotify, useNotifyOn } from '../app/notify';
import { GAME_IDS } from '../games/registry';
import { StreakSheet, homeStreakVals, recentRows, useDailyStreak } from './points';
import { askChannelOnHome, ChallengeHome, ChannelPrompt, takeChannelPrompt } from './challenge';
import { ResultsPop, useResults } from '../ui/Results';
import { useBoard } from '../app/leaders';
import { weekPoints } from '../app/store/store';

export function greeting(now = new Date()): string {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

/** 0 · Loading. Moves on by itself after 1.8 s; a tap skips ahead. */
export function Splash() {
  const navigate = useNavigate();
  const done = useRef(false);
  const next = () => {
    if (done.current) return;
    done.current = true;
    navigate(getData().profile.username ? '/home' : '/name', { replace: true });
  };
  useEffect(() => {
    const t = window.setTimeout(next, 1800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <SplashView v={{ on: { Name: next }, xmas: isChristmas() }} />;
}

/** 1 · Pick your username (spec §6.2). No Welcome screen: Loading → here → Home. */
export function NameScreen() {
  const navigate = useNavigate();
  const profile = useProfile();
  // Older players had a free-form name: start from it, cleaned up.
  const [name, setName] = useState(() => cleanInput((profile.name ?? '').replace(/[^A-Za-z0-9_]/g, '')));
  const [st, setSt] = useState<{ for: string; state: UState; tries: string[] }>({ for: '', state: 'empty', tries: [] });
  const [busy, setBusy] = useState(false);
  const [recover, setRecover] = useState(false);
  useEffect(() => {
    const local = localState(name);
    if (local && local !== 'taken') return setSt({ for: name, state: local, tries: [] });
    setSt((x) => (x.for === name ? x : { for: name, state: 'checking', tries: [] }));
    const t = window.setTimeout(async () => {
      const r = await checkUsername(name);
      setSt((x) => (x.for === name || x.state === 'checking' ? { for: name, ...r } : x));
    }, 320);
    return () => window.clearTimeout(t);
  }, [name]);
  const state: UState = st.for === name ? st.state : 'checking';
  const done = (u: string) => {
    setUsername(u);
    askChannelOnHome(); // the WhatsApp channel pop-up, once, over Home
    askReminders(); // play reminders are on by default: the phone asks once, on this tap
    navigate('/home', { replace: true });
  };
  const claim = async () => {
    if (state !== 'ok' || busy) return;
    setBusy(true);
    const r = await claimUsername(profile.deviceId, name, profile.avatar);
    setBusy(false);
    if (r.ok) done(r.username);
    else setSt({ for: name, state: r.state, tries: r.state === 'taken' ? suggestions(name) : [] });
  };
  const ok = state === 'ok', err = state === 'bad' || state === 'taken';
  const hint = {
    empty: '3 to 15 letters, numbers or _',
    short: 'A bit longer: at least 3 characters.',
    bad: 'Only letters, numbers and _ . No spaces.',
    taken: `@${name} is taken. Try one of these:`,
    ok: `@${name} is free. It’s yours once you tap Claim.`,
    checking: 'Checking…',
    offline: 'No connection. Connect to the internet to claim a username.',
  }[state];
  return (
    <NameView
      v={{
        name,
        hint,
        showTry: state === 'taken' && st.tries.length > 0,
        tries: st.tries.map((t) => ({ u: t, pick: () => setName(t) })),
        border: err ? '#E5484D' : ok ? '#B7ACFA' : '#EAEAEE',
        hintFg: err ? '#C62F35' : ok ? '#4B3FA8' : '#6B6785',
        hintW: ok || err ? 600 : 400,
        tick: ok ? '✓' : err ? '!' : '',
        tickBg: ok ? '#8C7DEB' : '#E5484D',
        tickOp: ok || err ? 1 : 0,
        btn: busy ? 'Claiming…' : ok ? 'Claim @' + name : 'Claim username',
        btnBg: ok ? '#1B1830' : '#EAEAEE',
        btnFg: ok ? '#FFFFFF' : '#9A96AE',
        btnPe: ok && !busy ? 'auto' : 'none',
        blocked: !ok,
        onName: (e: ChangeEvent<HTMLInputElement>) => setName(cleanInput(e.target.value)),
        recoverLink: onlineConfigured,
        recover: () => setRecover(true),
        on: { Home: claim },
        overlay: recover ? (
          <RecoverSheet
            mode="recover"
            player={profile.deviceId}
            onClose={() => setRecover(false)}
            onRecovered={(p) => {
              setUsername(p.username, p.id, p.avatar);
              navigate('/home', { replace: true });
            }}
          />
        ) : null,
      }}
    />
  );
}

type UpdState = 'idle' | 'checking' | UpdateResult;

/** Settings · Check for updates: what the row says. */
function updLabels(st: UpdState) {
  const ver = `You’re on version ${appBuild()}`;
  switch (st) {
    case 'checking':
      return { updTitle: 'Checking for updates…', updSub: ver, updFg: '#6B6785', updSpin: true, updBusy: true, updPill: '' };
    case 'latest':
      return { updTitle: 'You’re up to date ✓', updSub: `${ver}, the newest one`, updFg: '#157A43', updSpin: false, updBusy: false, updPill: '' };
    case 'updating':
      return { updTitle: 'Updating…', updSub: 'A new version is coming. Prime will restart in a moment.', updFg: '#4B3FA8', updSpin: true, updBusy: true, updPill: '' };
    case 'offline':
      return { updTitle: 'Couldn’t check', updSub: 'No internet. Try again when you’re online.', updFg: '#C62F35', updSpin: false, updBusy: false, updPill: 'Retry' };
    default:
      return { updTitle: 'Check for updates', updSub: ver, updFg: '#6B6785', updSpin: false, updBusy: false, updPill: 'Update' };
  }
}

/** 3 · Home. Game cards follow the registry; an odd count leaves room for the "More games coming" tile. */
export function Home() {
  const d = useData();
  const fx = useFx();
  const on = useNotifyOn();
  const [open, setOpen] = useState(false);
  const [card, setCard] = useState(takeCard);
  const streak = useDailyStreak();
  const [channel, setChannel] = useState(takeChannelPrompt);
  const results = useResults();
  return (
    <HomeView
      v={{
        ...homeStreakVals(d),
        challenge: <ChallengeHome />,
        on: { Streak: streak.show },
        overlay: card ? (
          <GameCardSheet
            session={card}
            me={{ username: d.profile.username ?? d.profile.name ?? 'you', avatar: d.profile.avatar }}
            onClose={() => setCard(null)}
          />
        ) : results.show ? (
          <ResultsPop r={results.r!} title={results.title} onClose={results.close} />
        ) : channel ? (
          <ChannelPrompt onClose={() => setChannel(false)} />
        ) : streak.open ? (
          <StreakSheet onClose={streak.hide} />
        ) : null,
        greeting: greeting(),
        name: at(d.profile.username ?? d.profile.name),
        avatar: d.profile.avatar,
        last: d.lastPlayedGameId,
        games: GAME_IDS,
        showSoon: open,
        soonLine: on ? 'You’ll get a ping' : 'Tap to get a heads-up',
        awakeOp: on ? 1 : 0,
        zzOpacity: on ? 0 : 1,
        bell: !on,
        tick: on,
        sheetTitle: on ? 'You’re on the list!' : 'A new game is napping',
        sheetText: on ? 'We’ll send you a notification the moment it wakes up.' : 'It’s almost ready. Want a heads-up the moment it wakes up?',
        notifyLabel: on ? 'We’ll notify you' : 'Notify me when it’s here',
        notifyBg: on ? '#E3F7EA' : '#1B1830',
        notifyFg: on ? '#157A43' : '#FFFFFF',
        closeLabel: on ? 'Done' : 'Maybe later',
        openSoon: () => setOpen(true),
        closeSoon: () => setOpen(false),
        notify: () => {
          fx('tap');
          void setNotify(!on, d.profile.deviceId);
        },
      }}
    />
  );
}

/** 7 · Scores */
export function Scores() {
  const d = useData();
  let played = 0;
  let won = 0;
  for (const s of Object.values(d.games)) {
    played += s.scores.played;
    won += s.scores.won;
  }
  const rate = played ? Math.round((won / played) * 100) : 0;
  const greens = Math.round((rate / 100) * 40);
  const ticks = Array.from({ length: 40 }, (_, i) => ({
    h: i % 5 === 0 ? '20px' : '13px',
    bg: i < greens ? '#2BB463' : '#E2E2E8',
    d: i * 12 + 'ms',
  }));
  const got = STAMP_IDS.map((id) => d.stamps.includes(id));
  const { board } = useBoard({ game: 'all', period: 'week', scope: 'everyone', rank: 'pts' });
  const me = board?.me;
  const lbSub = me ? `#${me.rank} overall · ${me.points.toLocaleString('en-US')} pts` : `${weekPoints(d).toLocaleString('en-US')} pts this week`;
  return (
    <ScoresView
      v={{
        rate,
        ticks,
        lbSub,
        recent: recentRows(d),
        noRecent: d.history.length === 0,
        got,
        gotCount: got.filter(Boolean).length,
      }}
    />
  );
}

/** 8 · Settings */
const REMIND_SUB: Record<RemindState, string> = {
  on: 'A nudge when you haven’t played for 12 hours',
  ask: 'A nudge when you haven’t played for 12 hours',
  off: 'Off: no reminders',
  blocked: 'Blocked: allow notifications for Prime in your phone’s settings',
  unsupported: 'Works once Prime Games is on your Home Screen',
};

export function Settings() {
  const profile = useProfile();
  const s = useSettings();
  const remind = useReminders();
  const fx = useFx();
  const [recover, setRecover] = useState(false);
  const [mail, setMail] = useState<string | null>(null);
  const [updState, setUpdState] = useState<UpdState>('idle');
  const helpUnread = useHelpUnread();
  const navigate = useNavigate();
  const refreshMail = () => void myRecovery(profile.deviceId).then(setMail);
  useEffect(refreshMail, [profile.deviceId]);
  const tg = (key: 'sound' | 'vibration', label: string, sub: string) => {
    const on = s[key];
    return {
      label,
      sub,
      on: on ? 'true' : 'false',
      isSound: key === 'sound',
      isVibe: key === 'vibration',
      bg: on ? '#2BB463' : '#D6D6DE',
      x: on ? 'translateX(20px)' : 'translateX(0)',
      flip: () => {
        s.set({ [key]: !on });
        if (key === 'vibration' && !on) navigator.vibrate?.(10);
      },
    };
  };
  const sizes = ['Default', 'Large', 'Larger'].map((label, i) => ({
    label,
    on: s.textScale === i ? 'true' : 'false',
    fs: 13 + i * 1.5 + 'px',
    bg: s.textScale === i ? '#1B1830' : 'transparent',
    fg: s.textScale === i ? '#FFFFFF' : '#6B6785',
    pick: () => s.set({ textScale: i as TextScale }),
  }));
  const av = profile.avatar;
  const avs: Record<string, unknown> = { avName: AVATAR_NAMES[av] };
  AVATAR_NAMES.forEach((_, i) => {
    avs['is' + i] = av === i;
    avs['on' + i] = av === i ? 'true' : 'false';
    avs['b' + i] = av === i ? '#B7ACFA' : '#EAEAEE';
    avs['r' + i] = av === i ? '0 0 0 3px #EEEAFE' : 'none';
    avs['pick' + i] = () => {
      setAvatar(i);
      fx('buzz-tap');
    };
  });
  const upd = updLabels(updState);
  return (
    <SettingsView
      v={{
        ...upd,
        checkUpdate: async () => {
          if (updState === 'checking' || updState === 'updating') return;
          fx('tap');
          setUpdState('checking');
          const [r] = await Promise.all([updateNow(), new Promise((ok) => setTimeout(ok, 700))]);
          setUpdState(r);
        },
        username: profile.username ?? '',
        recoverLabel: mail ? `Saved with ${mail} · Change` : 'Add an email to keep it on a new phone',
        recoverFg: '#4B3FA8',
        recover: () => setRecover(true),
        overlay: recover ? (
          <RecoverSheet mode="link" player={profile.deviceId} onClose={() => setRecover(false)} onLinked={refreshMail} />
        ) : null,
        openHelp: () => navigate('/help'),
        helpUnread,
        helpSub: helpUnread ? `${helpUnread} new ${helpUnread === 1 ? 'reply' : 'replies'} from Prime` : 'Report a problem or ask a question',
        helpAria: helpUnread ? `Help and support, ${helpUnread} new ${helpUnread === 1 ? 'reply' : 'replies'}` : 'Help and support. Report a problem or ask a question',
        soundOn: s.sound,
        toggles: [
          tg('sound', 'Sound', 'Taps, wins and hints'),
          tg('vibration', 'Vibration', 'A little buzz on every move'),
          {
            label: 'Play reminders',
            sub: REMIND_SUB[remind],
            on: remind === 'off' ? 'false' : 'true',
            isBell: true,
            bg: remind === 'off' ? '#D6D6DE' : '#2BB463',
            x: remind === 'off' ? 'translateX(0)' : 'translateX(20px)',
            flip: () => setReminders(remind === 'off'),
          },
        ],
        sizes,
        ...avs,
      }}
    />
  );
}
