// @ts-nocheck
/* Ported from Walls-Live.dc.html. */
import { Fragment } from 'react'
import './WallsLive.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function WallsLiveView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-WallsLive">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <button onClick={v.askLeave} aria-label="Leave the game" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center", border: "0", background: "transparent", padding: "0"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Walls
          </span>
          <span aria-hidden="true" style={{width: "44px", height: "44px"}} />
        </div>
        {v.mineOn ? (
          <>
            <div key={v.mineKey} aria-live="polite" className={v.mineCls} style={{position: "absolute", left: "26px", top: "212px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
              <span style={{minWidth: "52px", height: "52px", padding: "0 8px", boxSizing: "border-box", borderRadius: "26px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(27,24,48,.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(30px * var(--ts, 1))', fontWeight: "800", color: "#4B3FA8"}}>
                {v.mine}
              </span>
              <span style={{marginTop: "4px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
                {v.mineWho}
              </span>
            </div>
          </>
        ) : null}
        {v.theirsOn ? (
          <>
            <div key={v.theirsKey} aria-live="polite" className={v.theirsCls} style={{position: "absolute", right: "26px", top: "212px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
              <span style={{minWidth: "52px", height: "52px", padding: "0 8px", boxSizing: "border-box", borderRadius: "26px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(27,24,48,.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(30px * var(--ts, 1))', fontWeight: "800", color: "#4B3FA8"}}>
                {v.theirs}
              </span>
              <span style={{marginTop: "4px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
                {v.theirsWho}
              </span>
            </div>
          </>
        ) : null}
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
        <div role="timer" aria-label={v.clockLabel} style={{flex: "none", display: "flex", flexDirection: "column", gap: "6px"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
            <span style={{display: "flex", alignItems: "center", gap: "6px", color: "#4B3FA8"}}>
              <span aria-hidden="true" className="kpulse" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#8C7DEB"}} />
              Live
              <span aria-hidden="true" style={{color: "#CFC7FB"}}>
                ·
              </span>
              <span style={{color: "#1B1830"}}>
                {v.roundText}
              </span>
            </span>
            <span className={v.clockCls} style={{color: v.clockFg, fontVariantNumeric: "tabular-nums"}}>
              {v.clockWho}{" · "}
              <b>
                {v.clock}
              </b>
              {" left"}
            </span>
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
        <div style={{marginTop: "auto"}} />
        <div style={{flex: "none", display: "flex", flexDirection: "column", gap: "6px"}}>
          <div role="group" aria-label={v.trayLabel} style={{display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "4px", padding: "5px", borderRadius: "26px", background: "#F5F5F7"}}>
            {(v.emojis).map((e: any, i_e: number) => (
              <Fragment key={i_e}>
                <button onClick={e.send} aria-label={e.name} disabled={e.off} className="press" style={{height: "40px", border: "0", borderRadius: "18px", background: e.bg, fontSize: e.fs, fontWeight: "800", color: "#4B3FA8", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", opacity: e.op, transition: "background-color 150ms, opacity 150ms"}}>
                  {e.ch}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      {v.timedOut ? (
        <>
          <div className="kfade" style={{position: "absolute", inset: "0", zIndex: "20", background: "rgba(27,24,48,.45)"}} />
          <div role="dialog" aria-modal="true" aria-labelledby="tot" className="ksheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", zIndex: "21", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 24px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px"}}>
            <span aria-hidden="true" style={{width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
            <div aria-hidden="true" style={{position: "relative", width: "84px", height: "84px", marginTop: "6px"}}>
              <svg width="84" height="84" viewBox="0 0 84 84">
                <circle cx="42" cy="42" r="34" fill="#F5F5F7" stroke="#1B1830" strokeWidth="3" />
                <circle cx="42" cy="42" r="26" fill="none" stroke={v.toRing} strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="0" transform="rotate(-90 42 42)" />
                <path d="M42 42 L42 22 M42 42 L54 48" stroke="#1B1830" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="42" cy="42" r="3.5" fill="#1B1830" />
                <path d="M30 6 h24" stroke="#1B1830" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <h2 id="tot" style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", textAlign: "center"}}>
              {v.toTitle}
            </h2>
            <p style={{margin: "0", textAlign: "center", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.5", color: "#6B6785"}}>
              {v.toText}
            </p>
            <span style={{height: "28px", padding: "0 12px", borderRadius: "999px", background: v.toPillBg, color: v.toPillFg, display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "700"}}>
              {v.toPill}
            </span>
            <div style={{width: "100%", display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px"}}>
              {v.toNextShow ? (
              <button onClick={v.nextRound} className="press" style={{height: "54px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
                {v.toNextLabel}
              </button>
              ) : null}
              <a href={v.lobbyHref} onClick={v.toLobby} className="press" style={{height: "50px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(16px * var(--ts, 1))'}}>
                {v.toLobbyLabel}
              </a>
            </div>
          </div>
        </>
      ) : null}
      {v.leaving ? (
        <>
          <div className="kfade" onClick={v.stay} style={{position: "absolute", inset: "0", zIndex: "20", background: "rgba(27,24,48,.45)"}} />
          <div role="dialog" aria-modal="true" aria-labelledby="lvt" className="ksheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", zIndex: "21", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 24px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px"}}>
            <span aria-hidden="true" style={{width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
            <div className="bob" style={{marginTop: "4px"}}>
              <svg aria-hidden="true" width="84" height="91" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
            <h2 id="lvt" style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
              {v.leaveTitle}
            </h2>
            <p style={{margin: "0", textAlign: "center", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.5", color: "#6B6785"}}>
              {v.leaveText}
            </p>
            <div style={{width: "100%", display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
              <button onClick={v.stay} className="press" style={{height: "54px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
                Keep playing
              </button>
              <a href={v.leaveHref} onClick={v.leaveNow} className="press" style={{height: "50px", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(16px * var(--ts, 1))', color: "#B42318"}}>
                {v.leaveLabel}
              </a>
            </div>
          </div>
        </>
      ) : null}
      {v.overlay}
    </div>
  )
}
