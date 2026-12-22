// Play with a friend: make a room code, share it, or join a friend's code.
// Used by 6 · Play with a friend (Room), G7 · Guessing online and X9 · XO online.
import { LobbyCard } from '../ui/GameCard';
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { NetError, onlineConfigured, rooms } from '../app/online/api';
import { useOnline, useRoom } from '../app/online/useRoom';
import { normalizeCode } from '../app/validate';
import { at, getData, useData, useGameSettings } from '../app/store/store';
import { useFx } from '../app/feedback';
import { GAME_IDS, findGame } from '../games/registry';
import { LEVELS, type LevelId } from '../games/guessing/logic';
import { RoomView } from '../views/Room';
import { GuessOnlineView } from '../views/GuessOnline';
import { XOnlineView } from '../views/XOnline';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A short number for the stamp ("No. 0412"), the same for the same code. */
export function stampNumber(code: string): string {
  let n = 0;
  for (const ch of code) n = (n * 31 + ch.charCodeAt(0)) % 10000;
  return String(n).padStart(4, '0');
}

export const onlinePath = (gameId: string, code: string) => `/play/${gameId}/online/${code}`;

/** Creates a room for gameId and waits for a friend. Opens the game on this phone when they join. */
export function useHostRoom(gameId: string, options: Record<string, unknown>) {
  const navigate = useNavigate();
  const online = useOnline();
  const d = getData();
  const player = d.profile.deviceId;
  const [code, setCode] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const leaving = useRef(true);
  const optKey = JSON.stringify(options);

  useEffect(() => {
    let cancelled = false;
    let made: string | null = null;
    setCode(null);
    setFailed(false);
    leaving.current = true;
    if (!onlineConfigured || !online) return;
    rooms
      .create(gameId, player, d.profile.name ?? 'Friend', JSON.parse(optKey))
      .then((c) => {
        made = c;
        if (cancelled) void rooms.leave(c, player).catch(() => undefined);
        else setCode(c);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      // Leaving without a friend closes the room; opening the game keeps it.
      if (made && leaving.current) void rooms.leave(made, player).catch(() => undefined);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameId, optKey, online, attempt]);

  const { state } = useRoom(code, player);
  const status = state?.status;
  useEffect(() => {
    if (!code || !state?.exists) return;
    if (status === 'ready') void rooms.start(code, player).catch(() => undefined);
    if (status === 'ready' || status === 'playing') {
      leaving.current = false;
      navigate(onlinePath(gameId, code), { replace: true });
    }
  }, [status, code, state?.exists, gameId, navigate, player]);

  // A room that expired while waiting: make a new one.
  useEffect(() => {
    if (state && (!state.exists || status === 'cancelled')) setAttempt((a) => a + 1);
  }, [state, status]);

  let text = 'Waiting for your friend';
  if (!onlineConfigured) text = 'Online play is not set up yet';
  else if (!online) text = 'You’re offline. Connect to make a code';
  else if (failed) text = 'Couldn’t make a code. Check your connection';
  else if (!code) text = 'Making a code…';
  return { code, text, retry: () => setAttempt((a) => a + 1) };
}

/** Share and Copy for a code. */
export function useShare(code: string | null, gameName: string) {
  const [copied, setCopied] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const link = code ? `${window.location.origin}${BASE}/join/${code}` : '';
  const copy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* clipboard blocked: the code is on screen */
    }
    setCopied(true);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setCopied(false), 1600);
  };
  const share = async () => {
    if (!code) return;
    const text = `Play ${gameName} with me on Prime! My code is ${code}.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Prime', text, url: link });
        return;
      } catch (e) {
        if ((e as Error)?.name === 'AbortError') return;
      }
    }
    await copy();
  };
  return {
    copy: () => void copy(),
    share: () => void share(),
    copyLabel: copied ? 'Copied' : 'Copy',
    copyFg: copied ? '#157A43' : '#1B1830',
  };
}

const JOIN_ERRORS: Record<string, string> = {
  short: 'Type all 4 letters of the code',
  not_found: 'No room with that code',
  expired: 'That code has expired. Ask for a new one',
  full: 'That room is already full',
  game_unknown: 'That game isn’t on this phone yet',
  own: 'That’s your own code. Send it to a friend',
  net: 'No connection. Try again',
};

/** The "Friend's code" field and its Join button. */
export function useJoin(ownCode: string | null, initial = '') {
  const navigate = useNavigate();
  const fx = useFx();
  const [join, setJoin] = useState(normalizeCode(initial));
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false);
  const submit = useCallback(
    async (raw?: string) => {
      const code = normalizeCode(raw ?? join);
      if (busy.current) return;
      if (code.length < 4) return setError(JOIN_ERRORS.short);
      if (code === ownCode) return setError(JOIN_ERRORS.own);
      const d = getData();
      busy.current = true;
      try {
        const r = await rooms.join(code, d.profile.deviceId, d.profile.name ?? 'Friend', GAME_IDS);
        if (r.result === 'ok') {
          setError(null);
          navigate(onlinePath(r.game_id, code), { replace: true });
        } else {
          setError(JOIN_ERRORS[r.result] ?? JOIN_ERRORS.not_found);
          fx('buzz-error');
          fx('error');
        }
      } catch (e) {
        setError(e instanceof NetError ? JOIN_ERRORS.net : JOIN_ERRORS.not_found);
      } finally {
        busy.current = false;
      }
    },
    [join, ownCode, navigate, fx],
  );
  return {
    join,
    joinError: error,
    onJoin: (e: ChangeEvent<HTMLInputElement>) => {
      setJoin(normalizeCode(e.target.value));
      setError(null);
    },
    onJoinKey: (e: KeyboardEvent) => e.key === 'Enter' && void submit(),
    submit,
  };
}

export function common(code: string | null, text: string) {
  const letters = code ? code.split('') : ['', '', '', ''];
  return { code: letters, codeLabel: code ? `Room code ${letters.join(' ')}` : 'Making a room code', status: text };
}

/** 6 · Play with a friend */
export function Room() {
  const d = useData();
  const [params] = useSearchParams();
  const { code: joinCode } = useParams();
  const start = findGame(params.get('game') ?? undefined)?.id ?? findGame(d.lastPlayedGameId ?? undefined)?.id ?? 'guessing';
  const [game, setGame] = useState<string>(start);
  const level = (d.games.guessing?.settings.level as LevelId) ?? 'easy';
  const board = d.games.walls?.settings.board;
  const host = useHostRoom(game, game === 'guessing' ? { level } : game === 'walls' ? { n: board === 5 || board === 9 ? board : 7 } : {});
  const share = useShare(host.code, findGame(game)?.name ?? '');
  const j = useJoin(host.code, joinCode);
  const auto = useRef(false);
  useEffect(() => {
    if (joinCode && !auto.current) {
      auto.current = true;
      void j.submit(joinCode);
    }
  }, [joinCode, j]);
  return (
    <RoomView
      v={{
        ...common(host.code, host.text),
        ...share,
        ...j,
        game,
        gameName: findGame(game)?.name,
        pick: (g: string) => setGame(g),
        no: host.code ? stampNumber(host.code) : '····',
        name: d.profile.name,
        at: at(d.profile.username ?? d.profile.name),
        on: { Join: () => void j.submit() },
      }}
    />
  );
}

/** G7 · Guessing › Play online */
export function GuessOnline() {
  const { settings } = useGameSettings('guessing', { level: 'easy' as LevelId });
  const level = LEVELS[settings.level] ?? LEVELS.easy;
  const host = useHostRoom('guessing', { level: level.id });
  const share = useShare(host.code, 'Guessing');
  const j = useJoin(host.code);
  const name = level.id === 'medium' ? 'Normal' : level.name;
  return (
    <GuessOnlineView
      v={{
        ...common(host.code, host.text + (host.code ? ' to join' : '')),
        ...share,
        ...j,
        levelLine: `${name} · ${level.min}–${level.max}`,
        overlay: <LobbyCard />,
        on: { Join: () => void j.submit() },
      }}
    />
  );
}

/** X9 · XO › Play online */
export function XoOnline() {
  const host = useHostRoom('xo', {});
  const share = useShare(host.code, 'XO');
  const j = useJoin(host.code);
  return (
    <XOnlineView
      v={{
        ...common(host.code, host.text + (host.code ? ' to join' : '')),
        ...share,
        ...j,
        mark: 'X',
        overlay: <LobbyCard />,
        on: { Join: () => void j.submit() },
      }}
    />
  );
}
