// Guessing: guess the secret number. Formerly the stand-alone "Prime" app.
// Mounted by the app at /play/guessing/*.

import { useCallback, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router';
import type { GameProps } from '../types';
import { LEVELS, newRound, submitGuess, type LevelId, type Round } from './logic';
import { recordResult, useProfile } from '../../app/store/store';
import { useFx } from '../../app/shell/feedback';
import { Dialog } from '../../app/shell/Overlay';
import { onlineConfigured, rooms } from '../../app/online/api';
import { useOnline } from '../../app/online/useRoom';
import { normalizeCode } from '../../app/validate';
import { Home, type HomeSheet } from './Home';
import { Game, Lose, Win } from './Single';
import { RoomFlow } from './Online';
import { GuessingSettings } from './Settings';
import { BASE, GAME_ID, useGuessingSettings } from './settings';
import './guessing.css';

export default function GuessingGame({ onExit }: GameProps) {
  return (
    <Routes>
      <Route index element={<Main onExit={onExit} />} />
      <Route path="settings" element={<GuessingSettings />} />
      <Route path="room/:code" element={<Room onExit={onExit} />} />
      <Route path="*" element={<Navigate to={BASE} replace />} />
    </Routes>
  );
}

type Screen = 'home' | 'game' | 'win' | 'lose';

function Main({ onExit }: GameProps) {
  const navigate = useNavigate();
  const profile = useProfile();
  const { settings } = useGuessingSettings();
  const fx = useFx();
  const online = useOnline();
  const [screen, setScreen] = useState<Screen>('home');
  const [sheet, setSheet] = useState<HomeSheet>('none');
  const [round, setRound] = useState<Round | null>(null);
  const [roundId, setRoundId] = useState(0);
  const [quit, setQuit] = useState(false);
  const [friendError, setFriendError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const show = (s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  };

  const start = (id: LevelId) => {
    setRound(newRound(LEVELS[id]));
    setRoundId((n) => n + 1);
    setSheet('none');
    show('game');
  };

  const onGuess = (value: number) => {
    if (!round) return;
    const next = submitGuess(round, value);
    setRound(next);
    if (next.status === 'playing') {
      fx('wrong');
      return;
    }
    const won = next.status === 'won';
    fx(won ? 'win' : 'lose');
    recordResult(GAME_ID, won ? 'win' : 'lose', won ? { best: next.guesses.length } : undefined);
    show(won ? 'win' : 'lose');
  };

  const goHome = (s: HomeSheet = 'none') => {
    setQuit(false);
    setSheet(s);
    show('home');
  };

  const createRoom = async () => {
    setFriendError(null);
    setCreating(true);
    try {
      const code = await rooms.create(GAME_ID, profile.deviceId, profile.name ?? '', { level: settings.level });
      navigate(`${BASE}/room/${code}`);
    } catch {
      setFriendError('We couldn’t make a room. Check your internet and try again.');
      setCreating(false);
    }
  };

  return (
    <>
      {screen === 'home' && (
        <Home
          sheet={sheet}
          setSheet={(s) => {
            setFriendError(null);
            setSheet(s);
          }}
          onBack={onExit}
          levelId={settings.level}
          startLevel={start}
          openSettings={() => navigate(`${BASE}/settings`)}
          online={online}
          onlineReady={onlineConfigured}
          createRoom={() => void createRoom()}
          joinRoom={() => navigate('/friends', { state: { from: BASE } })}
          friendError={friendError}
          creating={creating}
        />
      )}
      {screen === 'game' && round && (
        <Game
          round={round}
          name={profile.name}
          onGuess={onGuess}
          onQuit={() => (round.guesses.length > 0 ? setQuit(true) : goHome())}
          keyboard={!quit}
          fx={fx}
          roundId={roundId}
        />
      )}
      {screen === 'win' && round && (
        <Win round={round} name={profile.name} onAgain={() => start(round.level.id)} onChangeLevel={() => goHome('levels')} />
      )}
      {screen === 'lose' && round && (
        <Lose round={round} name={profile.name} onAgain={() => start(round.level.id)} onChangeLevel={() => goHome('levels')} />
      )}
      {quit && (
        <Dialog
          title="Leave this game?"
          text="This round won’t count."
          confirm="Leave"
          cancel="Keep playing"
          onConfirm={() => goHome()}
          onCancel={() => setQuit(false)}
        />
      )}
    </>
  );
}

function Room({ onExit }: GameProps) {
  const params = useParams();
  const navigate = useNavigate();
  const profile = useProfile();
  const fx = useFx();
  const code = normalizeCode(params.code ?? '');
  const onHome = useCallback(() => navigate(BASE, { replace: true }), [navigate]);
  const onResult = useCallback(
    (won: boolean | null, tries: number) => {
      fx(won === true ? 'win' : won === false ? 'lose' : 'wrong');
      recordResult(GAME_ID, won === true ? 'win' : won === false ? 'lose' : 'draw', won ? { best: tries } : undefined);
    },
    [fx],
  );
  if (code.length !== 4) return <Navigate to={BASE} replace />;
  return (
    <RoomFlow
      code={code}
      player={profile.deviceId}
      myName={profile.name ?? ''}
      keyboard
      fx={fx}
      onHome={onHome}
      onExit={onExit}
      onResult={onResult}
    />
  );
}
