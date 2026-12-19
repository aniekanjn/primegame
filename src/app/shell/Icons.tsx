type P = { size?: number };
const base = (size: number) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});

export const CloseIcon = ({ size = 18 }: P) => (
  <svg {...base(size)} strokeWidth={2.6}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const BackIcon = ({ size = 22 }: P) => (
  <svg {...base(size)} strokeWidth={2.4}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
);
export const ChevronIcon = ({ size = 24 }: P) => (
  <svg {...base(size)} strokeWidth={2.6}><path d="m9 6 6 6-6 6" /></svg>
);
export const GearIcon = ({ size = 20 }: P) => (
  <svg {...base(size)} strokeWidth={2}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </svg>
);
export const FriendsIcon = ({ size = 22 }: P) => (
  <svg {...base(size)} strokeWidth={2.2}>
    <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.6" /><path d="M16 14.2a5 5 0 0 1 5.5 4.8" />
  </svg>
);
export const DeleteIcon = ({ size = 26 }: P) => (
  <svg {...base(size)} strokeWidth={2.2}>
    <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" /><path d="m17 9-6 6M11 9l6 6" />
  </svg>
);
export const ArrowUp = ({ size = 32 }: P) => (
  <svg {...base(size)} strokeWidth={3}><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
);
export const ArrowDown = ({ size = 32 }: P) => (
  <svg {...base(size)} strokeWidth={3}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
);
export const PlusIcon = ({ size = 26 }: P) => (
  <svg {...base(size)} strokeWidth={2.4}><path d="M12 5v14M5 12h14" /></svg>
);
export const ResetIcon = ({ size = 22 }: P) => (
  <svg {...base(size)} strokeWidth={2.2}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
);
export const TrophyIcon = ({ size = 18 }: P) => (
  <svg {...base(size)} strokeWidth={2.2}>
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
  </svg>
);
export const UpDownIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m6 11 6-6 6 6" stroke="#0F766E" /><path d="m6 19 6-6 6 6" stroke="#000000" />
  </svg>
);
export const GridIcon = ({ size = 24 }: P) => (
  <svg {...base(size)} strokeWidth={2.2}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </svg>
);
