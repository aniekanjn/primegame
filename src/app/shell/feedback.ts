import { useCallback } from 'react';
import { useSettings } from '../store/store';

// Short, quiet sounds made with Web Audio (no files to download) and light haptics.

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, vol = 0.06, type: OscillatorType = 'sine') {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + start;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export type Sfx = 'tap' | 'wrong' | 'error' | 'win' | 'lose';

export function playSfx(kind: Sfx) {
  switch (kind) {
    case 'tap':
      tone(660, 0, 0.05, 0.03, 'triangle');
      break;
    case 'wrong':
      tone(440, 0, 0.12, 0.05);
      tone(392, 0.1, 0.14, 0.05);
      break;
    case 'error':
      tone(200, 0, 0.12, 0.05, 'square');
      break;
    case 'win':
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, 0.06, 'triangle'));
      break;
    case 'lose':
      [392, 349, 294].forEach((f, i) => tone(f, i * 0.16, 0.26, 0.05));
      break;
  }
}

export const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

export function buzz(pattern: number | number[]) {
  if (!canVibrate) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* ignore */
  }
}

// ---------------------------------------------------------------- hook for games

export type FxKind = Sfx | 'buzz-tap' | 'buzz-error';
export type Fx = (kind: FxKind) => void;

/** Sounds and buzzes that follow the shared Settings (Sound effects, Vibration). */
export function useFx(): Fx {
  const { sound, vibration } = useSettings();
  return useCallback(
    (k: FxKind) => {
      if (k === 'buzz-tap') {
        if (vibration) buzz(10);
      } else if (k === 'buzz-error') {
        if (vibration) buzz([20, 60, 20]);
      } else if (sound) {
        playSfx(k);
      }
    },
    [sound, vibration],
  );
}
