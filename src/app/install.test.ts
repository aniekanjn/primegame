import { describe, expect, it } from 'vitest';
import { chromeIntentUrl, device, wayFor } from './install';

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  ipadDesktop: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  instaAndroid:
    'Mozilla/5.0 (Linux; Android 14; SM-S918B Build/UP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36 Instagram 350.0.0.0',
  whatsappAndroid:
    'Mozilla/5.0 (Linux; Android 13; TECNO KI5k Build/TP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36',
  fbIos: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/480.0]',
  desktop: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};

describe('install pop-up: which way to install', () => {
  it('uses the one-tap install whenever the browser offers it', () => {
    expect(wayFor(device(UA.android, 'Linux armv8l', 5), true)).toBe('prompt');
    expect(wayFor(device(UA.desktop, 'Win32', 0), true)).toBe('prompt');
  });
  it('shows Share → Add to Home Screen on iPhone and iPad', () => {
    expect(wayFor(device(UA.iphone, 'iPhone', 5), false)).toBe('ios');
    expect(wayFor(device(UA.ipadDesktop, 'MacIntel', 5), false)).toBe('ios');
  });
  it('shows the menu steps on Android when the browser gives no install event', () => {
    expect(wayFor(device(UA.android, 'Linux armv8l', 5), false)).toBe('android');
  });
  it('sends in-app browsers out to the real browser', () => {
    expect(wayFor(device(UA.instaAndroid, 'Linux armv8l', 5), false)).toBe('inapp-android');
    // WhatsApp and other apps open links in an Android WebView ("; wv)"), which can't install
    expect(wayFor(device(UA.whatsappAndroid, 'Linux armv8l', 5), false)).toBe('inapp-android');
    expect(wayFor(device(UA.fbIos, 'iPhone', 5), false)).toBe('inapp-ios');
  });
  it('stays quiet on a computer that cannot install, and on a Mac without touch', () => {
    expect(wayFor(device(UA.desktop, 'Win32', 0), false)).toBeNull();
    expect(wayFor(device(UA.ipadDesktop, 'MacIntel', 0), false)).toBeNull();
  });
  it('builds a Chrome link that comes back to the same page', () => {
    const u = chromeIntentUrl('https://aniekanjn.github.io/primegame/');
    expect(u.startsWith('intent://aniekanjn.github.io/primegame/#Intent;scheme=https;package=com.android.chrome;')).toBe(true);
    expect(u).toContain(encodeURIComponent('https://aniekanjn.github.io/primegame/'));
  });
});
