// @ts-nocheck
/* Ported from Walls.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Walls.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function WallsView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-Walls">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "12px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Walls-Start")} aria-label="Back to Walls" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Walls
          </span>
          <button onClick={v.restart} aria-label={v.restartLabel} className="press" style={{width: "44px", height: "44px", border: "0", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", padding: "0"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12a8 8 0 1 0 2.5-5.8" />
              <path d="M4 4v4h4" />
            </svg>
          </button>
        </div>
        <div role="group" aria-label="Players" style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>
          <div style={{display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "20px", border: `2px solid ${v.youBorder}`, transition: "border-color 200ms"}}>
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
            <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
              <span style={{fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
                {v.youName}
              </span>
              <span aria-label={`${v.youLeft} walls left`} style={{display: "flex", gap: "3px"}}>
                {(v.youBricks).map((k: any, i_k: number) => (
                  <Fragment key={i_k}>
                    <span style={{width: k.w, height: "9px", borderRadius: "3px", background: k.bg, border: `1.5px solid ${k.bd}`, boxSizing: "border-box", transition: "background-color 200ms"}} />
                  </Fragment>
                ))}
              </span>
            </div>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "20px", border: `2px solid ${v.aiBorder}`, transition: "border-color 200ms"}}>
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
            <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
              <span style={{fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
                {v.themName}
              </span>
              <span aria-label={`${v.aiLeft} walls left`} style={{display: "flex", gap: "3px"}}>
                {(v.aiBricks).map((k: any, i_k: number) => (
                  <Fragment key={i_k}>
                    <span style={{width: k.w, height: "9px", borderRadius: "3px", background: k.bg, border: `1.5px solid ${k.bd}`, boxSizing: "border-box", transition: "background-color 200ms"}} />
                  </Fragment>
                ))}
              </span>
            </div>
          </div>
        </div>
        <div role="status" style={{alignSelf: "center", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: v.statusBg, color: v.statusFg, display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: 'calc(14px * var(--ts, 1))', transition: "background-color 200ms"}}>
          {" "}{v.statusText}{" "}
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
        <div style={{alignSelf: "center", display: "flex", flexDirection: "column", gap: "6px", alignItems: "center"}}>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", display: "flex", alignItems: "center", gap: "4px"}}>
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V5M5 11l7-7 7 7" />
            </svg>
            {v.goalText}
          </span>
          <div role="grid" aria-label="Board" style={{position: "relative", width: "350px", height: "350px", borderRadius: "28px", background: "#F5F5F7"}}>
            {(v.cells).map((c: any, i_c: number) => (
              <Fragment key={i_c}>
                <button onClick={c.press} aria-label={c.label} className="press" style={{position: "absolute", left: c.x, top: c.y, width: c.size, height: c.size, padding: "0", border: "0", borderRadius: v.cellRadius, background: c.bg, boxShadow: c.ring, display: "flex", alignItems: "center", justifyContent: "center"}}>
                  {c.dot ? (
                    <>
                      <span className="glow" style={{width: v.dotSize, height: v.dotSize, borderRadius: "50%", background: "#B7ACFA"}} />
                    </>
                  ) : null}
                </button>
              </Fragment>
            ))}
            {(v.walls).map((w: any, i_w: number) => (
              <Fragment key={i_w}>
                <div className="drop" style={{position: "absolute", pointerEvents: "none", left: w.x, top: w.y, width: w.w, height: w.h, borderRadius: "5px", background: "#FFC94D", border: "2px solid #1B1830", boxSizing: "border-box"}} />
              </Fragment>
            ))}
            {v.showGhost ? (
              <>
                <div className={v.ghostCls} style={{position: "absolute", pointerEvents: "none", left: v.gx, top: v.gy, width: v.gw, height: v.gh, borderRadius: "5px", background: v.ghostBg, border: `2px dashed ${v.ghostBd}`, boxSizing: "border-box", transition: "left 150ms, top 150ms, width 150ms, height 150ms"}} />
              </>
            ) : null}
            <div style={{position: "absolute", pointerEvents: "none", left: v.yx, top: v.yy, width: v.ps, height: v.ps, transition: "left 260ms cubic-bezier(.22,1,.36,1), top 260ms cubic-bezier(.22,1,.36,1)"}}>
              <div key={v.youKey} className={v.youCls}>
                <svg aria-hidden="true" width={v.psz} height={v.psz} viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
                  <circle cx="20" cy="20" r="17" fill="#B7ACFA" />
                  <g className="blink">
                    <circle cx="14.5" cy="18" r="5.2" fill="#FFFFFF" />
                    <circle cx="25.5" cy="18" r="5.2" fill="#FFFFFF" />
                  </g>
                  <circle cx="15" cy="16.5" r="2.4" fill="#1B1830" stroke="none" />
                  <circle cx="26" cy="16.5" r="2.4" fill="#1B1830" stroke="none" />
                  <path d="M16 27 Q20 30.5 24 27" strokeWidth="2" />
                </svg>
              </div>
            </div>
            <div style={{position: "absolute", pointerEvents: "none", left: v.ax, top: v.ay, width: v.ps, height: v.ps, transition: "left 260ms cubic-bezier(.22,1,.36,1), top 260ms cubic-bezier(.22,1,.36,1)"}}>
              <div key={v.aiKey} className={v.aiCls}>
                <svg aria-hidden="true" width={v.psz} height={v.psz} viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
                  <circle cx="20" cy="20" r="17" fill="#1B1830" />
                  <g className="blink" style={{animationDelay: "2.1s"}}>
                    <circle cx="14.5" cy="18" r="5.2" fill="#FFFFFF" stroke="none" />
                    <circle cx="25.5" cy="18" r="5.2" fill="#FFFFFF" stroke="none" />
                  </g>
                  <circle cx="15" cy="19.5" r="2.4" fill="#1B1830" stroke="none" />
                  <circle cx="26" cy="19.5" r="2.4" fill="#1B1830" stroke="none" />
                  <path d="M16 27.5 Q20 30 24 27.5" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        {v.underText ? (
          <span style={{alignSelf: "center", marginTop: "-6px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
            {v.underText}
          </span>
        ) : null}
        <div role="radiogroup" aria-label="What to do" style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
          <button onClick={v.toMove} aria-pressed={v.moveOn} style={{height: "44px", border: "0", borderRadius: "999px", background: v.moveBg, color: v.moveFg, fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "background-color 180ms, color 180ms"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
            </svg>
            Move
          </button>
          <button onClick={v.toWall} aria-pressed={v.wallOn} aria-disabled={!v.canWall} style={{opacity: v.wallOpacity, height: "44px", border: "0", borderRadius: "999px", background: v.wallBg, color: v.wallFg, fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "background-color 180ms, color 180ms"}}>
            <svg aria-hidden="true" width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="1" y="1" width="18" height="12" rx="3" />
              <path d="M1 7h18M7 1v6M13 7v6" />
            </svg>
            {"Wall · "}{v.wallLeftLabel}{" left"}
          </button>
        </div>
        {v.wallMode ? (
          <>
            <div className="pop" style={{display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "8px"}}>
              <button onClick={v.turn} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: v.selOpacity}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 12a8 8 0 1 1-2.5-5.8" />
                  <path d="M20 4v4h-4" />
                </svg>
                Turn it
              </button>
              <button onClick={v.place} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", opacity: v.placeOpacity}}>
                Place wall
              </button>
            </div>
          </>
        ) : null}
      </div>
      {v.overlay}
    </div>
  )
}
