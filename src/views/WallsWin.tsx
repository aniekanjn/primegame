// @ts-nocheck
/* Ported from Walls-Win.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './WallsWin.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function WallsWinView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-WallsWin">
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
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Change")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Walls
          </span>
          <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
            {v.roundLabel}
          </span>
        </div>
        <div role="group" aria-label="Score" style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>
          <div style={{display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", borderRadius: "20px", border: `2px solid ${v.youCard}`}}>
            <svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
              <circle cx="20" cy="20" r="17" fill="#B7ACFA" />
              <g className="blink">
                <circle cx="14.5" cy="18" r="5.2" fill="#FFFFFF" />
                <circle cx="25.5" cy="18" r="5.2" fill="#FFFFFF" />
              </g>
              <circle cx="15" cy="16.5" r="2.4" fill="#1B1830" stroke="none" />
              <circle cx="26" cy="16.5" r="2.4" fill="#1B1830" stroke="none" />
              <path d="M16 27 Q20 30.5 24 27" strokeWidth="2" />
            </svg>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
              {v.youName}
            </span>
            <span style={{font: "800 24px 'Bricolage Grotesque'"}}>
              {v.youScore}
            </span>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", borderRadius: "20px", border: `2px solid ${v.themCard}`}}>
            <svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
              <circle cx="20" cy="20" r="17" fill="#1B1830" />
              <g className="blink" style={{animationDelay: "2.1s"}}>
                <circle cx="14.5" cy="18" r="5.2" fill="#FFFFFF" stroke="none" />
                <circle cx="25.5" cy="18" r="5.2" fill="#FFFFFF" stroke="none" />
              </g>
              <circle cx="15" cy="19.5" r="2.4" fill="#1B1830" stroke="none" />
              <circle cx="26" cy="19.5" r="2.4" fill="#1B1830" stroke="none" />
              <path d="M16 27.5 Q20 30 24 27.5" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
              {v.themName}
            </span>
            <span style={{font: "800 24px 'Bricolage Grotesque'"}}>
              {v.themScore}
            </span>
          </div>
        </div>
        <div style={{alignSelf: "center", opacity: ".9"}}>
          {v.board}
        </div>
      </div>
      <div role="dialog" aria-label={v.title} className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", boxShadow: "0 -12px 32px rgba(27,24,48,.10)", padding: "14px 20px 26px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
          <div style={{flex: "none"}}>
            <div className="hop">
              <svg aria-hidden="true" className="" width="84" height="86" viewBox="0 0 110 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <g className="wave">
                  <path d="M18 48 Q6 38 6 26" />
                  <circle cx="6" cy="21" r="5.5" fill="#FFFFFF" />
                </g>
                <path d="M94 56 Q104 64 102 74" />
                <circle cx="102" cy="78" r="5" fill="#FFFFFF" />
                <path d="M42 78 L39 106 L33 106 M68 78 L71 106 L77 106" />
                <rect x="14" y="20" width="82" height="60" rx="14" fill="#FFE9A8" />
                <path d="M15 50 H95 M30 21 V50 M80 21 V50 M55 50 V79" strokeWidth="1.8" opacity=".35" />
                <g className="blink" style={{animationDelay: "1.8s"}}>
                  <circle cx="45" cy="36" r="9" fill="#FFFFFF" />
                  <circle cx="65" cy="36" r="9" fill="#FFFFFF" />
                  <circle cx="46" cy="37" r="4" fill="#1B1830" stroke="none" />
                  <circle cx="66" cy="37" r="4" fill="#1B1830" stroke="none" />
                </g>
                <path d="M47 60 Q55 69 63 60 Z" fill="#1B1830" />
                <circle cx="31" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
                <circle cx="79" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
              </svg>
            </div>
          </div>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "4px"}}>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(24px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1.05"}}>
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
        <a {...go(v, "Again")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.nextLabel ?? "Play again"}
        </a>
        <a {...go(v, "Change")} className="press" style={{height: "54px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.changeLabel ?? "Change who you play"}
        </a>
      </div>
      {v.overlay}
    </div>
  )
}
