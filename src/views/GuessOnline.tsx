// @ts-nocheck
/* Ported from Guess-Online.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessOnline.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessOnlineView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-GuessOnline">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Guess-Start")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Play online
          </span>
          <span style={{width: "44px"}} />
        </div>
        <p style={{margin: "8px 0 0", textAlign: "center", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
          You both chase the same secret number. Fewest tries wins.
        </p>
        <div aria-hidden="true" style={{display: "flex", justifyContent: "center", gap: "90px", marginTop: "12px", marginBottom: "-8px", position: "relative", zIndex: "2"}}>
          <div className="peek">
            <svg aria-hidden="true" width="82" height="89" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <g className="wave">
                <path d="M26 70 Q10 62 9 50" />
                <circle cx="8" cy="44" r="6" fill="#FFFFFF" />
              </g>
              <path d="M94 76 Q108 84 104 96" />
              <circle cx="104" cy="100" r="5" fill="#FFFFFF" />
              <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
              <g className="blink">
                <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="42" cy="59" r="6" fill="#1B1830" stroke="none" />
                <circle cx="70" cy="59" r="6" fill="#1B1830" stroke="none" />
              </g>
              <path d="M53 80 Q60 87 67 80" />
            </svg>
          </div>
          <div className="peek" style={{animationDelay: "600ms"}}>
            <svg aria-hidden="true" className="" width="72" height="84" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(0deg)"}}>
              <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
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
              <path d="M44 75 Q50 80 56 75" />
            </svg>
          </div>
        </div>
        <div className="stamp" style={{position: "relative", zIndex: "1", padding: "9px", background: "radial-gradient(circle at 6px 6px, #FFFFFF 4px, #B7ACFA 4.5px) 0 0 / 12px 12px", filter: "drop-shadow(0 8px 16px rgba(75,63,168,.14))"}}>
          <div style={{background: "#B7ACFA", padding: "14px 16px 12px", display: "flex", flexDirection: "column", gap: "12px"}}>
            <div style={{display: "flex", justifyContent: "space-between", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#2E2670"}}>
              <span>
                Room code · Guessing
              </span>
              <span>
                {v.levelLine}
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
          </div>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px", marginTop: "14px"}}>
          <button onClick={v.share} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B7ACFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12M7 8l5-5 5 5" />
              <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
            </svg>
            Share
          </button>
          <button onClick={v.copy} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", color: v.copyFg, fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "color 150ms"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="8" y="8" width="12" height="12" rx="3" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
            {v.copyLabel}
          </button>
        </div>
        <div role="status" style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "12px", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
          <span aria-hidden="true" style={{display: "flex", gap: "4px"}}>
            <span className="dot" style={{width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
            <span className="dot" style={{animationDelay: "150ms", width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
            <span className="dot" style={{animationDelay: "300ms", width: "6px", height: "6px", borderRadius: "50%", background: "#8C7DEB"}} />
          </span>
           {v.status}
        </div>
        <div style={{display: "flex", alignItems: "center", gap: "12px", marginTop: "18px", color: "#6B6785", fontSize: 'calc(13px * var(--ts, 1))'}}>
          <span style={{flex: "1", height: "1px", background: "#EAEAEE"}} />
          or type their code
          <span style={{flex: "1", height: "1px", background: "#EAEAEE"}} />
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px"}}>
          <label htmlFor="gc" style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
            Friend’s code
          </label>
          <div style={{display: "flex", gap: "8px"}}>
            <input id="gc" placeholder="T2KW" maxLength={4} value={v.join} onChange={v.onJoin} onKeyDown={v.onJoinKey} autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-invalid={v.joinError ? true : undefined} style={{flex: "1", minWidth: "0", height: "54px", boxSizing: "border-box", padding: "0 18px", borderRadius: "999px", border: "2px solid #EAEAEE", background: "#FFFFFF", font: "700 20px 'Bricolage Grotesque', sans-serif", letterSpacing: ".3em", textTransform: "uppercase", color: "#1B1830"}} />
            <a {...go(v, "Join")} role="button" className="press" style={{flex: "none", width: "96px", height: "54px", borderRadius: "999px", background: "#EEEAFE", color: "#4B3FA8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
              Join
            </a>
          </div>
        {v.joinError ? <span role="alert" style={{fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "500", color: "#B42318"}}>{v.joinError}</span> : null}
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
