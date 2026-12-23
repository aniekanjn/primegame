// @ts-nocheck
/* Ported from X-Draw.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XDraw.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XDrawView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-XDraw">
      <div aria-hidden="true" style={{position: "absolute", left: "0", right: "0", top: "0", height: "560px", pointerEvents: "none"}} />
      <div role="dialog" aria-label="It’s a draw" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", boxShadow: "0 -12px 32px rgba(27,24,48,.10)", padding: "14px 20px 26px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
          <div style={{flex: "none", display: "flex", alignItems: "flex-end"}}>
            <div className="shrug" style={{marginRight: "-14px"}}>
              <svg aria-hidden="true" className="" width="62" height="69" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <path d="M30 52 Q14 50 10 40" />
                <circle cx="9" cy="36" r="5" fill="#FFFFFF" />
                <path d="M70 52 Q86 50 90 40" />
                <circle cx="91" cy="36" r="5" fill="#FFFFFF" />
                <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
                <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                <g className="blink" style={{animationDelay: "1.4s"}}>
                  <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                  <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                  <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                  <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                </g>
                <path d="M45 61 L55 61" />
              </svg>
            </div>
            <div className="shrug" style={{animationDelay: "300ms"}}>
              <svg aria-hidden="true" className="" width="60" height="70" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <path d="M16 60 Q2 58 0 48" />
                <circle cx="0" cy="44" r="5" fill="#FFFFFF" />
                <path d="M84 60 Q98 58 100 48" />
                <circle cx="100" cy="44" r="5" fill="#FFFFFF" />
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
                <path d="M45 76 L55 76" />
              </svg>
            </div>
          </div>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "4px"}}>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(28px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1.05"}}>
              It’s a draw
            </h2>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              {v.sub}
            </span>
            <span className="badge" style={{alignSelf: "flex-start", height: "24px", padding: "0 9px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
              {v.badge}
            </span>
          </div>
        </div>
        <a {...go(v, "Next")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.nextLabel ?? "Next round"}
        </a>
        <a {...go(v, "Change")} className="press" style={{height: "54px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.changeLabel ?? "Change who you play"}
        </a>
      </div>
    </div>
  )
}
