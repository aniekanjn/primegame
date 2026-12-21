// Pieces shared by the game settings screens (G8, X10).
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router';
import { resetGame, useProfile, useSettings, type TextScale } from '../app/store/store';
import { validateName } from '../app/validate';

const seg = (labels: string[], cur: number, pick: (i: number) => void) =>
  labels.map((label, i) => ({
    label,
    on: cur === i ? 'true' : 'false',
    bg: cur === i ? '#1B1830' : 'transparent',
    fg: cur === i ? '#FFFFFF' : '#6B6785',
    pick: () => pick(i),
  }));

const sw = (label: string, sub: string, on: boolean, flip: () => void) => ({
  label,
  sub,
  on: on ? 'true' : 'false',
  bg: on ? '#2BB463' : '#D6D6DE',
  x: on ? 'translateX(20px)' : 'translateX(0)',
  flip,
});

/** Name, text size, shared switches and the two-tap Reset scores. */
export function useGameSettingsScreen(gameId: string, home: string) {
  const navigate = useNavigate();
  const profile = useProfile();
  const s = useSettings();
  const [name, setName] = useState(profile.name ?? '');
  useEffect(() => setName(profile.name ?? ''), [profile.name]);
  const [armed, setArmed] = useState(false);
  const [done, setDone] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);

  const reset = () => {
    window.clearTimeout(t.current);
    if (armed) {
      resetGame(gameId);
      setArmed(false);
      setDone(true);
      t.current = window.setTimeout(() => setDone(false), 1800);
    } else {
      setArmed(true);
      setDone(false);
      t.current = window.setTimeout(() => setArmed(false), 3000);
    }
  };
  let resetLabel = 'Reset scores';
  let resetFg = '#B42318';
  if (armed) resetLabel = 'Tap again to reset all scores';
  if (done) {
    resetLabel = 'Scores reset to 0';
    resetFg = '#157A43';
  }
  const back = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(home);
  };
  return {
    back,
    seg,
    flag: sw,
    toggle: (key: 'sound' | 'vibration' | 'animations', label: string, sub = '') => sw(label, sub, s[key], () => s.set({ [key]: !s[key] })),
    vals: {
      name,
      onName: (e: ChangeEvent<HTMLInputElement>) => setName(e.target.value.slice(0, 20)),
      saveName: () => {
        if (validateName(name).ok) profile.setName(name.trim());
        else setName(profile.name ?? '');
      },
      sizes: seg(['Default', 'Large', 'Larger'], s.textScale, (i) => s.set({ textScale: i as TextScale })),
      resetLabel,
      resetFg,
      reset,
    },
  };
}
