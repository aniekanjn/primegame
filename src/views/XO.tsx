// @ts-nocheck
/* Ported from XO.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XO.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XOView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-XO">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "16px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "X-Who")} aria-label="Back to XO home" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            XO
          </span>
          <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
            {v.roundLabel}
          </span>
        </div>
        <div role="group" aria-label="Scoreboard" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px"}}>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 6px", borderRadius: "20px", border: `2px solid ${v.youBorder}`, transition: "border-color 200ms"}}>
            {v.youMark === "X" ? (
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
) : (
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
)}
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              {v.youLabel}
            </span>
            <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
              {v.you}
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", padding: "10px 6px"}}>
            <span aria-hidden="true" style={{width: "32px", height: "32px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", font: "800 14px 'Bricolage Grotesque'", color: "#6B6785"}}>
              =
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Draws
            </span>
            <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
              {v.draws}
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 6px", borderRadius: "20px", border: `2px solid ${v.themBorder}`, transition: "border-color 200ms"}}>
            {v.youMark === "X" ? (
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
) : (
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
)}
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              {v.themLabel}
            </span>
            <span style={{font: "800 24px 'Bricolage Grotesque'", lineHeight: "1"}}>
              {v.them}
            </span>
          </div>
        </div>
        <div role="status" className="pop" style={{alignSelf: "center", height: "44px", padding: "0 16px 0 6px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
          <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center"}}>
            {v.turnMark === "X" ? (
              <>
                <svg aria-hidden="true" className="" width="28" height="28" viewBox="4 4 92 92" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
                  <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                  <g className="blink" style={{animationDelay: "1.4s"}}>
                    <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                    <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                    <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                    <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                  </g>
                  <path d="M45 60 Q50 63 56 59" />
                </svg>
              </>
            ) : null}
            {v.turnMark === "O" ? (
              <>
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
              </>
            ) : null}
          </span>
          {" "}{v.turnText}{" "}
          {v.thinking ? (
            <>
              <span aria-hidden="true" style={{display: "flex", gap: "3px"}}>
                <span className="dot" style={{width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
                <span className="dot" style={{animationDelay: "150ms", width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
                <span className="dot" style={{animationDelay: "300ms", width: "5px", height: "5px", borderRadius: "50%", background: "#8C7DEB"}} />
              </span>
            </>
          ) : null}
        </div>
        <div style={{position: "relative", alignSelf: "center"}}>
<div style={{alignSelf: "center", width: "350px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", padding: "10px", borderRadius: "32px", background: "#F5F5F7", opacity: v.boardOpacity, position: "relative", transition: "opacity 200ms"}}>
          {(v.cells).map((c: any, i_c: number) => (
            <Fragment key={i_c}>
              <button onClick={c.press} aria-label={c.label} disabled={c.locked} className={c.hot ? "press cellb hotcell" : "press cellb"} style={{aspectRatio: "1 / 1", borderRadius: "22px", background: c.bg, border: `3px solid ${c.border}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", transition: "border-color 200ms, background-color 200ms"}}>
                {c.isX ? (
                  <>
                    <svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                      <path className="draw" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                      <path className="draw" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
                    </svg>
                  </>
                ) : null}
                {c.isO ? (
                  <>
                    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                      <circle className="draw" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "0ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                    </svg>
                  </>
                ) : null}
              </button>
            </Fragment>
          ))}
        </div>
{v.thinking ? (
          <div aria-hidden="true" style={{position: "absolute", inset: "0", borderRadius: "32px", overflow: "hidden", pointerEvents: "none"}}>
            <div className="sweep" style={{position: "absolute", top: "0", bottom: "0", width: "120px", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.7), rgba(255,255,255,0))"}} />
          </div>
        ) : null}
        </div>
        {v.note ? (
        <span style={{textAlign: "center", fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          {v.note}
        </span>
        ) : null}
        <div style={{marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", opacity: v.thinking ? 0.5 : 1, transition: "opacity 200ms"}}>
          <button onClick={v.undo} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: "#1B1830", opacity: v.undoOpacity}} aria-disabled={!v.canUndo}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 14L4 9l5-5" />
              <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
            </svg>
            Undo
          </button>
          <button onClick={v.restart} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: "#1B1830"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12a8 8 0 1 0 2.5-5.8" />
              <path d="M4 4v4h4" />
            </svg>
            Restart
          </button>
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
