// @ts-nocheck
/* Ported from X-Live.dc.html. */
import { Fragment } from 'react'
import './XLive.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XLiveView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-XLive">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "16px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <button onClick={v.askLeave} aria-label="Leave the game" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center", border: "0", background: "transparent", padding: "0"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            XO
          </span>
          <span aria-hidden="true" style={{width: "44px", height: "44px"}} />
        </div>
        {v.mineOn ? (
          <>
            <div key={v.mineKey} aria-live="polite" className={v.mineCls} style={{position: "absolute", left: "34px", top: "270px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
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
            <div key={v.theirsKey} aria-live="polite" className={v.theirsCls} style={{position: "absolute", right: "34px", top: "270px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
              <span style={{minWidth: "52px", height: "52px", padding: "0 8px", boxSizing: "border-box", borderRadius: "26px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(27,24,48,.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(30px * var(--ts, 1))', fontWeight: "800", color: "#4B3FA8"}}>
                {v.theirs}
              </span>
              <span style={{marginTop: "4px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
                {v.theirsWho}
              </span>
            </div>
          </>
        ) : null}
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
        <div style={{marginTop: "auto"}} />
        <div style={{flex: "none", display: "flex", flexDirection: "column", gap: "6px"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 4px"}}>
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
              React
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              {v.trayHint}
            </span>
          </div>
          <div role="group" aria-label={v.trayLabel} style={{display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "4px", padding: "5px", borderRadius: "26px", background: "#F5F5F7"}}>
            {(v.emojis).map((e: any, i_e: number) => (
              <Fragment key={i_e}>
                <button onClick={e.send} aria-label={e.name} disabled={e.off} className="press" style={{height: "44px", border: "0", borderRadius: "18px", background: e.bg, fontSize: e.fs, fontWeight: "800", color: "#4B3FA8", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", opacity: e.op, transition: "background-color 150ms, opacity 150ms"}}>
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
