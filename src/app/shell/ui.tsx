import type { KeyboardEvent, ReactNode } from 'react';

/** The name shown inside the app. (On the phone's home screen it is "Prime Games".) */
export const HUB_NAME = 'Prime';
export const APP_VERSION = '1.0';

/** Path to a file in public/, working under any base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export type MascotMood = 'happy' | 'win' | 'sad';
export const mascot = (m: MascotMood = 'happy') => asset(`mascot/mascot-${m}.webp`);

/** Teal tilted square with a 2×2 grid, then "Prime". */
export function Logo({ size = 'md', text = true }: { size?: 'md' | 'lg'; text?: boolean }) {
  return (
    <span className={`logo logo-${size}`}>
      <span className="logo-mark" aria-hidden="true">
        <span /><span /><span /><span />
      </span>
      {text && <span className="logo-text">{HUB_NAME}</span>}
    </span>
  );
}

export function Toggle({ label, help, on, onChange }: { label: string; help?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="toggle-row">
      <div className="grow">
        <div className="row-title">{label}</div>
        {help && <div className="row-help">{help}</div>}
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch" onClick={() => onChange(!on)}>
        <span className="knob" />
      </button>
    </div>
  );
}

export function Segmented<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: { id: T; name: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const move = (e: KeyboardEvent, i: number) => {
    let j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % options.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + options.length) % options.length;
    if (j < 0) return;
    e.preventDefault();
    onChange(options[j].id);
    const btns = (e.currentTarget.parentElement as HTMLElement).querySelectorAll('button');
    (btns[j] as HTMLButtonElement).focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className="segmented" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o, i) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          tabIndex={value === o.id ? 0 : -1}
          onClick={() => onChange(o.id)}
          onKeyDown={(e) => move(e, i)}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}

export function ErrorLine({ id, children, info }: { id?: string; children: ReactNode; info?: boolean }) {
  return (
    <div id={id} role="alert" className={`inline-msg ${info ? 'info' : ''}`}>
      <span className="im-icon" aria-hidden="true">{info ? 'i' : '!'}</span>
      <div className="im-1">{children}</div>
    </div>
  );
}

export const initialOf = (name: string | null | undefined) => (name?.trim()[0] ?? '?').toUpperCase();
