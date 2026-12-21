// @ts-nocheck
/* Ported from Name.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Name.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function NameView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 28px", position: "relative"}} className="s-Name">
      <a {...go(v, "Main")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "flex-start"}}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </a>
      <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center", marginTop: "8px"}} />
      <div style={{marginTop: "28px", borderRadius: "170px 170px 32px 32px", background: "#F5F5F7", padding: "28px 16px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", position: "relative"}}>
        <div className="bob" aria-hidden="true">
          <svg width="150" height="162" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <g className="wave">
              <path d="M26 70 Q10 62 9 50" />
              <circle cx="8" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <g className="wave2">
              <path d="M94 70 Q110 62 111 50" />
              <circle cx="112" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="48" cy="56" r="6" fill="#1B1830" stroke="none" />
              <circle cx="76" cy="56" r="6" fill="#1B1830" stroke="none" />
            </g>
            <path d="M52 78 Q60 88 68 78 Z" fill="#1B1830" />
          </svg>
        </div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            What should we call you?
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
            It shows up on every game and every score.
          </span>
        </div>
        <div className="field" style={{width: "100%", boxSizing: "border-box", padding: "14px 16px 12px", borderRadius: "20px", background: "#FFFFFF", border: "2px solid #EAEAEE", display: "flex", flexDirection: "column", gap: "6px", transition: "border-color 150ms, box-shadow 150ms"}}>
          <label htmlFor="fname" style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
            Your first name
          </label>
          <input id="fname" value={v.name} onChange={v.onName} onKeyDown={v.onKey} maxLength={20} autoComplete="given-name" style={{border: "0", padding: "0", height: "32px", font: "600 22px 'Bricolage Grotesque', sans-serif", color: "#1B1830", background: "transparent"}} />
        </div>
      </div>
      <div style={{marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center"}}>
        <a {...go(v, "Home")} role="button" aria-disabled={!v.ok} className="press" style={{opacity: v.ok ? 1 : 0.4, transition: "opacity 150ms", width: "100%", height: "56px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          Let’s play
        </a>
        <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          You can change it anytime in Settings.
        </span>
      </div>
      {v.overlay}
    </div>
  )
}
