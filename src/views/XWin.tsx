// @ts-nocheck
/* Ported from X-Win.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XWin.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XWinView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-XWin">
      <div aria-hidden="true" style={{position: "absolute", left: "0", right: "0", top: "0", height: "560px", pointerEvents: "none"}}>
        <span className="conf" style={{left: "241px", animationDelay: "1773ms", animationDuration: "2973ms", width: "9px", height: "9px", borderRadius: "50%", background: "#2BB463", "--r": "49deg"}} />
        <span className="conf" style={{left: "248px", animationDelay: "925ms", animationDuration: "2920ms", width: "8px", height: "13px", borderRadius: "2px", background: "#B7ACFA", "--r": "25deg"}} />
        <span className="conf" style={{left: "107px", animationDelay: "378ms", animationDuration: "3223ms", width: "8px", height: "13px", borderRadius: "2px", background: "#8C7DEB", "--r": "15deg"}} />
        <span className="conf" style={{left: "253px", animationDelay: "1289ms", animationDuration: "3028ms", width: "9px", height: "9px", borderRadius: "50%", background: "#FFD666", "--r": "-27deg"}} />
        <span className="conf" style={{left: "58px", animationDelay: "914ms", animationDuration: "2710ms", width: "8px", height: "13px", borderRadius: "2px", background: "#2BB463", "--r": "-32deg"}} />
        <span className="conf" style={{left: "56px", animationDelay: "1103ms", animationDuration: "3229ms", width: "8px", height: "13px", borderRadius: "2px", background: "#B7ACFA", "--r": "38deg"}} />
        <span className="conf" style={{left: "334px", animationDelay: "85ms", animationDuration: "3009ms", width: "9px", height: "9px", borderRadius: "50%", background: "#8C7DEB", "--r": "0deg"}} />
        <span className="conf" style={{left: "241px", animationDelay: "1339ms", animationDuration: "3156ms", width: "8px", height: "13px", borderRadius: "2px", background: "#FFD666", "--r": "28deg"}} />
        <span className="conf" style={{left: "342px", animationDelay: "322ms", animationDuration: "3038ms", width: "8px", height: "13px", borderRadius: "2px", background: "#2BB463", "--r": "-49deg"}} />
        <span className="conf" style={{left: "280px", animationDelay: "129ms", animationDuration: "2460ms", width: "9px", height: "9px", borderRadius: "50%", background: "#B7ACFA", "--r": "-46deg"}} />
        <span className="conf" style={{left: "107px", animationDelay: "1801ms", animationDuration: "2647ms", width: "8px", height: "13px", borderRadius: "2px", background: "#8C7DEB", "--r": "26deg"}} />
        <span className="conf" style={{left: "25px", animationDelay: "1593ms", animationDuration: "2875ms", width: "8px", height: "13px", borderRadius: "2px", background: "#FFD666", "--r": "-9deg"}} />
        <span className="conf" style={{left: "235px", animationDelay: "1210ms", animationDuration: "3262ms", width: "9px", height: "9px", borderRadius: "50%", background: "#2BB463", "--r": "-25deg"}} />
        <span className="conf" style={{left: "275px", animationDelay: "478ms", animationDuration: "3055ms", width: "8px", height: "13px", borderRadius: "2px", background: "#B7ACFA", "--r": "-13deg"}} />
        <span className="conf" style={{left: "265px", animationDelay: "9ms", animationDuration: "3078ms", width: "8px", height: "13px", borderRadius: "2px", background: "#8C7DEB", "--r": "-40deg"}} />
        <span className="conf" style={{left: "244px", animationDelay: "1341ms", animationDuration: "2684ms", width: "9px", height: "9px", borderRadius: "50%", background: "#FFD666", "--r": "2deg"}} />
      </div>
      <div role="dialog" aria-label={v.title} className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", boxShadow: "0 -12px 32px rgba(27,24,48,.10)", padding: "14px 20px 26px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
          <div style={{flex: "none", display: "flex", alignItems: "flex-end"}}>
            <div className="hop">
              <svg aria-hidden="true" className="" width="84" height="94" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                <g className="wave">
                  <path d="M32 40 Q18 30 15 18" />
                  <circle cx="14" cy="13" r="5.5" fill="#FFFFFF" />
                </g>
                <g className="wave2">
                  <path d="M68 40 Q82 30 85 18" />
                  <circle cx="86" cy="13" r="5.5" fill="#FFFFFF" />
                </g>
                <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
                <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                <path d="M35 49 Q42 42 49 49 M51 49 Q58 42 65 49" />
                <path d="M43 57 Q50 68 57 57 Z" fill="#1B1830" />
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
            <span className="badge" style={{alignSelf: "flex-start", height: "24px", padding: "0 9px", borderRadius: "999px", background: "#F5F5F7", color: "#157A43", display: "flex", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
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
