// @ts-nocheck
/* Ported from X-Lose.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XLose.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XLoseView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-XLose">
      <div aria-hidden="true" style={{position: "absolute", left: "0", right: "0", top: "0", height: "560px", pointerEvents: "none"}} />
      <div role="dialog" aria-label={v.title} className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", boxShadow: "0 -12px 32px rgba(27,24,48,.10)", padding: "14px 20px 26px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
          <div style={{flex: "none", display: "flex", alignItems: "flex-end"}}>
            <div className="gloat" style={{transformOrigin: "50% 100%"}}>
              <svg aria-hidden="true" className="" width="80" height="93" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <g className="wave">
                  <path d="M18 52 Q6 42 6 30" />
                  <circle cx="6" cy="25" r="5.5" fill="#FFFFFF" />
                </g>
                <g className="wave2">
                  <path d="M82 52 Q94 42 94 30" />
                  <circle cx="94" cy="25" r="5.5" fill="#FFFFFF" />
                </g>
                <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
                <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                <path d="M33 28 Q40 21 47 28 M53 28 Q60 21 67 28" />
                <path d="M43 73 Q50 84 57 73 Z" fill="#1B1830" />
              </svg>
            </div>
          </div>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "4px"}}>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(28px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1.05"}}>
              {v.title}
            </h2>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              {v.sub}
            </span>
            <span className="badge" style={{alignSelf: "flex-start", height: "24px", padding: "0 9px", borderRadius: "999px", background: "#F5F5F7", color: "#B42318", display: "flex", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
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
