// @ts-nocheck
/* Ported from History.dc.html. */
import { Fragment } from 'react';
import { go } from '../ui/go';
import './History.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function HistoryView({ v }: { v: any }) {
  return (
    <div style={{ width: '390px', height: 'var(--sh)', boxSizing: 'border-box', background: '#FFFFFF', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="s-History">
      <div style={{ flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '52px 20px 8px' }}>
        <a {...go(v, 'Scores')} aria-label="Back to Scores" className="press" style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center' }}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </a>
        <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: '-0.02em' }}>All your games</span>
        <span style={{ width: '44px' }} />
      </div>
      <div className="scroll" style={{ flex: '1', minHeight: '0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', padding: '4px 20px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 'calc(11px * var(--ts, 1))', fontWeight: '600', letterSpacing: '.1em', textTransform: 'uppercase', color: '#6B6785' }}>Win rate by game</span>
          <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.totalLabel}</span>
        </div>
        <div className="rise" style={{ padding: '12px 14px', borderRadius: '22px', border: '1.5px solid #EAEAEE', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              aria-hidden="true"
              style={{ flex: 'none', width: '38px', height: '38px', borderRadius: '12px', background: '#EEEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg width="26" height="23" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="4.5" strokeLinejoin="round">
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="48" cy="60" r="6" fill="#1B1830" stroke="none" />
                <circle cx="76" cy="60" r="6" fill="#1B1830" stroke="none" />
              </svg>
            </span>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(18px * var(--ts, 1))' }}>Guessing</span>
              <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.wr.guess.played}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(26px * var(--ts, 1))', lineHeight: '1', color: '#157A43' }}>{v.wr.guess.won}%</span>
              <span style={{ fontSize: 'calc(11px * var(--ts, 1))', color: '#6B6785' }}>win rate</span>
            </div>
          </div>
          <div role="img" aria-label={v.wr.guess.aria} style={{ display: 'flex', height: '10px', borderRadius: '999px', overflow: 'hidden', gap: '2px' }}>
            <span style={{ width: v.wr.guess.won + '%', background: '#2BB463' }} />
            <span style={{ width: v.wr.guess.lost + '%', background: '#D6D6DE' }} />
          </div>
          <div style={{ display: 'flex', gap: '14px', fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2BB463' }} />
              <b style={{ color: '#157A43' }}>{v.wr.guess.won}%</b>
              {' won'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#D6D6DE' }} />
              <b style={{ color: '#1B1830' }}>{v.wr.guess.lost}%</b>
              {' lost'}
            </span>
          </div>
        </div>
        <div className="rise" style={{ padding: '12px 14px', borderRadius: '22px', border: '1.5px solid #EAEAEE', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              aria-hidden="true"
              style={{ flex: 'none', width: '38px', height: '38px', borderRadius: '12px', background: '#F3F0FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg width="24" height="24" viewBox="12 12 76 76" fill="none" stroke="#1B1830" strokeWidth="5">
                <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
              </svg>
            </span>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(18px * var(--ts, 1))' }}>XO</span>
              <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.wr.xo.played}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(26px * var(--ts, 1))', lineHeight: '1', color: '#157A43' }}>{v.wr.xo.won}%</span>
              <span style={{ fontSize: 'calc(11px * var(--ts, 1))', color: '#6B6785' }}>win rate</span>
            </div>
          </div>
          <div role="img" aria-label={v.wr.xo.aria} style={{ display: 'flex', height: '10px', borderRadius: '999px', overflow: 'hidden', gap: '2px' }}>
            <span style={{ width: v.wr.xo.won + '%', background: '#2BB463' }} />
            <span style={{ width: v.wr.xo.draw + '%', background: '#B7ACFA' }} />
            <span style={{ width: v.wr.xo.lost + '%', background: '#D6D6DE' }} />
          </div>
          <div style={{ display: 'flex', gap: '14px', fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2BB463' }} />
              <b style={{ color: '#157A43' }}>{v.wr.xo.won}%</b>
              {' won'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#B7ACFA' }} />
              <b style={{ color: '#4B3FA8' }}>{v.wr.xo.draw}%</b>
              {' draw'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#D6D6DE' }} />
              <b style={{ color: '#1B1830' }}>{v.wr.xo.lost}%</b>
              {' lost'}
            </span>
          </div>
        </div>
        <div className="rise" style={{ padding: '12px 14px', borderRadius: '22px', border: '1.5px solid #EAEAEE', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              aria-hidden="true"
              style={{ flex: 'none', width: '38px', height: '38px', borderRadius: '12px', background: '#FFF6D6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg width="26" height="22" viewBox="12 18 86 64" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinejoin="round">
                <rect x="14" y="20" width="82" height="60" rx="14" fill="#FFE9A8" />
                <circle cx="45" cy="38" r="9" fill="#FFFFFF" />
                <circle cx="65" cy="38" r="9" fill="#FFFFFF" />
                <circle cx="46" cy="39" r="4" fill="#1B1830" stroke="none" />
                <circle cx="66" cy="39" r="4" fill="#1B1830" stroke="none" />
                <path d="M47 60 Q55 69 63 60 Z" fill="#1B1830" />
              </svg>
            </span>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(18px * var(--ts, 1))' }}>Walls</span>
              <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.wr.walls.played}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(26px * var(--ts, 1))', lineHeight: '1', color: '#157A43' }}>{v.wr.walls.won}%</span>
              <span style={{ fontSize: 'calc(11px * var(--ts, 1))', color: '#6B6785' }}>win rate</span>
            </div>
          </div>
          <div role="img" aria-label={v.wr.walls.aria} style={{ display: 'flex', height: '10px', borderRadius: '999px', overflow: 'hidden', gap: '2px' }}>
            <span style={{ width: v.wr.walls.won + '%', background: '#2BB463' }} />
            <span style={{ width: v.wr.walls.lost + '%', background: '#D6D6DE' }} />
          </div>
          <div style={{ display: 'flex', gap: '14px', fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2BB463' }} />
              <b style={{ color: '#157A43' }}>{v.wr.walls.won}%</b>
              {' won'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#D6D6DE' }} />
              <b style={{ color: '#1B1830' }}>{v.wr.walls.lost}%</b>
              {' lost'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '8px' }}>
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: '-0.02em' }}>Every game</span>
          <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.countLabel}</span>
        </div>
        <div role="tablist" aria-label="Filter by game" style={{ display: 'flex', gap: '6px' }}>
          {v.filters.map((f: any, i_f: number) => (
            <Fragment key={i_f}>
              <button
                role="tab"
                onClick={f.pick}
                aria-selected={f.on}
                className="press"
                style={{
                  height: '34px',
                  padding: '0 14px',
                  border: `1.5px solid ${f.bd}`,
                  borderRadius: '999px',
                  background: f.bg,
                  color: f.fg,
                  fontSize: 'calc(13px * var(--ts, 1))',
                  fontWeight: '600',
                }}
              >
                {f.label}
              </button>
            </Fragment>
          ))}
        </div>
        <div role="list" aria-label="All games played" style={{ display: 'flex', flexDirection: 'column', borderRadius: '22px', border: '1.5px solid #EAEAEE', overflow: 'hidden' }}>
          {v.empty ? (
              <div style={{ padding: '18px 14px', textAlign: 'center', fontSize: 'calc(14px * var(--ts, 1))', color: '#6B6785' }}>No games yet. Play one and it shows up here.</div>
            ) : null}
            {v.games.map((g: any, i_g: number) => (
            <Fragment key={i_g}>
              {g.hasHead ? (
                <>
                  <div
                    style={{
                      padding: '14px 14px 6px',
                      background: '#FAFAFB',
                      borderTop: g.headLine,
                      fontSize: 'calc(11px * var(--ts, 1))',
                      fontWeight: '600',
                      letterSpacing: '.1em',
                      textTransform: 'uppercase',
                      color: '#6B6785',
                    }}
                  >
                    {g.head}
                  </div>
                </>
              ) : null}
              <div role="listitem" className="rise" style={{ animationDelay: g.d, display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px 10px 10px', borderTop: g.line }}>
                <span
                  aria-hidden="true"
                  style={{ flex: 'none', width: '40px', height: '40px', borderRadius: '13px', background: g.tile, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {g.isGuess ? (
                    <>
                      <svg width="26" height="23" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="4.5" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                        <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                        <circle cx="48" cy="60" r="6" fill="#1B1830" stroke="none" />
                        <circle cx="76" cy="60" r="6" fill="#1B1830" stroke="none" />
                      </svg>
                    </>
                  ) : null}
                  {g.isXO ? (
                    <>
                      <svg width="24" height="24" viewBox="12 12 76 76" fill="none" stroke="#1B1830" strokeWidth="5">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                        <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                        <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                        <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                      </svg>
                    </>
                  ) : null}
                  {g.isWalls ? (
                    <>
                      <svg width="26" height="22" viewBox="12 18 86 64" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinejoin="round">
                        <rect x="14" y="20" width="82" height="60" rx="14" fill="#FFE9A8" />
                        <circle cx="45" cy="38" r="9" fill="#FFFFFF" />
                        <circle cx="65" cy="38" r="9" fill="#FFFFFF" />
                        <circle cx="46" cy="39" r="4" fill="#1B1830" stroke="none" />
                        <circle cx="66" cy="39" r="4" fill="#1B1830" stroke="none" />
                        <path d="M47 60 Q55 69 63 60 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: 'calc(15px * var(--ts, 1))', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.title}</span>
                  <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.detail}</span>
                </div>
                <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px' }}>
                  <span
                    style={{
                      height: '22px',
                      padding: '0 8px',
                      borderRadius: '999px',
                      background: g.pillBg,
                      color: g.pillFg,
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 'calc(11px * var(--ts, 1))',
                      fontWeight: '700',
                    }}
                  >
                    {g.result}
                  </span>
                  <span style={{ font: "700 14px 'Bricolage Grotesque'", color: '#4B3FA8' }}>{g.pts}</span>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      {v.overlay}
    </div>
  );
}
