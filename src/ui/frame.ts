import { TEXT_SCALES, type SharedSettings } from '../app/store/store';

/**
 * Fitting the 390-wide design onto any phone.
 *
 * The design scales to the phone's width (a little bigger on tablets). If the
 * phone is too short for a screen at that size, the whole app scales down a
 * touch instead, so nothing is ever cut off at the bottom.
 *
 *  --z   scale of the design (the #root zoom)
 *  --sh  screen height in design px: exactly the visible height, so the
 *        bottom bar sits on the bottom edge
 *
 * The mock-ups leave TRIM px empty at the top for a phone status bar. A real
 * phone draws its status bar (or browser bar) outside the page, so that
 * space is lifted off the top, and the safe areas (notch, home indicator)
 * are respected instead.
 */
const TRIM = 32;
/** Design height a screen needs, top padding included. Measured: every screen fits 700; Welcome is drawn at fixed spots and needs 750 (770 leaves a margin). */
const NEED_DEFAULT = 700;
const NEED: Record<string, number> = { '/welcome': 770, '/founder': 0, '/room': 740 };
/** Live games add a round-and-clock line and the reactions tray. */
const NEED_LIKE: [RegExp, number][] = [
  [/^\/play\/(guessing|xo|walls)\/online\/[A-Za-z0-9]{4}$/, 810],
  [/^\/join\/[A-Za-z0-9]{4}$/, 740],
];

let need = NEED_DEFAULT;
let last = { w: 0, h: 0 };

let probe: HTMLDivElement | null = null;
function measureProbe() {
  if (!probe) {
    probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText =
      'position:fixed;left:0;top:0;bottom:0;width:0;visibility:hidden;pointer-events:none;' +
      'padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:border-box';
    document.body.appendChild(probe);
  }
  const cs = getComputedStyle(probe);
  return {
    height: probe.getBoundingClientRect().height,
    top: parseFloat(cs.paddingTop) || 0,
    bottom: parseFloat(cs.paddingBottom) || 0,
  };
}

function typing(): boolean {
  const el = document.activeElement as HTMLElement | null;
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
}

function isIOS() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function fitScreen() {
  if (typeof document === 'undefined' || !document.body) return;
  const de = document.documentElement;
  const w = de.clientWidth || window.innerWidth || 390;
  const p = measureProbe();
  // The smallest honest answer wins: some phones report the full screen while the status bar takes a slice.
  const heights = [window.innerHeight, de.clientHeight, p.height].filter((x) => x > 0);
  let h = heights.length ? Math.min(...heights) : 844;
  const top = p.top;
  // iPhone home-screen app: if the page claims the whole screen while the status bar sits
  // above it (no safe area reported), take the status bar off so the bottom is not cut.
  const standalone = (navigator as { standalone?: boolean }).standalone === true;
  if (isIOS() && standalone && top === 0 && h >= Math.max(screen.height, screen.width) - 1 && h > w) {
    h -= p.bottom > 0 ? 47 : 20;
  }
  // The keyboard shrinks the page on some phones: keep the layout still while typing.
  if (typing() && w === last.w && last.h > h) h = last.h;
  last = { w, h };

  const bottomGap = Math.max(0, p.bottom - 12); // keep buttons clear of the home indicator
  const avail = Math.max(320, h - top - bottomGap);
  const room = need > 0 ? need - TRIM : 0;
  const z = Math.min(w / 390, 1.15, room > 0 ? avail / room : Infinity);

  const s = de.style;
  s.setProperty('--z', String(z));
  s.setProperty('--sh', `${Math.floor(avail / z) + TRIM}px`);
  // Lift the empty top of the design off the screen; push down below a notch if there is one.
  s.setProperty('--lift', `${top - TRIM * z}px`);
}

/** Each screen can need a different height; call on every route change. */
export function fitRoute(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  const n = NEED[path] ?? NEED_LIKE.find(([re]) => re.test(path))?.[1] ?? NEED_DEFAULT;
  if (n === need) return;
  need = n;
  fitScreen();
}

/** Re-measure whenever the phone may have changed what it shows. */
export function startFitting() {
  fitScreen();
  const again = () => fitScreen();
  window.addEventListener('resize', again);
  window.addEventListener('orientationchange', () => setTimeout(again, 250));
  window.addEventListener('pageshow', again);
  window.addEventListener('load', again);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && again());
  // Leaving a text box closes the keyboard: measure again once it has gone.
  document.addEventListener('focusout', () => setTimeout(again, 350));
  // Home-screen apps on iPhone settle their size a moment after opening.
  for (const t of [120, 600, 1500]) setTimeout(again, t);
}

export function applySettings(s: SharedSettings) {
  const html = document.documentElement;
  html.dataset.motion = s.animations ? 'on' : 'off';
  html.style.setProperty('--ts', String(TEXT_SCALES[s.textScale] ?? 1));
}
