// @ts-nocheck
/* Ported from Scores.dc.html. */
import { Fragment } from 'react';
import { go } from '../ui/go';
import { WHATSAPP_CHANNEL_URL } from '../app/challenge';
import './Scores.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ScoresView({ v }: { v: any }) {
  return (
    <div style={{ width: '390px', height: 'var(--sh)', boxSizing: 'border-box', background: '#FFFFFF', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="s-Scores">
      <div className="scroll" style={{ flex: '1', minHeight: '0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '18px', padding: '56px 20px 28px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', textAlign: 'center' }}>
          <h1 style={{ margin: '0', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(32px * var(--ts, 1))', lineHeight: '1.08', letterSpacing: '-0.03em' }}>
            Scores
          </h1>
          <p style={{ margin: '0', fontSize: 'calc(15px * var(--ts, 1))', color: '#6B6785' }}>Every game you’ve played, kept on this phone.</p>
        </div>
        <div className="rise" style={{ padding: '18px 18px 16px', borderRadius: '28px', background: '#F5F5F7', display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative' }}>
          <div aria-hidden="true" style={{ position: 'absolute', right: '14px', top: '-18px' }}>
            <svg width="92" height="92" viewBox="0 6 120 110" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <g className="cheer">
                <path d="M26 66 Q12 50 16 34" />
                <circle cx="17" cy="28" r="6" fill="#FFFFFF" />
              </g>
              <g className="cheer2">
                <path d="M94 66 Q108 50 104 34" />
                <circle cx="103" cy="28" r="6" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
              <path d="M36 60 Q46 50 56 60 M64 60 Q74 50 84 60" />
              <path d="M50 76 Q60 92 70 76 Z" fill="#1B1830" />
            </svg>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: 'calc(11px * var(--ts, 1))', fontWeight: '600', letterSpacing: '.1em', textTransform: 'uppercase', color: '#4B3FA8' }}>All games</span>
            <span
              style={{
                height: '24px',
                padding: '0 10px',
                borderRadius: '999px',
                background: '#E3F7EA',
                color: '#157A43',
                display: 'flex',
                alignItems: 'center',
                fontSize: 'calc(12px * var(--ts, 1))',
                fontWeight: '600',
                whiteSpace: 'nowrap',
              }}
            >
              {v.rate}% win rate
            </span>
          </div>
          <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '20px' }}>
            {v.ticks.map((t: any, i_t: number) => (
              <Fragment key={i_t}>
                <span className="tick" style={{ width: '3px', borderRadius: '2px', height: t.h, background: t.bg, animationDelay: t.d }} />
              </Fragment>
            ))}
          </div>
        </div>
        <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener" className="press rise" aria-label="Join our WhatsApp community. Challenge news, winners and new games. Opens WhatsApp." style={{animationDelay: "40ms", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#F5F5F7", color: "#1B1830"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
              <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
              <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
            </svg>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Join our WhatsApp community
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              Challenge news, winners and new games
            </span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
        <a
          {...go(v, 'Leaderboard')}
          aria-label={'Leaderboard. ' + v.lbSub}
          className="press rise"
          style={{ animationDelay: '80ms', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px 10px 10px', borderRadius: '22px', background: '#1B1830', color: '#FFFFFF' }}
        >
          <span
            aria-hidden="true"
            style={{ flex: 'none', width: '44px', height: '44px', borderRadius: '14px', background: '#FFE9A8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
            </svg>
          </span>
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontWeight: '600', fontSize: 'calc(15px * var(--ts, 1))' }}>Leaderboard</span>
            <span style={{ fontSize: 'calc(13px * var(--ts, 1))', color: '#CFC7FB' }}>{v.lbSub}</span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B7ACFA" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </a>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: '-0.02em' }}>Recent games</span>
            <a
              {...go(v, 'History')}
              style={{ fontSize: 'calc(14px * var(--ts, 1))', fontWeight: '600', color: '#4B3FA8', textDecoration: 'underline', textDecorationThickness: '2px', textUnderlineOffset: '4px' }}
            >
              See more
            </a>
          </div>
          <div role="list" aria-label="Recent games" style={{ display: 'flex', flexDirection: 'column', borderRadius: '22px', border: '1.5px solid #EAEAEE', overflow: 'hidden' }}>
            {v.noRecent ? (
              <div style={{ padding: '18px 14px', textAlign: 'center', fontSize: 'calc(14px * var(--ts, 1))', color: '#6B6785' }}>No games yet. Play one and it shows up here.</div>
            ) : null}
            {v.recent.map((g: any, i_g: number) => (
              <Fragment key={i_g}>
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
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '4px' }}>
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: '700', fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: '-0.02em' }}>Your stamps</span>
          <span style={{ fontFamily: 'Caveat, cursive', fontWeight: '700', fontSize: 'calc(19px * var(--ts, 1))', color: '#4B3FA8' }}>{v.gotCount} of 4 collected</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px' }}>
          {v.got[0] ? (
            <div
              className="drop"
              style={{ animationDelay: '200ms', padding: '6px', background: 'radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #B7ACFA 3.6px) 0 0 / 10px 10px', transform: 'rotate(-3deg)' }}
            >
              <div
                style={{
                  background: '#B7ACFA',
                  height: '116px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 6px 8px',
                  boxSizing: 'border-box',
                }}
              >
                <svg aria-hidden="true" width="56" height="50" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#FFFFFF" />
                  <path d="M36 60 Q46 50 56 60 M64 60 Q74 50 84 60" />
                  <path d="M50 76 Q60 90 70 76 Z" fill="#1B1830" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.08em', textTransform: 'uppercase', color: '#2E2670', textAlign: 'center' }}>First win</span>
              </div>
            </div>
          ) : (
            <div className="drop" style={{ animationDelay: '200ms', padding: '6px', border: '2px dashed #CFC7FB', borderRadius: '6px', transform: 'rotate(-3deg)' }}>
              <div style={{ height: '112px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px 6px', boxSizing: 'border-box' }}>
                <svg
                  aria-hidden="true"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8C7DEB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginTop: '8px' }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.06em', textTransform: 'uppercase', color: '#6B6785', textAlign: 'center' }}>First win</span>
              </div>
            </div>
          )}
          {v.got[1] ? (
            <div
              className="drop"
              style={{ animationDelay: '320ms', padding: '6px', background: 'radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #1B1830 3.6px) 0 0 / 10px 10px', transform: 'rotate(2deg)' }}
            >
              <div
                style={{
                  background: '#1B1830',
                  height: '116px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '6px 6px 8px',
                  boxSizing: 'border-box',
                }}
              >
                <span style={{ font: "800 56px 'Bricolage Grotesque'", lineHeight: '1', color: '#B7ACFA' }}>3</span>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.08em', textTransform: 'uppercase', color: '#EEEAFE', textAlign: 'center' }}>In 3 tries</span>
              </div>
            </div>
          ) : (
            <div className="drop" style={{ animationDelay: '320ms', padding: '6px', border: '2px dashed #CFC7FB', borderRadius: '6px', transform: 'rotate(2deg)' }}>
              <div style={{ height: '112px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px 6px', boxSizing: 'border-box' }}>
                <svg
                  aria-hidden="true"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8C7DEB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginTop: '8px' }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.06em', textTransform: 'uppercase', color: '#6B6785', textAlign: 'center' }}>In 3 tries</span>
              </div>
            </div>
          )}
          {v.got[2] ? (
            <div
              className="drop"
              style={{ animationDelay: '440ms', padding: '6px', background: 'radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #DCD5FF 3.6px) 0 0 / 10px 10px', transform: 'rotate(-1deg)' }}
            >
              <div
                style={{
                  background: '#DCD5FF',
                  height: '116px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 6px 8px',
                  boxSizing: 'border-box',
                }}
              >
                <svg aria-hidden="true" width="60" height="50" viewBox="0 0 60 50" fill="none" stroke="#1B1830" strokeWidth="4" strokeLinecap="round">
                  <path d="M4 8 L16 20 M16 8 L4 20 M24 8 L36 20 M36 8 L24 20 M44 8 L56 20 M56 8 L44 20" />
                  <path d="M4 36 Q30 30 56 36" strokeWidth="2.5" stroke="#2E2670" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.08em', textTransform: 'uppercase', color: '#2E2670', textAlign: 'center' }}>
                  3 XO wins in a row
                </span>
              </div>
            </div>
          ) : (
            <div className="drop" style={{ animationDelay: '440ms', padding: '6px', border: '2px dashed #CFC7FB', borderRadius: '6px', transform: 'rotate(-1deg)' }}>
              <div style={{ height: '112px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px 6px', boxSizing: 'border-box' }}>
                <svg
                  aria-hidden="true"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8C7DEB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginTop: '8px' }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.06em', textTransform: 'uppercase', color: '#6B6785', textAlign: 'center' }}>
                  3 XO wins in a row
                </span>
              </div>
            </div>
          )}
          {v.got[3] ? (
            <div
              className="drop"
              style={{ animationDelay: '560ms', padding: '6px', background: 'radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #FFE9A8 3.6px) 0 0 / 10px 10px', transform: 'rotate(3deg)' }}
            >
              <div
                style={{
                  background: '#FFE9A8',
                  height: '116px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 4px 8px',
                  boxSizing: 'border-box',
                }}
              >
                <svg aria-hidden="true" width="52" height="44" viewBox="0 0 52 44" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinejoin="round">
                  <rect x="2" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
                  <rect x="19" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
                  <rect x="36" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.06em', textTransform: 'uppercase', color: '#2E2670', textAlign: 'center' }}>
                  Walls: win with 3 walls left
                </span>
              </div>
            </div>
          ) : (
            <div className="drop" style={{ animationDelay: '560ms', padding: '6px', border: '2px dashed #CFC7FB', borderRadius: '6px', transform: 'rotate(3deg)' }}>
              <div style={{ height: '112px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px 6px', boxSizing: 'border-box' }}>
                <svg
                  aria-hidden="true"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8C7DEB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginTop: '8px' }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                <span style={{ fontSize: 'calc(10px * var(--ts, 1))', fontWeight: '700', letterSpacing: '.06em', textTransform: 'uppercase', color: '#6B6785', textAlign: 'center' }}>
                  Walls: win with 3 walls left
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      <nav aria-label="Main" style={{ display: 'flex', justifyContent: 'space-around', padding: '10px 24px 28px', borderTop: '1px solid #EAEAEE', background: '#FFFFFF' }}>
        <a
          {...go(v, 'Home')}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            minWidth: '64px',
            paddingTop: '4px',
            fontSize: 'calc(12px * var(--ts, 1))',
            fontWeight: '500',
            color: '#6B6785',
          }}
        >
          <span style={{ width: '56px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinejoin="round">
              <rect x="4" y="4" width="7" height="7" rx="2" />
              <rect x="13" y="4" width="7" height="7" rx="2" />
              <rect x="4" y="13" width="7" height="7" rx="2" />
              <rect x="13" y="13" width="7" height="7" rx="2" />
            </svg>
          </span>
          Games
        </a>
        <a
          {...go(v, 'Scores')}
          aria-current="page"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            minWidth: '64px',
            paddingTop: '4px',
            fontSize: 'calc(12px * var(--ts, 1))',
            fontWeight: '600',
            color: '#4B3FA8',
          }}
        >
          <span style={{ width: '56px', height: '30px', borderRadius: '999px', background: '#EEEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round">
              <path d="M6 20V11M12 20V5M18 20v-6" />
            </svg>
          </span>
          Scores
        </a>
        <a
          {...go(v, 'Settings')}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            minWidth: '64px',
            paddingTop: '4px',
            fontSize: 'calc(12px * var(--ts, 1))',
            fontWeight: '500',
            color: '#6B6785',
          }}
        >
          <span style={{ width: '56px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
          </span>
          Settings
        </a>
      </nav>
      {v.overlay}
    </div>
  );
}
