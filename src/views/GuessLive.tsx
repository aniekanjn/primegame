// @ts-nocheck
/* Ported from Guess-Live.dc.html. */
import { Fragment } from 'react'
import './GuessLive.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessLiveView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 20px", position: "relative", overflow: "hidden"}} className="s-GuessLive">
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <button onClick={v.askLeave} aria-label="Leave the game" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center", border: "0", background: "transparent", padding: "0"}}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Guessing
        </span>
        <span aria-hidden="true" style={{width: "44px", height: "44px"}} />
      </div>
      {v.mineOn ? (
        <>
          <div key={v.mineKey} aria-live="polite" className={v.mineCls} style={{position: "absolute", left: "22px", top: "118px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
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
          <div key={v.theirsKey} aria-live="polite" className={v.theirsCls} style={{position: "absolute", right: "22px", top: "118px", zIndex: "6", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <span style={{minWidth: "52px", height: "52px", padding: "0 8px", boxSizing: "border-box", borderRadius: "26px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(27,24,48,.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(30px * var(--ts, 1))', fontWeight: "800", color: "#4B3FA8"}}>
              {v.theirs}
            </span>
            <span style={{marginTop: "4px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
              {v.theirsWho}
            </span>
          </div>
        </>
      ) : null}
      <div className="bob" aria-hidden="true" style={{alignSelf: "center", marginTop: "6px", marginBottom: "-34px", position: "relative", zIndex: "1"}}>
        <svg width="112" height="96" viewBox="0 8 120 104" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
          <g className="blink">
            <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
            <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
            <g className="look" style={{transform: v.look}}>
              <circle cx="47" cy="58" r="6" fill="#1B1830" stroke="none" />
              <circle cx="75" cy="58" r="6" fill="#1B1830" stroke="none" />
            </g>
          </g>
          <path style={{opacity: v.mNormal, transition: "opacity 150ms"}} d="M53 80 Q60 86 67 80" />
          <path style={{opacity: v.mSmall, transition: "opacity 150ms"}} d="M55 81 Q60 84 65 81" />
          <path style={{opacity: v.mWon, transition: "opacity 150ms"}} d="M51 78 Q60 92 69 78 Z" fill="#1B1830" />
          <path style={{opacity: v.mLost, transition: "opacity 150ms"}} d="M53 84 Q60 78 67 84" />
          <circle cx="20" cy="100" r="7" fill="#FFFFFF" />
          <circle cx="100" cy="100" r="7" fill="#FFFFFF" />
          <g style={{opacity: v.won}}>
            <path className="spark" d="M10 20 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#2BB463" stroke="none" />
            <path className="spark" style={{animationDelay: "400ms"}} d="M106 14 l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#8C7DEB" stroke="none" />
          </g>
        </svg>
      </div>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "40px 16px 14px", borderRadius: "32px", background: "#F5F5F7"}}>
        <div aria-live="polite" style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(68px * var(--ts, 1))', lineHeight: "1", letterSpacing: "-0.04em", minHeight: "68px"}}>
          {v.display}
        </div>
        <div className={v.hintCls} role="status" style={{height: "34px", padding: "0 14px", borderRadius: "999px", background: v.hintBg, color: v.hintFg, transition: "background-color 200ms, color 200ms", display: "flex", alignItems: "center", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
          {v.hint}
        </div>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", marginTop: "10px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderRadius: "16px", border: "2px solid #B7ACFA"}}>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
            {v.meName}
          </span>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            {v.triesLabel}
          </span>
        </div>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderRadius: "16px", border: "2px solid #EAEAEE"}}>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
            {v.themName}
          </span>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            {v.adaLabel}
          </span>
        </div>
      </div>
      <div style={{height: "10px"}} />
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
      <div style={{display: "flex", gap: "8px", flexWrap: "wrap", minHeight: "30px", marginTop: "10px"}}>
        {(v.history).map((h: any, i_h: number) => (
          <Fragment key={i_h}>
            <span className="pop" style={{height: "30px", padding: "0 10px", borderRadius: "999px", border: `1.5px solid ${h.line}`, background: h.bg, color: h.fg, display: "flex", alignItems: "center", gap: "4px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
              {h.n}
              <span style={{color: "#4B3FA8"}}>
                {h.arrow}
              </span>
            </span>
          </Fragment>
        ))}
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", marginTop: "auto"}}>
        {(v.keys).map((k: any, i_k: number) => (
          <Fragment key={i_k}>
            <button className="press key" onClick={k.press} aria-label={k.label} style={{height: "44px", border: "0", borderRadius: "16px", background: "#F5F5F7", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', color: "#1B1830"}}>
              {k.t}
            </button>
          </Fragment>
        ))}
      </div>
      <button className="press" onClick={v.submit} style={{marginTop: "10px", height: "52px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
        {v.cta}
      </button>
      <div style={{height: "10px"}} />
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
