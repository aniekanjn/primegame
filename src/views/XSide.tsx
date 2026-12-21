// @ts-nocheck
/* Ported from X-Side.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XSide.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XSideView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-XSide">
      <div className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-label="Pick your side" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 20px 28px", display: "flex", flexDirection: "column", gap: "14px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px"}}>
          <div>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
              Pick your side
            </h2>
            <p style={{margin: "4px 0 0", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              Tap one to start the game.
            </p>
          </div>
          <a {...go(v, "X-Who")} aria-label="Close" className="press" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px"}}>
          <a {...go(v, "Side-X")} className="press rise" style={{animationDelay: "0ms", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "16px 10px 14px", borderRadius: "26px", border: "2px solid #EAEAEE", background: "#FFFFFF"}}>
            <span className="dance" style={{animationDelay: "0ms"}}>
              <svg aria-hidden="true" className="" width="86" height="96" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <g className="wave">
                  <path d="M32 40 Q18 30 15 18" />
                  <circle cx="14" cy="13" r="5.5" fill="#FFFFFF" />
                </g>
                <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
                <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                <g className="blink" style={{animationDelay: "1.4s"}}>
                  <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                  <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                  <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                  <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                </g>
                <path d="M45 60 Q50 63 56 59" />
              </svg>
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
              </svg>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))'}}>
                Play as X
              </span>
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              You go first
            </span>
          </a>
          <a {...go(v, "Side-O")} className="press rise" style={{animationDelay: "80ms", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "16px 10px 14px", borderRadius: "26px", border: "2px solid #EAEAEE", background: "#FFFFFF"}}>
            <span className="dance" style={{animationDelay: "800ms"}}>
              <svg aria-hidden="true" className="" width="84" height="97" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
                <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                <g className="blink" style={{animationDelay: "2.2s"}}>
                  <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                  <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                  <g className="">
                    <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                    <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                  </g>
                </g>
                <path d="M44 75 Q50 80 56 75" />
              </svg>
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "0ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
              </svg>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))'}}>
                Play as O
              </span>
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              They go first
            </span>
          </a>
        </div>
        <span style={{alignSelf: "center", height: "30px", padding: "0 12px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          {"Against "}
          <b style={{color: "#1B1830", fontWeight: "600"}}>
            {v.against}
          </b>
        </span>
      </div>
    </div>
  )
}
