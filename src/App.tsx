import { useCallback, useEffect, useState } from 'react';
import { LEVELS, newRound, submitGuess, type LevelId, type Round } from './game/logic';
import { emptyStats, load, save, type Saved, type Settings as S } from './storage';
import { buzz, playSfx, type Sfx } from './feedback';
import { Home, type HomeSheet } from './screens/Home';
import { Game, Lose, Win } from './screens/Single';
import { Settings } from './screens/Settings';
import { Join, RoomFlow } from './screens/Online';
import { Dialog } from './components/Overlay';
import { api, onlineConfigured } from './online/api';
import { useOnline } from './online/useRoom';

type Screen = 'home' | 'game' | 'win' | 'lose' | 'settings' | 'join' | 'room';

export default function App() {
  const [saved, setSaved] = useState<Saved>(load);
  const [screen, setScreen] = useState<Screen>('home');
  const [sheet, setSheet] = useState<HomeSheet>(() => (load().player ? 'none' : 'name'));
  const [nameFromSettings, setNameFromSettings] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [roundId, setRoundId] = useState(0);
  const [dialog, setDialog] = useState<null | 'quit' | 'reset'>(null);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [joinNote, setJoinNote] = useState<string | null>(null);
  const [friendError, setFriendError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const online = useOnline();

  // Persist and apply settings.
  useEffect(() => save(saved), [saved]);
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--text-scale', saved.settings.textSize === 'large' ? '1.2' : '1');
    root.classList.toggle('no-motion', !saved.settings.animations);
  }, [saved.settings]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const update = useCallback((fn: (s: Saved) => Saved) => setSaved((s) => fn(s)), []);

  const fx = useCallback(
    (k: Sfx | 'buzz-tap' | 'buzz-error') => {
      if (k === 'buzz-tap') {
        if (saved.settings.vibration) buzz(10);
      } else if (k === 'buzz-error') {
        if (saved.settings.vibration) buzz([20, 60, 20]);
      } else if (saved.settings.sound) {
        playSfx(k);
      }
    },
    [saved.settings.sound, saved.settings.vibration],
  );

  const start = (id: LevelId) => {
    setRound(newRound(LEVELS[id]));
    setRoundId((n) => n + 1);
    setSheet('none');
    setScreen('game');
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
    update((s) => {
      const best = s.stats.bestTries[next.level.id];
      const tries = next.guesses.length;
      return {
        ...s,
        stats: {
          played: s.stats.played + 1,
          wins: s.stats.wins + (won ? 1 : 0),
          bestTries: won && (best == null || tries < best) ? { ...s.stats.bestTries, [next.level.id]: tries } : s.stats.bestTries,
        },
      };
    });
    setScreen(won ? 'win' : 'lose');
  };

  const goHome = useCallback((s: HomeSheet = 'none') => {
    setScreen('home');
    setSheet(s);
    setRoomCode(null);
    setDialog(null);
  }, []);

  const createRoom = async () => {
    if (!saved.player) return;
    setFriendError(null);
    setCreating(true);
    try {
      const code = await api.createRoom(saved.deviceId, saved.player.name, saved.levelId);
      setRoomCode(code);
      setSheet('none');
      setScreen('room');
    } catch {
      setFriendError('We couldn’t make a room. Check your internet and try again.');
    } finally {
      setCreating(false);
    }
  };

  const name = saved.player?.name ?? null;
  const keyboard = dialog === null;

  return (
    <>
      {screen === 'home' && (
        <Home
          sheet={sheet}
          setSheet={(s) => {
            setFriendError(null);
            setSheet(s);
            if (s === 'none') setNameFromSettings(false);
          }}
          nameClosable={Boolean(saved.player)}
          currentName={saved.player?.name ?? ''}
          saveName={(n) => {
            update((s) => ({ ...s, player: { name: n } }));
            setSheet('none');
            if (nameFromSettings) {
              setNameFromSettings(false);
              setScreen('settings');
            }
          }}
          levelId={saved.levelId}
          startLevel={start}
          openSettings={() => setScreen('settings')}
          online={online}
          onlineReady={onlineConfigured}
          createRoom={() => void createRoom()}
          joinRoom={() => {
            setJoinNote(null);
            setSheet('none');
            setScreen('join');
          }}
          friendError={friendError}
          creating={creating}
        />
      )}

      {screen === 'game' && round && (
        <Game
          round={round}
          name={name}
          onGuess={onGuess}
          onQuit={() => (round.guesses.length > 0 ? setDialog('quit') : goHome())}
          keyboard={keyboard}
          fx={fx}
          roundId={roundId}
        />
      )}
      {screen === 'win' && round && (
        <Win round={round} name={name} onAgain={() => start(round.level.id)} onChangeLevel={() => goHome('levels')} />
      )}
      {screen === 'lose' && round && (
        <Lose round={round} name={name} onAgain={() => start(round.level.id)} onChangeLevel={() => goHome('levels')} />
      )}

      {screen === 'settings' && (
        <Settings
          name={saved.player?.name ?? ''}
          settings={saved.settings}
          levelId={saved.levelId}
          onBack={() => goHome()}
          onEditName={() => {
            setNameFromSettings(true);
            setScreen('home');
            setSheet('name');
          }}
          onLevel={(id) => update((s) => ({ ...s, levelId: id }))}
          onSettings={(p: Partial<S>) => update((s) => ({ ...s, settings: { ...s.settings, ...p } }))}
          onHowTo={() => goHome('howto')}
          onReset={() => setDialog('reset')}
        />
      )}

      {screen === 'join' && (
        <Join
          player={saved.deviceId}
          name={saved.player?.name ?? ''}
          note={joinNote}
          onBack={() => goHome('friend')}
          onJoined={(code) => {
            setJoinNote(null);
            setRoomCode(code);
            setScreen('room');
          }}
        />
      )}

      {screen === 'room' && roomCode && (
        <RoomFlow
          code={roomCode}
          player={saved.deviceId}
          myName={saved.player?.name ?? ''}
          keyboard={keyboard}
          fx={fx}
          onHome={() => goHome()}
          onKicked={(note) => {
            setRoomCode(null);
            setJoinNote(note);
            setScreen('join');
          }}
          onResult={(won) => fx(won === true ? 'win' : won === false ? 'lose' : 'wrong')}
        />
      )}

      {dialog === 'quit' && (
        <Dialog
          title="Leave this game?"
          text="This round won’t count."
          confirm="Leave"
          cancel="Keep playing"
          onConfirm={() => goHome()}
          onCancel={() => setDialog(null)}
        />
      )}
      {dialog === 'reset' && (
        <Dialog
          title="Reset your scores?"
          text="This clears your wins and best scores. Your name and settings stay."
          confirm="Reset"
          cancel="Cancel"
          danger
          onConfirm={() => {
            update((s) => ({ ...s, stats: emptyStats() }));
            setDialog(null);
          }}
          onCancel={() => setDialog(null)}
        />
      )}
    </>
  );
}
