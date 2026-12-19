import { useEffect, useId, useRef, type ReactNode } from 'react';
import { CloseIcon } from './Icons';

function useFocusTrap(ref: React.RefObject<HTMLElement | null>, onEscape?: () => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prev = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        el.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((x) => x.offsetParent !== null || x === document.activeElement);
    const first = el.querySelector<HTMLElement>('[data-autofocus]') ?? focusables()[0];
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onEscape) {
          e.preventDefault();
          onEscape();
        }
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (list.length === 0) return;
      const a = list[0];
      const z = list[list.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      prev?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

interface SheetProps {
  title: ReactNode;
  /** When missing, the sheet cannot be dismissed (scrim, Escape and × are disabled). */
  onClose?: () => void;
  children: ReactNode;
  showHandle?: boolean;
  header?: 'row' | 'none';
  labelId?: string;
}

export function Sheet({ title, onClose, children, showHandle = true, header = 'row', labelId }: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const autoId = useId();
  const id = labelId ?? `sheet-${autoId}`;
  useFocusTrap(ref, onClose);
  return (
    <div className="overlay">
      {onClose ? (
        <button type="button" className="scrim" aria-label="Close" tabIndex={-1} onClick={onClose} />
      ) : (
        <div className="scrim" aria-hidden="true" />
      )}
      <div ref={ref} className="sheet" role="dialog" aria-modal="true" aria-labelledby={id}>
        {showHandle && <div className="grab" aria-hidden="true" />}
        {header === 'row' && (
          <div className="sheet-head">
            <h2 id={id}>{title}</h2>
            {onClose && (
              <button type="button" className="round-btn flat" aria-label="Close" onClick={onClose}>
                <CloseIcon />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

interface DialogProps {
  title: string;
  text: string;
  confirm: string;
  cancel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function Dialog({ title, text, confirm, cancel, danger, onConfirm, onCancel }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useFocusTrap(ref, onCancel);
  return (
    <div className="dialog-wrap">
      <button type="button" className="scrim" aria-label={cancel} tabIndex={-1} onClick={onCancel} />
      <div ref={ref} className="dialog" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}>
        <h2 id={`${id}-t`}>{title}</h2>
        <p id={`${id}-d`}>{text}</p>
        <div className="stack">
          {danger ? (
            <button type="button" className="btn btn-white" style={{ color: 'var(--error-text)' }} onClick={onConfirm}>
              {confirm}
            </button>
          ) : (
            <button type="button" className="btn btn-primary plain" onClick={onConfirm}>
              {confirm}
            </button>
          )}
          <button type="button" className="btn btn-outline" data-autofocus onClick={onCancel}>
            {cancel}
          </button>
        </div>
      </div>
    </div>
  );
}
