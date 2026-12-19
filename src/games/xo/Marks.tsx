// X and O drawn as SVG (never as letters), so they look the same everywhere.
// Stroke is about 1/6 of the icon.

export function XMark({ size = 24, color = '#000000', stroke }: { size?: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke ?? 4} strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function OMark({ size = 24, color = '#0F766E', stroke }: { size?: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke ?? 4} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="7.5" />
    </svg>
  );
}

export function Mark({ mark, size, color, stroke }: { mark: 'X' | 'O'; size?: number; color?: string; stroke?: number }) {
  return mark === 'X' ? <XMark size={size} color={color} stroke={stroke} /> : <OMark size={size} color={color} stroke={stroke} />;
}
