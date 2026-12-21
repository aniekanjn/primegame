// @ts-nocheck
/* Ported from Guess-Quit.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessQuit.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessQuitView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-GuessQuit">
      <div className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-labelledby="qt" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 24px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px"}}>
        <span aria-hidden="true" style={{width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div className="bob" style={{marginTop: "6px"}}>
          <svg aria-hidden="true" width="104" height="113" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M28 74 Q36 84 46 84" />
            <circle cx="50" cy="84" r="5" fill="#FFFFFF" />
            <path d="M92 74 Q84 84 74 84" />
            <circle cx="70" cy="84" r="5" fill="#FFFFFF" />
            <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="42" cy="59" r="6" fill="#1B1830" stroke="none" />
              <circle cx="70" cy="59" r="6" fill="#1B1830" stroke="none" />
            </g>
            <path d="M51 83 Q55 79 59 83 Q63 87 67 83" />
            <path className="sweat" d="M100 30 Q104 38 100 42 Q96 38 100 30 Z" fill="#B7ACFA" strokeWidth="2" />
          </svg>
        </div>
        <h2 id="qt" style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Leave this round?
        </h2>
        <p style={{margin: "0", textAlign: "center", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.5", color: "#6B6785"}}>
          {v.quitText}
        </p>
        <div style={{width: "100%", display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
          <a {...go(v, "Keep")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
            Keep playing
          </a>
          <a {...go(v, "Leave")} className="press" style={{height: "50px", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(16px * var(--ts, 1))', color: "#B42318"}}>
            Leave round
          </a>
        </div>
      </div>
    </div>
  )
}
