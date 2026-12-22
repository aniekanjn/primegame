// "Leave this game?" (spec §6.5), for every game screen. The back arrow and the
// phone's own back button open it. Tapping outside = Keep playing.
import { useEffect, useRef } from 'react';
import { Sheet } from './Sheet';

export function WorriedPip() {
  return (
    <div className="pg-sh-pip" aria-hidden="true">
      <svg width="84" height="91" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 74 Q36 84 46 84" />
        <circle cx="50" cy="84" r="5" fill="#FFFFFF" />
        <path d="M92 74 Q84 84 74 84" />
        <circle cx="70" cy="84" r="5" fill="#FFFFFF" />
        <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
        <g className="blink">
          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
          <circle cx="42" cy="59" r="6" fill="#1B1830" stroke="none" />
          <circle cx="70" cy="59" r="6" fill="#1B1830" stroke="none" />
        </g>
        <path d="M51 83 Q55 79 59 83 Q63 87 67 83" />
        <path className="sweat" d="M100 30 Q104 38 100 42 Q96 38 100 30 Z" fill="#B7ACFA" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function LeaveSheet({
  online,
  friend,
  onStay,
  onLeave,
}: {
  online: boolean;
  /** "@ada", online */
  friend?: string;
  onStay: () => void;
  onLeave: () => void;
}) {
  const title = online ? 'Leave the game?' : 'Leave this game?';
  return (
    <Sheet label={title} onClose={onStay}>
      <WorriedPip />
      <h2 className="pg-sh-t" style={{ fontSize: 'calc(26px * var(--ts, 1))' }}>{title}</h2>
      <p className="pg-sh-p" style={{ fontSize: 'calc(15px * var(--ts, 1))', lineHeight: 1.5 }}>
        {online
          ? `If you leave now, ${friend ?? 'your friend'} wins this game and you get no points.`
          : 'If you leave now, this round won’t count toward your scores.'}
      </p>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        <button className="pg-sh-btn" data-first="" onClick={onStay}>
          Keep playing
        </button>
        <button className="pg-sh-btn danger" onClick={onLeave}>
          {online ? 'Leave and lose' : 'Leave game'}
        </button>
      </div>
    </Sheet>
  );
}

/**
 * While `active`, the phone's back button (and a browser back) asks first:
 * an extra history entry is pushed, and going back past it calls `onAsk`.
 */
export function useBackGuard(active: boolean, onAsk: () => void) {
  const ask = useRef(onAsk);
  ask.current = onAsk;
  useEffect(() => {
    if (!active) return;
    const mark = { ...(window.history.state ?? {}), pgGuard: true };
    window.history.pushState(mark, '');
    const onPop = () => {
      // put the guard back and ask
      window.history.pushState(mark, '');
      ask.current();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      // drop our extra entry if it's still on top
      if ((window.history.state as { pgGuard?: boolean } | null)?.pgGuard) window.history.back();
    };
  }, [active]);
}
