// The six player avatars (Settings › Your avatar), drawn as in the design.
export const AVATAR_NAMES = ['Pip', 'Ex', 'Oh', 'Tri', 'Bun', 'Cubo'] as const

export function Avatar({ i, size = 34, stroke = 3.4 }: { i: number; size?: number; stroke?: number }) {
  switch (i) {
    case 0:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
      <g style={{animationDelay: "0s"}}>
      <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
      <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
      <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
      <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
      </g>
      <path d="M52 79 Q60 88 68 79" />
      </svg>
      )
    case 1:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
      <g style={{animationDelay: "1.2s"}}>
      <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
      <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
      <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
      <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
      </g>
      <path d="M45 60 Q50 63 56 59" />
      </svg>
      )
    case 2:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
      <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
      <g style={{animationDelay: "2s"}}>
      <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
      <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
      <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
      <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
      </g>
      <path d="M44 75 Q50 80 56 75" />
      </svg>
      )
    case 3:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
      <g style={{animationDelay: ".6s"}}>
      <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
      <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
      <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
      <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
      </g>
      <path d="M44 74 Q50 80 56 74" />
      </svg>
      )
    case 4:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
      <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
      <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
      <g style={{animationDelay: "1.6s"}}>
      <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
      <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
      <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
      <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
      </g>
      <path d="M46 72 Q50 76 54 72" />
      <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
      <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
      </svg>
      )
    case 5:
      return (
      <svg aria-hidden="true" width={size} height={size} viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 18 L50 8" />
      <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
      <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
      <g style={{animationDelay: ".9s"}}>
      <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
      <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
      <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
      <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
      </g>
      <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
      </svg>
      )
    default:
      return <Avatar i={0} size={size} stroke={stroke} />
  }
}

/** The soft circle behind each avatar (leaderboards, invites, game cards). */
export const AVATAR_TINT = ['#EEEAFE', '#F3F0FF', '#EEEAFE', '#FFF6D6', '#FFEFE7', '#E6F7EC'];
