// Small, always-loaded bits of Guessing used by the app shell (cards, icons, score tiles).

import type { GameScores } from '../../app/store/store';
import type { ScoreTile } from '../types';

export function GuessingIcon({ size }: { size: number }) {
  return (
    <span
      aria-hidden="true"
      className="gicon gicon-accent"
      style={{ width: size, height: size, borderRadius: size * 0.3, fontSize: size * 0.55 }}
    >
      7
    </span>
  );
}

export function GuessingArt() {
  return (
    <>
      <span className="card-tile a-drift" aria-hidden="true" style={{ ['--r' as string]: '-8deg', right: 74, top: 22, width: 64, height: 64, borderRadius: 18, background: '#FFFFFF', color: '#0F766E', fontSize: 38 }}>7</span>
      <span className="card-tile a-drift" aria-hidden="true" style={{ ['--r' as string]: '10deg', right: 18, top: 66, width: 52, height: 52, borderRadius: 15, background: '#0B5C55', color: '#FFFFFF', fontSize: 31, animationDelay: '.6s' }}>?</span>
      <span className="card-tile a-drift" aria-hidden="true" style={{ ['--r' as string]: '6deg', right: 24, top: 12, width: 40, height: 40, borderRadius: 11, background: '#DDF0EC', color: '#0B5C55', fontSize: 24, animationDelay: '1.2s' }}>3</span>
    </>
  );
}

export function guessingTiles(s: GameScores): ScoreTile[] {
  return [
    { value: String(s.won), label: 'Won' },
    { value: String(s.played), label: 'Played' },
    { value: s.best ? (s.best === 1 ? '1 try' : `${s.best} tries`) : '–', label: 'Best guess' },
  ];
}
