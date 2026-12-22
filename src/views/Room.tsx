// @ts-nocheck
/* Ported from Room.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Room.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function RoomView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 24px"}} className="s-Room">
      <a {...go(v, "Home")} aria-label="Back to games" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </a>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center"}}>
        <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(32px * var(--ts, 1))', lineHeight: "1.08", letterSpacing: "-0.03em"}}>
          Play with a friend
        </h1>
        <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
          Share the code. Same game, two phones.
        </p>
      </div>
      <div role="group" aria-label="Game" style={{alignSelf: "center", display: "flex", gap: "6px", marginTop: "16px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
        <button onClick={() => v.pick("guessing")} aria-pressed={v.game === "guessing"} className="press" style={{height: "34px", padding: "0 18px", borderRadius: "999px", border: "0", background: v.game === "guessing" ? "#1B1830" : "transparent", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: v.game === "guessing" ? "600" : "500", color: v.game === "guessing" ? "#FFFFFF" : "#6B6785", transition: "background-color 180ms, color 180ms"}}>
          Guessing
        </button>
        <button onClick={() => v.pick("xo")} aria-pressed={v.game === "xo"} className="press" style={{height: "34px", padding: "0 18px", borderRadius: "999px", border: "0", background: v.game === "xo" ? "#1B1830" : "transparent", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: v.game === "xo" ? "600" : "500", color: v.game === "xo" ? "#FFFFFF" : "#6B6785", transition: "background-color 180ms, color 180ms"}}>
          XO
        </button>
        <button onClick={() => v.pick("walls")} aria-pressed={v.game === "walls"} className="press" style={{height: "34px", padding: "0 18px", borderRadius: "999px", border: "0", background: v.game === "walls" ? "#1B1830" : "transparent", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: v.game === "walls" ? "600" : "500", color: v.game === "walls" ? "#FFFFFF" : "#6B6785", transition: "background-color 180ms, color 180ms"}}>
          Walls
        </button>
      </div>
      {v.game === "walls" ? (
      <div aria-hidden="true" style={{display: "flex", justifyContent: "center", gap: "90px", marginTop: "14px", marginBottom: "-8px", position: "relative", zIndex: "2"}}>
        <div className="peek">
          <svg width="62" height="62" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
        <div className="peek" style={{animationDelay: "600ms"}}>
          <svg width="62" height="62" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
      ) : (
      <div aria-hidden="true" style={{display: "flex", justifyContent: "center", gap: "70px", marginTop: "14px", marginBottom: "-6px", position: "relative", zIndex: "2"}}>
        <div className="peek">
          <svg width="86" height="84" viewBox="0 6 120 118" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <g className="wave">
              <path d="M26 70 Q10 62 9 50" />
              <circle cx="8" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <g className="scan">
                <circle cx="47" cy="59" r="6" fill="#1B1830" stroke="none" />
                <circle cx="75" cy="59" r="6" fill="#1B1830" stroke="none" />
              </g>
            </g>
            <path d="M54 80 Q60 85 66 80" />
          </svg>
        </div>
        <div className="peek" style={{animationDelay: "600ms"}}>
          <svg width="74" height="74" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round">
            <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
            <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
            <g className="blink" style={{animationDelay: "1.8s"}}>
              <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
              <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
              <g className="scan" style={{animationDelay: "400ms"}}>
                <circle cx="40" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                <circle cx="60" cy="28" r="3.3" fill="#1B1830" stroke="none" />
              </g>
            </g>
          </svg>
        </div>
      </div>
      )}
      <div className="stamp" style={{position: "relative", zIndex: "1", padding: "9px", background: "radial-gradient(circle at 6px 6px, #FFFFFF 4px, #B7ACFA 4.5px) 0 0 / 12px 12px", filter: "drop-shadow(0 8px 16px rgba(75,63,168,.14))"}}>
        <div style={{background: "#B7ACFA", padding: "14px 16px 12px", display: "flex", flexDirection: "column", gap: "12px"}}>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#2E2670"}}>
            <span>
              Room code · {v.gameName}
            </span>
            <span>
              No. {v.no}
            </span>
          </div>
          <div aria-label={v.codeLabel} style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px", perspective: "400px"}}>
            <span className="flip" style={{animationDelay: "300ms", height: "64px", borderRadius: "16px", background: "#FFFFFF", border: "2px solid #1B1830", display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px 'Bricolage Grotesque'"}}>
              {v.code[0]}
            </span>
            <span className="flip" style={{animationDelay: "380ms", height: "64px", borderRadius: "16px", background: "#FFFFFF", border: "2px solid #1B1830", display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px 'Bricolage Grotesque'"}}>
              {v.code[1]}
            </span>
            <span className="flip" style={{animationDelay: "460ms", height: "64px", borderRadius: "16px", background: "#FFFFFF", border: "2px solid #1B1830", display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px 'Bricolage Grotesque'"}}>
              {v.code[2]}
            </span>
            <span className="flip" style={{animationDelay: "540ms", height: "64px", borderRadius: "16px", background: "#FFFFFF", border: "2px solid #1B1830", display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px 'Bricolage Grotesque'"}}>
              {v.code[3]}
            </span>
          </div>
          <span style={{fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#2E2670"}}>
            from {v.at}, ready when you are
          </span>
        </div>
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", marginTop: "16px"}}>
        <button onClick={v.share} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"}}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B7ACFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12M7 8l5-5 5 5" />
            <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
          </svg>
          Share code
        </button>
        <button onClick={v.copy} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", color: v.copyFg, fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"}}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="8" width="12" height="12" rx="3" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
          {v.copyLabel}
        </button>
      </div>
      <div aria-live="polite" style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "12px", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
        <span aria-hidden="true" style={{display: "flex", gap: "4px"}}>
          <span className="dot" style={{width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
          <span className="dot" style={{animationDelay: "150ms", width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
          <span className="dot" style={{animationDelay: "300ms", width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
        </span>
         {v.status}
      </div>
      <div style={{display: "flex", alignItems: "center", gap: "12px", marginTop: "20px", color: "#6B6785", fontSize: 'calc(13px * var(--ts, 1))'}}>
        <span style={{flex: "1", height: "1px", background: "#EAEAEE"}} />
        or join theirs
        <span style={{flex: "1", height: "1px", background: "#EAEAEE"}} />
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px"}}>
        <label htmlFor="code" style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
          Friend’s code
        </label>
        <div style={{display: "flex", gap: "8px"}}>
          <input id="code" placeholder="B2MX" maxLength={4} value={v.join} onChange={v.onJoin} onKeyDown={v.onJoinKey} autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-invalid={v.joinError ? true : undefined} style={{flex: "1", minWidth: "0", height: "54px", boxSizing: "border-box", padding: "0 18px", borderRadius: "999px", border: "2px solid #EAEAEE", background: "#FFFFFF", font: "700 20px 'Bricolage Grotesque', sans-serif", letterSpacing: ".3em", textTransform: "uppercase", color: "#1B1830"}} />
          <a {...go(v, "Join")} role="button" className="press" style={{flex: "none", width: "96px", height: "54px", borderRadius: "999px", background: "#EEEAFE", color: "#4B3FA8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
            Join
          </a>
        </div>
        {v.joinError ? <span role="alert" style={{fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "500", color: "#B42318"}}>{v.joinError}</span> : null}
      </div>
      <a {...go(v, "Invite")} style={{alignSelf: "center", marginTop: "18px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
        Friend doesn’t have Prime yet? Invite them
      </a>
      {v.overlay}
    </div>
  )
}
