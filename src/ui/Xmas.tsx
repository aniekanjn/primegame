import { isChristmas } from '../app/festive';

/** "Merry Christmas" line on Home, above the challenge card (20–31 Dec only). */
export function XmasGreeting() {
  if (!isChristmas()) return null;
  return (
    <div
      role="note"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        padding: '10px 14px',
        borderRadius: '18px',
        background: 'linear-gradient(90deg, #FFF0F0, #FFF7E8 50%, #EEF8F0)',
        border: '1.5px solid #F6D3D3',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '20px' }}>
        🎄
      </span>
      <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: 'calc(19px * var(--ts, 1))', letterSpacing: '-0.02em', color: '#C62F35' }}>
        Merry Christmas!
      </span>
      <span aria-hidden="true" style={{ fontSize: '20px' }}>
        🎅
      </span>
    </div>
  );
}
