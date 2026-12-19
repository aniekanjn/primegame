// Small, always-loaded bits of XO used by the app shell (cards, icons, score tiles).

import type { GameScores } from '../../app/store/store';
import type { ScoreTile } from '../types';
import { OMark, XMark } from './Marks';

/** Pale teal tile with a small X and O. */
export function XoIcon({ size }: { size: number }) {
  const m = Math.round(size * 0.36);
  return (
    <span
      aria-hidden="true"
      className="gicon"
      style={{ width: size, height: size, borderRadius: size * 0.3, background: '#DDF0EC', gap: 1 }}
    >
      <XMark size={m} stroke={5} />
      <OMark size={m} stroke={5} />
    </span>
  );
}

/** A mini 3×3 board with a teal winning diagonal, for the Games card. */
export function XoArt() {
  const cells = ['X', 'O', '', '', 'X', 'O', '', '', 'X'];
  return (
    <span
      className="card-tile a-drift xo-art"
      aria-hidden="true"
      style={{ ['--r' as string]: '-6deg', right: 20, top: 18, width: 112, height: 112, borderRadius: 22, background: '#FFFFFF' }}
    >
      {cells.map((c, i) => {
        const hit = i === 0 || i === 4 || i === 8;
        return (
          <span key={i} className={hit ? 'hit' : ''}>
            {c === 'X' && <XMark size={20} stroke={4.5} color={hit ? '#FFFFFF' : '#000000'} />}
            {c === 'O' && <OMark size={20} stroke={4.5} />}
          </span>
        );
      })}
    </span>
  );
}

export function xoTiles(s: GameScores): ScoreTile[] {
  return [
    { value: String(s.won), label: 'Won' },
    { value: String(s.draws), label: 'Draws' },
    { value: String(s.lost), label: 'Lost' },
  ];
}
