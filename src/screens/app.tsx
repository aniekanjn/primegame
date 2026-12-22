// The app's own screens (Loading, Welcome, Name, Home, Scores, Settings).
// Markup lives in src/views (ported from the design); this file feeds it data.
import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { askReminders, setReminders, useReminders, type RemindState } from '../app/remind';
import { useNavigate } from 'react-router';
import { SplashView } from '../views/Splash';
import { MainView } from '../views/Main';
import { NameView } from '../views/Name';
import { HomeView } from '../views/Home';
import { ScoresView } from '../views/Scores';
import { SettingsView } from '../views/Settings';
import { AVATAR_NAMES } from '../ui/Avatar';
import { STAMP_IDS, getData, setAvatar, useData, useProfile, useSettings, type TextScale } from '../app/store/store';
import { validateName } from '../app/validate';
import { useFx } from '../app/feedback';
import { setNotify, useNotifyOn } from '../app/notify';
import { GAME_IDS } from '../games/registry';
import { StreakSheet, homeStreakVals, recentRows, useDailyStreak } from './points';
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
    navigate(getData().profile.name ? '/home' : '/welcome', { replace: true });
  };
  useEffect(() => {
    const t = window.setTimeout(next, 1800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <SplashView v={{ on: { Main: next } }} />;
}

/** 1 · Welcome */
export function Welcome() {
  return <MainView v={{}} />;
}

/** 2 · Your name */
export function NameScreen() {
  const navigate = useNavigate();
  const profile = useProfile();
  const [name, setName] = useState(profile.name ?? '');
  const ok = validateName(name).ok;
  const save = () => {
    if (!ok) return;
    profile.setName(name.trim());
    askReminders(); // play reminders are on by default: the phone asks once, on this tap
    navigate('/home', { replace: true });
  };
  return (
    <NameView
      v={{
        name,
        ok,
        onName: (e: ChangeEvent<HTMLInputElement>) => setName(e.target.value.slice(0, 20)),
        onKey: (e: KeyboardEvent) => e.key === 'Enter' && save(),
        on: { Home: save },
      }}
    />
  );
}

/** 3 · Home. Game cards follow the registry; an odd count leaves room for the "More games coming" tile. */
export function Home() {
  const d = useData();
  const fx = useFx();
  const on = useNotifyOn();
  const [open, setOpen] = useState(false);
  const streak = useDailyStreak();
  return (
    <HomeView
      v={{
        ...homeStreakVals(d),
        on: { Streak: streak.show },
        overlay: streak.open ? <StreakSheet onClose={streak.hide} /> : null,
        greeting: greeting(),
        name: d.profile.name ?? '',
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
  const [name, setName] = useState(profile.name ?? '');
  useEffect(() => setName(profile.name ?? ''), [profile.name]);
  const saveName = () => {
    const r = validateName(name);
    if (r.ok) profile.setName(name.trim());
    else setName(profile.name ?? '');
  };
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
  return (
    <SettingsView
      v={{
        name,
        onName: (e: ChangeEvent<HTMLInputElement>) => setName(e.target.value.slice(0, 20)),
        saveName,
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
