// @ts-nocheck
/* Ported from X-Thinking.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XThinking.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XThinkingView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-XThinking">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "16px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "X-Who")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            XO
          </span>
          <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
            Round 4
          </span>
        </div>
        <div role="group" aria-label="Scoreboard" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px"}}>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 6px", borderRadius: "20px", border: "2px solid #EAEAEE", transition: "border-color 200ms"}}>
            <svg aria-hidden="true" className="" width="32" height="32" viewBox="4 4 92 92" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
              <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
              <g className="blink" style={{animationDelay: "1.4s"}}>
                <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
              </g>
              <path d="M45 60 Q50 63 56 59" />
            </svg>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Tobi · X
            </span>
            <span style={{display: "flex", alignItems: "baseline", gap: "3px"}}>
              <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
                2
              </span>
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", padding: "10px 6px"}}>
            <span aria-hidden="true" style={{width: "32px", height: "32px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", font: "800 14px 'Bricolage Grotesque'", color: "#6B6785"}}>
              =
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Draws
            </span>
            <span style={{display: "flex", alignItems: "baseline", gap: "3px"}}>
              <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
                1
              </span>
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 6px", borderRadius: "20px", border: "2px solid #B7ACFA", transition: "border-color 200ms"}}>
            <svg aria-hidden="true" className="" width="32" height="32" viewBox="12 12 76 76" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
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
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Computer · O
            </span>
            <span style={{display: "flex", alignItems: "baseline", gap: "3px"}}>
              <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
                1
              </span>
            </span>
          </div>
        </div>
        <div role="status" style={{alignSelf: "center", height: "44px", padding: "0 16px 0 6px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
          <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" className="" width="28" height="28" viewBox="12 12 76 76" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
              <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
              <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
              <g className="blink" style={{animationDelay: "2.2s"}}>
                <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                <g className="scan">
                  <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                  <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                </g>
              </g>
              <path d="M45 76 L55 76" />
            </svg>
          </span>
          {" Computer is thinking"}
          <span aria-hidden="true" style={{display: "flex", gap: "3px", marginLeft: "2px"}}>
            <span className="dot" style={{width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
            <span className="dot" style={{animationDelay: "150ms", width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
            <span className="dot" style={{animationDelay: "300ms", width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
          </span>
        </div>
        <div style={{position: "relative", alignSelf: "center"}}>
          <div className="shimmer" style={{position: "relative", width: "350px", alignSelf: "center", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", padding: "10px", borderRadius: "32px", background: "#F5F5F7", opacity: ".55", transition: "opacity 200ms"}}>
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
              </svg>
            </div>
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "160ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
              </svg>
            </div>
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                <path className="" pathLength="1" style={{animationDelay: "280ms"}} d="M10 10 L44 44" />
                <path className="" pathLength="1" style={{animationDelay: "460ms"}} d="M44 10 L10 44" />
              </svg>
            </div>
            <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "22px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
          </div>
          <div aria-hidden="true" style={{position: "absolute", inset: "0", borderRadius: "32px", overflow: "hidden", pointerEvents: "none"}}>
            <div className="sweep" style={{position: "absolute", top: "0", bottom: "0", width: "120px", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.7), rgba(255,255,255,0))"}} />
          </div>
        </div>
        <span style={{textAlign: "center", fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          The board unlocks when it’s your turn.
        </span>
        <div style={{marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", opacity: ".5"}}>
          <span style={{height: "50px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600"}}>
            Undo
          </span>
          <span style={{height: "50px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600"}}>
            Restart
          </span>
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
