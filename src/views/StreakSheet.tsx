// @ts-nocheck
/* The daily streak pop-up (Streak.dc.html), drawn over the real Home. */
import { Fragment } from 'react';
import './Streak.css';

const FLAME = (
  <svg aria-hidden="true" width="104" height="118" viewBox="0 0 62 70" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
    <path d="M31 4 C34 16 50 22 52 40 C54 56 44 66 31 66 C18 66 8 57 9 43 C10 32 17 27 19 18 C24 24 25 28 26 30 C27 20 29 12 31 4 Z" fill="#FFC94D" />
    <path d="M31 34 C33 41 40 44 40 52 C40 58 36 62 31 62 C26 62 22 58 22 53 C22 47 27 44 31 34 Z" fill="#FFE9A8" strokeWidth="2" />
    <g className="blink">
      <circle cx="25" cy="40" r="5" fill="#FFFFFF" stroke="none" />
      <circle cx="37" cy="40" r="5" fill="#FFFFFF" stroke="none" />
      <circle cx="25.8" cy="40.8" r="2.4" fill="#1B1830" stroke="none" />
      <circle cx="37.8" cy="40.8" r="2.4" fill="#1B1830" stroke="none" />
    </g>
    <path d="M27 49 Q31 53 35 49" strokeWidth="2.2" />
    <circle cx="19" cy="47" r="2.6" fill="#F4A6C8" stroke="none" opacity=".8" />
    <circle cx="43" cy="47" r="2.6" fill="#F4A6C8" stroke="none" opacity=".8" />
  </svg>
);
const TICK = (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const GIFT = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="9" width="18" height="12" rx="2" />
    <path d="M12 9v12M3 13h18M12 9C10 4 6 5 7 8c.5 1.2 5 1 5 1s4.5.2 5-1c1-3-3-4-5 1" />
  </svg>
);

const T = (px: number) => `calc(${px}px * var(--ts, 1))`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function StreakSheetView({ v }: { v: any }) {
  return (
    <div className="s-Streak" style={{ position: 'absolute', inset: '0', zIndex: '50' }}>
      <div className="fade" onClick={v.close} style={{ position: 'absolute', inset: '0', background: 'rgba(27,24,48,.45)' }} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Daily streak"
        className="sheet"
        style={{ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#FFFFFF', borderRadius: '32px 32px 0 0', padding: '12px 20px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}
      >
        <span aria-hidden="true" style={{ width: '40px', height: '5px', borderRadius: '999px', background: '#EAEAEE' }} />
        <div aria-hidden="true" style={{ position: 'relative', width: '170px', height: '132px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: '0', borderRadius: '50%', background: 'radial-gradient(circle, #FFF4C2 0%, rgba(255,244,194,0) 70%)' }} />
          <span className="flick" style={{ position: 'relative', display: 'flex' }}>{FLAME}</span>
          <span
            className="burst"
            style={{ position: 'absolute', right: '-6px', top: '8px', height: '30px', padding: '0 10px', borderRadius: '999px', background: '#1B1830', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '4px', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: T(16), transform: 'rotate(6deg)' }}
          >
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="#B7ACFA">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" />
            </svg>
            {v.burst}
          </span>
        </div>
        <h2 style={{ margin: '0', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: T(30), letterSpacing: '-0.03em', lineHeight: '1.05' }}>{v.title}</h2>
        <p style={{ margin: '0', maxWidth: '310px', fontSize: T(15), lineHeight: '1.45', color: '#6B6785' }}>
          Come back every day and your daily points grow. Miss a day and you start again from Day 1.
        </p>
        <div style={{ alignSelf: 'stretch', padding: '14px 10px 12px', borderRadius: '24px', background: '#F7F5FF', marginTop: '2px' }}>
          <div aria-label={v.rowAria} style={{ display: 'flex', gap: '2px', alignSelf: 'stretch' }}>
            {v.days.map((d: any) => (
              <div key={d.n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', flex: '1' }}>
                <span style={{ fontSize: T(10), fontWeight: '600', letterSpacing: '.04em', color: '#6B6785' }}>DAY {d.n}</span>
                <span
                  className={d.today ? 'stampin today' : ''}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    boxSizing: 'border-box',
                    background: d.done ? '#B7ACFA' : d.gift ? '#FFF4C2' : '#F5F5F7',
                    border: d.done ? '2px solid #1B1830' : d.gift ? '2px dashed #1B1830' : '2px dashed #CFC7FB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {d.done ? TICK : d.gift ? GIFT : <span style={{ font: "700 13px 'Bricolage Grotesque'", color: '#6B6785' }}>{d.n}</span>}
                </span>
                <span style={{ fontSize: T(12), fontWeight: '700', lineHeight: '1.2', textAlign: 'center', color: d.done ? '#1B1830' : '#6B6785' }}>
                  +{d.pts}
                  {d.bonus ? (
                    <Fragment>
                      <br />
                      <span style={{ color: '#4B3FA8' }}>+{d.bonus}</span>
                    </Fragment>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
        <span style={{ fontSize: T(13), color: '#6B6785' }}>
          {'Tomorrow: '}
          <b style={{ color: '#1B1830' }}>+{v.tomorrow}</b>
          {v.nextBonus ? (
            <Fragment>
              {` · Day ${v.nextBonusDay} bonus: `}
              <b style={{ color: '#1B1830' }}>+{v.nextBonus}</b>
            </Fragment>
          ) : null}
        </span>
        <button
          onClick={v.collect}
          className="press"
          style={{ alignSelf: 'stretch', height: '56px', border: '0', borderRadius: '999px', background: v.btnBg, color: v.btnFg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: T(17), fontWeight: '600', transition: 'background-color 200ms, color 200ms' }}
        >
          {v.btnLabel}
        </button>
        <button
          onClick={v.close}
          className="press"
          style={{ alignSelf: 'stretch', height: '48px', border: '0', borderRadius: '999px', background: '#F5F5F7', color: '#1B1830', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: T(16), fontWeight: '600' }}
        >
          {v.closeLabel}
        </button>
      </div>
    </div>
  );
}
