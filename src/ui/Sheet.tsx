import { useEffect, useRef, type ReactNode } from 'react';
import './sheet.css';

/**
 * A bottom sheet over the current screen. Put it in a view's `overlay` slot.
 * Without onClose it can't be dismissed (tap outside, Escape or ✕): the player
 * has to pick one of its buttons.
 */
export function Sheet({
  label,
  onClose,
  children,
  closeX = false,
}: {
  label: string;
  onClose?: () => void;
  children: ReactNode;
  closeX?: boolean;
}) {
  const card = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  // Only when the sheet opens: re-running on every redraw of the screen behind
  // would pull focus out of a text box and close the phone keyboard.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const f = card.current?.querySelector<HTMLElement>('[data-first], input, textarea, button.pg-sh-btn');
      if (!card.current?.contains(document.activeElement)) f?.focus({ preventScroll: true });
    }, 60);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close.current?.();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, []);
  return (
    <div className="pg-sh">
      <div className="pg-sh-scrim" aria-hidden="true" onClick={onClose} />
      <div ref={card} className="pg-sh-card" role="dialog" aria-modal="true" aria-label={label}>
        <span className="pg-sh-grab" aria-hidden="true" />
        {closeX && onClose ? (
          <button className="pg-sh-x" aria-label="Close" onClick={onClose}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : null}
        {children}
      </div>
    </div>
  );
}
