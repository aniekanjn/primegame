// XO: three in a row. Mounted by the app at /play/xo/*.

import { useCallback, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router';
import type { GameProps } from '../types';
import type { Level, Mark } from './logic';
import { newMatch, type LocalMode, type Match } from './match';
import { recordResult, useProfile } from '../../app/store/store';
import { useFx } from '../../app/shell/feedback';
import { HUB_NAME } from '../../app/shell/ui';
import { onlineConfigured, rooms } from '../../app/online/api';
import { useOnline } from '../../app/online/useRoom';
import { normalizeCode } from '../../app/validate';
import { Home, type HomeSheet } from './Home';
import { LocalGame } from './Local';
import { XoRoom } from './Online';
import { XoSettingsScreen } from './Settings';
import { BASE, GAME_ID, useXoSettings } from './settings';
import './xo.css';

export default function XoGame({ onExit }: GameProps) {
  return (
    <Routes>
      <Route index element={<Main onExit={onExit} />} />
      <Route path="settings" element={<XoSettingsScreen />} />
      <Route path="room/:code" element={<Room />} />
      <Route path="*" element={<Navigate to={BASE} replace />} />
    </Routes>
  );
}

/** The friend's name on this phone, asked once per visit. */
let sessionFriend: string | null = null;

function Main({ onExit }: GameProps) {
  const navigate = useNavigate();
  const profile = useProfile();
  const { settings } = useXoSettings();
  const fx = useFx();
  const online = useOnline();
  const [sheet, setSheet] = useState<HomeSheet>('none');
  const [pending, setPending] = useState<{ mode: LocalMode; level: Level }>({ mode: 'computer', level: settings.level });
  const [sideMark, setSideMark] = useState<Mark>('X');
  const [match, setMatch] = useState<Match | null>(null);
  const [matchId, setMatchId] = useState(0);
  const [busy, setBusy] = useState(false);
  const [onlineError, setOnlineError] = useState<string | null>(null);

  const start = (mode: LocalMode, level: Level, youMark: Mark, friend?: string) => {
    setMatch(
      newMatch({
        mode,
        level,
        first: settings.first,
        youName: profile.name ?? 'You',
        themName: mode === 'computer' ? 'Computer' : friend ?? 'Friend',
        youMark,
      }),
    );
    setMatchId((n) => n + 1);
    setSheet('none');
    window.scrollTo(0, 0);
  };

  const goOnline = async () => {
    setOnlineError(null);
    if (!online) {
      setOnlineError('You’re offline. Connect to the internet and try again.');
      return;
    }
    if (!onlineConfigured) {
      setOnlineError(`Friend mode isn’t switched on yet. Ask the person who shared ${HUB_NAME} with you.`);
      return;
    }
    setBusy(true);
    try {
      const code = await rooms.create(GAME_ID, profile.deviceId, profile.name ?? '', {});
      navigate(`${BASE}/room/${code}`);
    } catch {
      setOnlineError('We couldn’t make a room. Check your internet and try again.');
      setBusy(false);
    }
  };

  if (match) {
    return (
      <LocalGame
        key={matchId}
        initial={match}
        fx={fx}
        onQuit={() => setMatch(null)}
        onChangeWho={() => {
          setMatch(null);
          setSheet('mode');
        }}
      />
    );
  }

  return (
    <Home
      sheet={sheet}
      setSheet={(s) => {
        setOnlineError(null);
        setSheet(s);
      }}
      onBack={onExit}
      openSettings={() => navigate(`${BASE}/settings`)}
      pending={pending}
      pickComputer={(level) => {
        setPending({ mode: 'computer', level });
        setSheet('side');
      }}
      pickSamePhone={() => {
        setPending({ mode: 'samePhone', level: settings.level });
        setSheet('side');
      }}
      pickSide={(mark) => {
        if (pending.mode === 'computer') start('computer', pending.level, mark);
        else if (sessionFriend !== null) start('samePhone', settings.level, mark, sessionFriend);
        else {
          setSideMark(mark);
          setSheet('friendName');
        }
      }}
      friendName={sessionFriend ?? 'Friend'}
      setFriendName={(name) => {
        sessionFriend = name;
        start('samePhone', settings.level, sideMark, name);
      }}
      online={() => void goOnline()}
      onlineBusy={busy}
      onlineError={onlineError}
    />
  );
}

function Room() {
  const params = useParams();
  const navigate = useNavigate();
  const profile = useProfile();
  const fx = useFx();
  const code = normalizeCode(params.code ?? '');
  const onHome = useCallback(() => navigate(BASE, { replace: true }), [navigate]);
  const onJoin = useCallback(() => navigate('/friends', { state: { from: BASE } }), [navigate]);
  const onResult = useCallback((r: 'win' | 'lose' | 'draw') => recordResult(GAME_ID, r), []);
  if (code.length !== 4) return <Navigate to={BASE} replace />;
  return <XoRoom code={code} player={profile.deviceId} fx={fx} onHome={onHome} onJoin={onJoin} onResult={onResult} />;
}
