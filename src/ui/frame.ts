import { TEXT_SCALES, type SharedSettings } from '../app/store/store';

/** The design is 390 wide. Scale it to the phone's width (a little bigger on tablets, never smaller than 320 wide). */
export function fitScreen() {
  const w = window.innerWidth || 390;
  const h = window.innerHeight || 844;
  const z = Math.min(w / 390, 1.15);
  const root = document.documentElement.style;
  root.setProperty('--z', String(z));
  // Screen height in design px. Short phones scroll a little rather than squash the layout.
  root.setProperty('--sh', `${Math.max(800, Math.floor(h / z))}px`);
}

export function applySettings(s: SharedSettings) {
  const html = document.documentElement;
  html.dataset.motion = s.animations ? 'on' : 'off';
  html.style.setProperty('--ts', String(TEXT_SCALES[s.textScale] ?? 1));
}
