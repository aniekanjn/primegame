// @ts-nocheck
/* Ported from Name.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Name.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function NameView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 28px", position: "relative"}} className="s-Name">
      <div style={{height: "44px", display: "flex", justifyContent: "center", alignItems: "center", gap: "8px"}}>
        <div aria-hidden="true" style={{flex: "none", width: "29px", height: "29px", borderRadius: "7px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 2px 4px rgba(27,24,48,.28)", flexGrow: "0"}}>
          <div style={{position: "absolute", left: "3px", top: "5px", width: "23px", height: "23px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
          <svg width="24" height="26" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "2px", top: "8px"}}>
            <g>
              <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
              <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
            </g>
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
            <g>
              <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
              <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
              <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
              <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
              <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
            </g>
            <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
            <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
          </svg>
        </div>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Prime
        </span>
      </div>
      <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center", marginTop: "8px"}} />
      <div style={{marginTop: "28px", borderRadius: "170px 170px 32px 32px", background: "#F5F5F7", padding: "28px 16px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", position: "relative"}}>
        <div className="bob" aria-hidden="true">
          <svg width="150" height="162" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <g className="wave">
              <path d="M26 70 Q10 62 9 50" />
              <circle cx="8" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <g className="wave2">
              <path d="M94 70 Q110 62 111 50" />
              <circle cx="112" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="48" cy="56" r="6" fill="#1B1830" stroke="none" />
              <circle cx="76" cy="56" r="6" fill="#1B1830" stroke="none" />
            </g>
            <path d="M52 78 Q60 88 68 78 Z" fill="#1B1830" />
          </svg>
        </div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Pick your username
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
            It’s your name in every game and your invite code.
          </span>
        </div>
        <div className="field" style={{width: "100%", boxSizing: "border-box", padding: "14px 16px 12px", borderRadius: "20px", background: "#FFFFFF", border: `2px solid ${v.border}`, display: "flex", flexDirection: "column", gap: "6px", transition: "border-color 150ms, box-shadow 150ms"}}>
          <label htmlFor="uname" style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
            Your username
          </label>
          <div style={{display: "flex", alignItems: "center", gap: "2px"}}>
            <span aria-hidden="true" style={{font: "600 22px 'Bricolage Grotesque', sans-serif", color: "#8C7DEB"}}>
              @
            </span>
            <input id="uname" value={v.name} onChange={v.onName} maxLength="15" autoCapitalize="none" autoComplete="username" spellCheck="false" aria-describedby="uhint" style={{flex: "1", minWidth: "0", border: "0", padding: "0", height: "32px", font: "600 22px 'Bricolage Grotesque', sans-serif", color: "#1B1830", background: "transparent", outline: "none"}} />
            <span aria-hidden="true" style={{flex: "none", width: "26px", height: "26px", borderRadius: "50%", background: v.tickBg, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "800", opacity: v.tickOp, transition: "opacity 150ms"}}>
              {v.tick}
            </span>
          </div>
        </div>
        <span id="uhint" role="status" style={{alignSelf: "flex-start", margin: "-8px 4px 0", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: v.hintW, color: v.hintFg}}>
          {v.hint}
        </span>
        {v.showTry ? (
          <>
            <div style={{alignSelf: "flex-start", display: "flex", gap: "6px", margin: "-8px 0 0"}}>
              {(v.tries).map((t: any, i_t: number) => (
                <Fragment key={i_t}>
                  <button onClick={t.pick} className="press" style={{height: "32px", padding: "0 12px", border: "0", borderRadius: "999px", background: "#EEEAFE", color: "#4B3FA8", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
                    @{t.u}
                  </button>
                </Fragment>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <div style={{marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center"}}>
        <a {...go(v, "Home")} className="press" aria-disabled={v.blocked} style={{width: "100%", height: "56px", borderRadius: "999px", background: v.btnBg, color: v.btnFg, pointerEvents: v.btnPe, transition: "background-color 150ms", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.btn}
        </a>
        <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          <span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}>
            🔒 Only you can use it. No password needed.
          </span>
        </span>
        {v.recoverLink ? (
          <button onClick={v.recover} className="press" style={{border: "0", background: "none", padding: "4px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
            Already have a username? Get it back
          </button>
        ) : null}
      </div>
      {v.overlay}
    </div>
  )
}
