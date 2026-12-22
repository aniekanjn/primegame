// @ts-nocheck
/* Ported from Leaderboard.dc.html. */
import { Fragment } from 'react';
import { go } from '../ui/go';
import { Avatar } from '../ui/Avatar';
import './Leaderboard.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function LeaderboardView({ v }: { v: any }) {
  return (
    <div style={{ width: '390px', height: 'var(--sh)', boxSizing: 'border-box', background: '#FFFFFF', position: 'relative', overflow: 'hidden' }} className="s-Leaderboard">
      <div className="lbcol" style={{ position: 'absolute', inset: '0', padding: '52px 20px 116px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', overscrollBehavior: 'contain' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a {...go(v, 'Scores')} aria-label="Back" className="press" style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center' }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Leaderboard</span>
          <span style={{ width: '44px' }} />
        </div>
        <div style={{ position: 'relative', zIndex: '30', display: 'flex', gap: '8px' }}>
          <div style={{ position: 'relative', flex: '1.1' }}>
            <button
              onClick={v.toggleGame}
              aria-haspopup="listbox"
              aria-expanded={v.gameOpen}
              className="press"
              style={{
                width: '100%',
                height: '42px',
                padding: '0 12px 0 14px',
                border: '1.5px solid #EAEAEE',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#1B1830',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: '700',
                  fontSize: 'calc(15px * var(--ts, 1))',
                  whiteSpace: 'nowrap',
                }}
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinejoin="round">
                  <rect x="4" y="4" width="7" height="7" rx="2" />
                  <rect x="13" y="4" width="7" height="7" rx="2" />
                  <rect x="4" y="13" width="7" height="7" rx="2" />
                  <rect x="13" y="13" width="7" height="7" rx="2" />
                </svg>
                {v.gameLabel}
              </span>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1830"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: `rotate(${v.gameOpenChev}deg)`, transition: 'transform 180ms' }}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {v.gameOpen ? (
              <>
                <div
                  role="listbox"
                  aria-label="Game"
                  className="pop"
                  style={{
                    position: 'absolute',
                    left: '0',
                    top: '48px',
                    width: '100%',
                    minWidth: '180px',
                    padding: '6px',
                    borderRadius: '18px',
                    background: '#FFFFFF',
                    border: '1px solid #EAEAEE',
                    boxShadow: '0 16px 36px rgba(27,24,48,.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  {v.games.map((o: any, i_o: number) => (
                    <Fragment key={i_o}>
                      <button
                        role="option"
                        onClick={o.pick}
                        aria-selected={o.on}
                        style={{
                          height: '42px',
                          border: '0',
                          borderRadius: '12px',
                          background: o.bg,
                          color: '#1B1830',
                          fontSize: 'calc(15px * var(--ts, 1))',
                          fontWeight: o.fw,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0 12px',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: o.dot }} />
                          {o.label}
                        </span>
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#4B3FA8"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ opacity: o.tick }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
          <div style={{ position: 'relative', flex: '1' }}>
            <button
              onClick={v.togglePeriod}
              aria-haspopup="listbox"
              aria-expanded={v.periodOpen}
              className="press"
              style={{
                width: '100%',
                height: '42px',
                padding: '0 12px 0 14px',
                border: '1.5px solid #EAEAEE',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#1B1830',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: '700',
                  fontSize: 'calc(15px * var(--ts, 1))',
                  whiteSpace: 'nowrap',
                }}
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="5" width="16" height="15" rx="3" />
                  <path d="M4 10h16M9 3v4M15 3v4" />
                </svg>
                {v.periodLabel}
              </span>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1830"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: `rotate(${v.periodOpenChev}deg)`, transition: 'transform 180ms' }}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {v.periodOpen ? (
              <>
                <div
                  role="listbox"
                  aria-label="Time range"
                  className="pop"
                  style={{
                    position: 'absolute',
                    left: '0',
                    top: '48px',
                    width: '100%',
                    minWidth: '180px',
                    padding: '6px',
                    borderRadius: '18px',
                    background: '#FFFFFF',
                    border: '1px solid #EAEAEE',
                    boxShadow: '0 16px 36px rgba(27,24,48,.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  {v.periods.map((o: any, i_o: number) => (
                    <Fragment key={i_o}>
                      <button
                        role="option"
                        onClick={o.pick}
                        aria-selected={o.on}
                        style={{
                          height: '42px',
                          border: '0',
                          borderRadius: '12px',
                          background: o.bg,
                          color: '#1B1830',
                          fontSize: 'calc(15px * var(--ts, 1))',
                          fontWeight: o.fw,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0 12px',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: o.dot }} />
                          {o.label}
                        </span>
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#4B3FA8"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ opacity: o.tick }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div
            role="group"
            aria-label="Who"
            style={{ flex: '1', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '4px', padding: '4px', borderRadius: '999px', background: '#F5F5F7' }}
          >
            {v.scopes.map((o: any, i_o: number) => (
              <Fragment key={i_o}>
                <button
                  onClick={o.pick}
                  aria-pressed={o.on}
                  style={{
                    height: '34px',
                    border: '0',
                    borderRadius: '999px',
                    background: o.bg,
                    color: o.fg,
                    fontSize: 'calc(14px * var(--ts, 1))',
                    fontWeight: '600',
                    transition: 'background-color 180ms, color 180ms',
                    boxShadow: o.sh,
                  }}
                >
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div role="group" aria-label="Rank by" style={{ flex: 'none', display: 'flex', gap: '2px', padding: '4px', borderRadius: '999px', background: '#1B1830' }}>
            {v.ranks.map((k: any, i_k: number) => (
              <Fragment key={i_k}>
                <button
                  onClick={k.pick}
                  aria-pressed={k.on}
                  style={{
                    height: '34px',
                    padding: '0 12px',
                    border: '0',
                    borderRadius: '999px',
                    background: k.bg,
                    color: k.fg,
                    fontSize: 'calc(13px * var(--ts, 1))',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'background-color 180ms, color 180ms',
                  }}
                >
                  {k.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        {v.isAll ? (
          <>
            <div
              className="rise"
              aria-label={v.champ.aria}
              style={{
                position: 'relative',
                overflow: 'hidden',
                height: '150px',
                boxSizing: 'border-box',
                padding: '16px 18px',
                borderRadius: '28px',
                background: v.champ.bg,
                border: `1.5px solid ${v.champ.bd}`,
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: '-4px',
                  bottom: '-58px',
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: '800',
                  fontSize: 'calc(190px * var(--ts, 1))',
                  lineHeight: '1',
                  color: v.champ.num,
                }}
              >
                1
              </span>
              <svg aria-hidden="true" className="twinkle" style={{ position: 'absolute', right: '22px', top: '14px' }} width="16" height="16" viewBox="0 0 24 24" fill={v.champ.spark}>
                <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
              </svg>
              <svg
                aria-hidden="true"
                className="twinkle"
                style={{ position: 'absolute', right: '64px', top: '34px', animationDelay: '.7s' }}
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill={v.champ.spark}
              >
                <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
              </svg>
              <svg
                aria-hidden="true"
                className="twinkle"
                style={{ position: 'absolute', left: '92px', bottom: '16px', animationDelay: '1.3s' }}
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill={v.champ.spark}
              >
                <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
              </svg>
              <div style={{ position: 'relative', flex: 'none', width: '84px', display: 'flex', justifyContent: 'center', paddingTop: '14px' }}>
                {v.champ.isPts ? (
                  <>
                    <span className="crown" aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '-6px', zIndex: '2' }}>
                      <svg width="38" height="28" viewBox="0 0 30 22" fill="#FFE9A8" stroke="#1B1830" strokeWidth="2" strokeLinejoin="round">
                        <path d="M3 19 L2 6 L9 11 L15 2 L21 11 L28 6 L27 19 Z" />
                        <circle cx="15" cy="13" r="2" fill="#B7ACFA" stroke="none" />
                      </svg>
                    </span>
                  </>
                ) : null}
                {v.champ.isWins ? (
                  <>
                    <span
                      className="crown"
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '-8px',
                        zIndex: '2',
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#FFC94D',
                        border: '2px solid #1B1830',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                      </svg>
                    </span>
                  </>
                ) : null}
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '78px',
                    height: '78px',
                    borderRadius: '50%',
                    background: v.champ.bg,
                    boxShadow: `0 0 0 4px ${v.champ.ring}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {v.champ.a0 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{ animationDelay: '0s' }}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {v.champ.a1 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{ animationDelay: '1.2s' }}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {v.champ.a2 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{ animationDelay: '2s' }}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {v.champ.a3 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{ animationDelay: '.6s' }}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {v.champ.a4 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{ animationDelay: '1.6s' }}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {v.champ.a5 ? (
                    <>
                      <svg aria-hidden="true" width="56" height="56" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{ animationDelay: '.9s' }}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
              </div>
              <div style={{ position: 'relative', flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontSize: 'calc(11px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.1em', textTransform: 'uppercase', color: v.champ.accent }}>{v.champ.label}</span>
                <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(28px * var(--ts, 1))', letterSpacing: '-0.03em', lineHeight: '1.05' }}>
                  {v.champ.name}
                </span>
                <span
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(30px * var(--ts, 1))', letterSpacing: '-0.03em', lineHeight: '1.05', marginTop: '4px' }}
                >
                  {v.champ.big}
                  <span style={{ font: '600 14px Inter, sans-serif', color: '#6B6785' }}> {v.champ.unit}</span>
                </span>
                <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.champ.sub}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '2px' }}>
              <span style={{ fontSize: 'calc(11px * var(--ts, 1))', fontWeight: '600', letterSpacing: '.1em', textTransform: 'uppercase', color: '#6B6785' }}>{v.allTitle}</span>
              <a {...go(v, 'Points')} style={{ fontSize: 'calc(12px * var(--ts, 1))', fontWeight: '600', color: '#4B3FA8', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                How points work
              </a>
            </div>
          </>
        ) : null}
        {v.isGame ? (
          <>
            <div aria-label="Top three" style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '18px 6px 0' }}>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: v.p2.bg,
                    boxShadow: `0 0 0 3px ${v.p2.ring}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {v.p2.a0 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{ animationDelay: '0s' }}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {v.p2.a1 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{ animationDelay: '1.2s' }}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {v.p2.a2 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{ animationDelay: '2s' }}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {v.p2.a3 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{ animationDelay: '.6s' }}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {v.p2.a4 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{ animationDelay: '1.6s' }}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {v.p2.a5 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{ animationDelay: '.9s' }}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <span style={{ fontSize: 'calc(14px * var(--ts, 1))', fontWeight: '600', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.p2.name}</span>
                <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.p2.value}</span>
                <div
                  className="grow"
                  style={{
                    alignSelf: 'stretch',
                    height: '56px',
                    borderRadius: '16px 16px 6px 6px',
                    background: v.p2.block,
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '8px',
                    boxSizing: 'border-box',
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: '800',
                    fontSize: 'calc(22px * var(--ts, 1))',
                    color: '#4B3FA8',
                  }}
                >
                  {v.p2.rank}
                </div>
              </div>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', position: 'relative' }}>
                <span className="crown" aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '-18px', zIndex: '2' }}>
                  <svg width="30" height="22" viewBox="0 0 30 22" fill="#FFE9A8" stroke="#1B1830" strokeWidth="2" strokeLinejoin="round">
                    <path d="M3 19 L2 6 L9 11 L15 2 L21 11 L28 6 L27 19 Z" />
                  </svg>
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    background: v.p1.bg,
                    boxShadow: `0 0 0 3px ${v.p1.ring}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {v.p1.a0 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{ animationDelay: '0s' }}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {v.p1.a1 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{ animationDelay: '1.2s' }}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {v.p1.a2 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{ animationDelay: '2s' }}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {v.p1.a3 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{ animationDelay: '.6s' }}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {v.p1.a4 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{ animationDelay: '1.6s' }}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {v.p1.a5 ? (
                    <>
                      <svg aria-hidden="true" width="42" height="42" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{ animationDelay: '.9s' }}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <span style={{ fontSize: 'calc(14px * var(--ts, 1))', fontWeight: '600', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.p1.name}</span>
                <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.p1.value}</span>
                <div
                  className="grow"
                  style={{
                    alignSelf: 'stretch',
                    height: '80px',
                    borderRadius: '16px 16px 6px 6px',
                    background: v.p1.block,
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '8px',
                    boxSizing: 'border-box',
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: '800',
                    fontSize: 'calc(22px * var(--ts, 1))',
                    color: '#4B3FA8',
                  }}
                >
                  {v.p1.rank}
                </div>
              </div>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: v.p3.bg,
                    boxShadow: `0 0 0 3px ${v.p3.ring}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {v.p3.a0 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{ animationDelay: '0s' }}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {v.p3.a1 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{ animationDelay: '1.2s' }}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {v.p3.a2 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{ animationDelay: '2s' }}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {v.p3.a3 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{ animationDelay: '.6s' }}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {v.p3.a4 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{ animationDelay: '1.6s' }}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {v.p3.a5 ? (
                    <>
                      <svg aria-hidden="true" width="35" height="35" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{ animationDelay: '.9s' }}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <span style={{ fontSize: 'calc(14px * var(--ts, 1))', fontWeight: '600', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.p3.name}</span>
                <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{v.p3.value}</span>
                <div
                  className="grow"
                  style={{
                    alignSelf: 'stretch',
                    height: '40px',
                    borderRadius: '16px 16px 6px 6px',
                    background: v.p3.block,
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '8px',
                    boxSizing: 'border-box',
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: '800',
                    fontSize: 'calc(22px * var(--ts, 1))',
                    color: '#4B3FA8',
                  }}
                >
                  {v.p3.rank}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 'calc(11px * var(--ts, 1))', fontWeight: '600', letterSpacing: '.1em', textTransform: 'uppercase', color: '#6B6785' }}>{v.gameTitle}</span>
              <a {...go(v, 'Points')} style={{ fontSize: 'calc(12px * var(--ts, 1))', fontWeight: '600', color: '#4B3FA8', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                How points work
              </a>
            </div>
          </>
        ) : null}
        <div role="list" style={{ display: 'flex', flexDirection: 'column', margin: '0 -4px' }}>
          {v.note ? (
            <div role="status" style={{ padding: '18px 12px', textAlign: 'center', fontSize: 'calc(14px * var(--ts, 1))', lineHeight: '1.4', color: '#6B6785' }}>{v.note}</div>
          ) : null}
          {v.rows.map((r: any, i_r: number) => (
            <Fragment key={i_r}>
              <div
                role="listitem"
                className="rise"
                style={{ animationDelay: r.d, display: 'flex', alignItems: 'center', gap: '12px', padding: '7px 10px 7px 6px', borderRadius: '18px', border: `2px solid ${r.bd}`, background: r.rowBg }}
              >
                <span style={{ width: '26px', textAlign: 'center', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(16px * var(--ts, 1))', color: '#6B6785' }}>
                  {r.rank}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: r.bg,
                    boxShadow: `0 0 0 0px ${r.ring}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {r.a0 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{ animationDelay: '0s' }}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {r.a1 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{ animationDelay: '1.2s' }}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {r.a2 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{ animationDelay: '2s' }}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {r.a3 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{ animationDelay: '.6s' }}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {r.a4 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{ animationDelay: '1.6s' }}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {r.a5 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{ animationDelay: '.9s' }}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 'calc(15px * var(--ts, 1))', fontWeight: '600' }}>{r.name}</span>
                  <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#6B6785' }}>{r.sub}</span>
                </div>
                <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(20px * var(--ts, 1))' }}>
                  {r.value}
                  <span style={{ font: '600 12px Inter, sans-serif', color: '#6B6785' }}> {r.unit}</span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      {v.meShow ? (
      <div
        aria-label="Your rank"
        style={{
          position: 'absolute',
          left: '12px',
          right: '12px',
          bottom: '22px',
          height: '62px',
          borderRadius: '22px',
          background: '#1B1830',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '0 16px 0 10px',
          boxShadow: '0 12px 28px rgba(27,24,48,.22)',
        }}
      >
        <span style={{ width: '44px', textAlign: 'center', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(18px * var(--ts, 1))', color: '#B7ACFA' }}>
          {v.meRank}
        </span>
        <span aria-hidden="true" style={{ flex: 'none', width: '40px', height: '40px', borderRadius: '50%', background: '#EEEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Avatar i={v.meAvatar} size={29} />
        </span>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 'calc(15px * var(--ts, 1))', fontWeight: '600' }}>You · {v.meName}</span>
          <span style={{ fontSize: 'calc(12px * var(--ts, 1))', color: '#CFC7FB' }}>{v.meSub}</span>
        </div>
        <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '800', fontSize: 'calc(20px * var(--ts, 1))' }}>
          {v.meValue}
          <span style={{ font: '600 12px Inter, sans-serif', color: '#CFC7FB' }}> {v.meUnit}</span>
        </span>
      </div>
      ) : null}
      {v.overlay}
    </div>
  );
}
