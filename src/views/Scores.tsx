// @ts-nocheck
/* Ported from Scores.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Scores.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ScoresView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", overflow: "hidden"}} className="s-Scores">
      <div className="scroll" style={{flex: "1", minHeight: "0", overflowY: "auto", display: "flex", flexDirection: "column", gap: "18px", padding: "56px 20px 20px"}}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center"}}>
          <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(32px * var(--ts, 1))', lineHeight: "1.08", letterSpacing: "-0.03em"}}>
            Scores
          </h1>
          <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
            Every game you’ve played, kept on this phone.
          </p>
        </div>
        <div className="rise" style={{padding: "18px 18px 16px", borderRadius: "28px", background: "#F5F5F7", display: "flex", flexDirection: "column", gap: "14px", position: "relative"}}>
          <div aria-hidden="true" style={{position: "absolute", right: "14px", top: "-18px"}}>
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
          <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#4B3FA8"}}>
              All games
            </span>
            <span style={{height: "24px", padding: "0 10px", borderRadius: "999px", background: "#E3F7EA", color: "#157A43", display: "flex", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", whiteSpace: "nowrap"}}>
              {v.rate}% win rate
            </span>
          </div>
          <div aria-hidden="true" style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", height: "20px"}}>
            {(v.ticks).map((t: any, i_t: number) => (
              <Fragment key={i_t}>
                <span className="tick" style={{width: "3px", borderRadius: "2px", height: t.h, background: t.bg, animationDelay: t.d}} />
              </Fragment>
            ))}
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px"}}>
          <div className="rise" style={{animationDelay: "60ms", padding: "14px", borderRadius: "24px", border: "1.5px solid #EAEAEE", display: "flex", flexDirection: "column", gap: "12px"}}>
            <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <svg aria-hidden="true" width="34" height="30" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3.5" strokeLinejoin="round">
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                <g className="blink">
                  <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                  <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                  <circle cx="48" cy="60" r="6" fill="#1B1830" stroke="none" />
                  <circle cx="76" cy="60" r="6" fill="#1B1830" stroke="none" />
                </g>
              </svg>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))'}}>
                Guessing
              </span>
            </div>
            <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                  Best tries:
                </span>
                <span style={{font: "700 22px 'Bricolage Grotesque'"}}>
                  {v.best}
                </span>
              </div>
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                  Won
                </span>
                <span style={{font: "700 22px 'Bricolage Grotesque'", color: "#157A43"}}>
                  {v.gWon}
                </span>
              </div>
            </div>
          </div>
          <div className="rise" style={{animationDelay: "120ms", padding: "14px", borderRadius: "24px", border: "1.5px solid #EAEAEE", display: "flex", flexDirection: "column", gap: "12px"}}>
            <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <svg aria-hidden="true" width="30" height="30" viewBox="12 12 76 76" fill="none" stroke="#1B1830" strokeWidth="4">
                <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                <g className="blink" style={{animationDelay: "1.6s"}}>
                  <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                  <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                  <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                  <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                </g>
              </svg>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))'}}>
                XO
              </span>
            </div>
            <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                  Draws
                </span>
                <span style={{font: "700 22px 'Bricolage Grotesque'"}}>
                  {v.xDraws}
                </span>
              </div>
              <div style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                  Won
                </span>
                <span style={{font: "700 22px 'Bricolage Grotesque'", color: "#157A43"}}>
                  {v.xWon}
                </span>
              </div>
            </div>
          </div>
          <div className="rise" style={{gridColumn: "1 / -1", animationDelay: "180ms", padding: "14px", borderRadius: "24px", border: "1.5px solid #EAEAEE", display: "flex", alignItems: "center", gap: "12px"}}>
            <div style={{flex: "1", display: "flex", alignItems: "center", gap: "8px"}}>
              <svg aria-hidden="true" width="34" height="26" viewBox="0 0 34 26" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinejoin="round">
                <rect x="1.5" y="1.5" width="31" height="23" rx="5" fill="#FFC94D" />
                <path d="M1.5 13h31M12 1.5V13M22 13v11.5" />
              </svg>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))'}}>
                Walls
              </span>
            </div>
            <div style={{display: "flex", flexDirection: "column", minWidth: "84px"}}>
              <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                Fewest moves
              </span>
              <span style={{font: "700 22px 'Bricolage Grotesque'"}}>
                {v.wBest}
              </span>
            </div>
            <div style={{display: "flex", flexDirection: "column", minWidth: "48px"}}>
              <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                Won
              </span>
              <span style={{font: "700 22px 'Bricolage Grotesque'", color: "#157A43"}}>
                {v.wWon}
              </span>
            </div>
          </div>
        </div>
        <div style={{display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: "4px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Your stamps
          </span>
          <span style={{fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#4B3FA8"}}>
            {v.gotCount} of 4 collected
          </span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px"}}>
{v.got[0] ? (
<div className="drop" style={{animationDelay: "200ms", padding: "6px", background: "radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #B7ACFA 3.6px) 0 0 / 10px 10px", transform: "rotate(-3deg)"}}>
            <div style={{background: "#B7ACFA", height: "116px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 6px 8px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="56" height="50" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#FFFFFF" />
                <path d="M36 60 Q46 50 56 60 M64 60 Q74 50 84 60" />
                <path d="M50 76 Q60 90 70 76 Z" fill="#1B1830" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#2E2670", textAlign: "center"}}>
                First win
              </span>
            </div>
          </div>
) : (
<div className="drop" style={{animationDelay: "200ms", padding: "6px", border: "2px dashed #CFC7FB", borderRadius: "6px", transform: "rotate(-3deg)"}}>
            <div style={{height: "112px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 4px 6px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8C7DEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{marginTop: "8px"}}>
                <rect x="5" y="11" width="14" height="10" rx="3" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#6B6785", textAlign: "center"}}>
                First win
              </span>
            </div>
          </div>
)}
{v.got[1] ? (
<div className="drop" style={{animationDelay: "320ms", padding: "6px", background: "radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #1B1830 3.6px) 0 0 / 10px 10px", transform: "rotate(2deg)"}}>
            <div style={{background: "#1B1830", height: "116px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "6px 6px 8px", boxSizing: "border-box"}}>
              <span style={{font: "800 56px 'Bricolage Grotesque'", lineHeight: "1", color: "#B7ACFA"}}>
                3
              </span>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#EEEAFE", textAlign: "center"}}>
                In 3 tries
              </span>
            </div>
          </div>
) : (
<div className="drop" style={{animationDelay: "320ms", padding: "6px", border: "2px dashed #CFC7FB", borderRadius: "6px", transform: "rotate(2deg)"}}>
            <div style={{height: "112px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 4px 6px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8C7DEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{marginTop: "8px"}}>
                <rect x="5" y="11" width="14" height="10" rx="3" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#6B6785", textAlign: "center"}}>
                In 3 tries
              </span>
            </div>
          </div>
)}
{v.got[2] ? (
<div className="drop" style={{animationDelay: "440ms", padding: "6px", background: "radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #DCD5FF 3.6px) 0 0 / 10px 10px", transform: "rotate(-1deg)"}}>
            <div style={{background: "#DCD5FF", height: "116px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 6px 8px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="60" height="50" viewBox="0 0 60 50" fill="none" stroke="#1B1830" strokeWidth="4" strokeLinecap="round">
                <path d="M4 8 L16 20 M16 8 L4 20 M24 8 L36 20 M36 8 L24 20 M44 8 L56 20 M56 8 L44 20" />
                <path d="M4 36 Q30 30 56 36" strokeWidth="2.5" stroke="#2E2670" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#2E2670", textAlign: "center"}}>
                3 XO wins in a row
              </span>
            </div>
          </div>
) : (
<div className="drop" style={{animationDelay: "440ms", padding: "6px", border: "2px dashed #CFC7FB", borderRadius: "6px", transform: "rotate(-1deg)"}}>
            <div style={{height: "112px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 4px 6px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8C7DEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{marginTop: "8px"}}>
                <rect x="5" y="11" width="14" height="10" rx="3" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#6B6785", textAlign: "center"}}>
                3 XO wins in a row
              </span>
            </div>
          </div>
)}
{v.got[3] ? (
<div className="drop" style={{animationDelay: "560ms", padding: "6px", background: "radial-gradient(circle at 5px 5px, #FFFFFF 3.2px, #FFE9A8 3.6px) 0 0 / 10px 10px", transform: "rotate(3deg)"}}>
            <div style={{background: "#FFE9A8", height: "116px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 4px 8px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="52" height="44" viewBox="0 0 52 44" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinejoin="round">
                <rect x="2" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
                <rect x="19" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
                <rect x="36" y="4" width="14" height="36" rx="4" fill="#FFC94D" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#2E2670", textAlign: "center"}}>
                Walls: win with 3 walls left
              </span>
            </div>
          </div>
) : (
<div className="drop" style={{animationDelay: "560ms", padding: "6px", border: "2px dashed #CFC7FB", borderRadius: "6px", transform: "rotate(3deg)"}}>
            <div style={{height: "112px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "10px 4px 6px", boxSizing: "border-box"}}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8C7DEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{marginTop: "8px"}}>
                <rect x="5" y="11" width="14" height="10" rx="3" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#6B6785", textAlign: "center"}}>
                Walls: win with 3 walls left
              </span>
            </div>
          </div>
)}
        </div>
      </div>
      <nav aria-label="Main" style={{display: "flex", justifyContent: "space-around", padding: "10px 24px 28px", borderTop: "1px solid #EAEAEE", background: "#FFFFFF"}}>
        <a {...go(v, "Home")} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "500", color: "#6B6785"}}>
          <span style={{width: "56px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinejoin="round">
              <rect x="4" y="4" width="7" height="7" rx="2" />
              <rect x="13" y="4" width="7" height="7" rx="2" />
              <rect x="4" y="13" width="7" height="7" rx="2" />
              <rect x="13" y="13" width="7" height="7" rx="2" />
            </svg>
          </span>
          Games
        </a>
        <a {...go(v, "Scores")} aria-current="page" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span style={{width: "56px", height: "30px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round">
              <path d="M6 20V11M12 20V5M18 20v-6" />
            </svg>
          </span>
          Scores
        </a>
        <a {...go(v, "Settings")} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "500", color: "#6B6785"}}>
          <span style={{width: "56px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center"}}>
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
  )
}
