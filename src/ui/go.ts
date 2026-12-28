// Navigation for the ported design screens. In the design files a link is
// href="Home.dc.html"; the converter turns that into {...go(v, 'Home')}.
// A screen can take over any link with v.on[Name] (sheets, game actions).
import { LEADERBOARD } from '../app/features';
import type { MouseEvent } from 'react';

export const PATHS: Record<string, string> = {
  Splash: '/',
  Invite: '/invite',
  Name: '/name',
  Home: '/home',
  Room: '/room',
  Scores: '/scores',
  Settings: '/settings',
  'Guess-Start': '/play/guessing',
  Prime: '/play/guessing/play',
  'Guess-Online': '/play/guessing/online',
  'Guess-Settings': '/play/guessing/settings',
  'X-Who': '/play/xo',
  XO: '/play/xo/game',
  'X-Online': '/play/xo/online',
  'X-Settings': '/play/xo/settings',
  'Walls-Start': '/play/walls',
  Walls: '/play/walls/game',
  'Walls-Online': '/play/walls/online',
  'Walls-Settings': '/play/walls/settings',
  Leaderboard: LEADERBOARD ? '/leaderboard' : '/scores',
  Points: '/points',
  'Challenge-Info': '/challenge',
  History: '/history',
  'Guess-Leaders': '/leaderboard/guessing',
  'X-Leaders': '/leaderboard/xo',
  'Walls-Leaders': '/leaderboard/walls',
};

let navigate: (to: string) => void = () => undefined;
export function setNavigator(fn: (to: string) => void) {
  navigate = fn;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function go(v: any, to: string) {
  const custom: (() => void) | undefined = v?.on?.[to];
  const path = PATHS[to];
  return {
    href: path ? base + path : '#',
    onClick: (e: MouseEvent) => {
      e.preventDefault();
      if (custom) custom();
      else if (path) navigate(path);
    },
  };
}
