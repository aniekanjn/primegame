// @ts-nocheck
/* Ported from Prime.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Prime.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PrimeView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 24px"}} className="s-Prime">
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <a {...go(v, "Guess-Quit")} aria-label="Leave this round" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </a>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Guessing
        </span>
        <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          {v.triesLabel}
        </span>
      </div>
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
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "42px 16px 18px", borderRadius: "32px", background: "#F5F5F7"}}>
        <div aria-live="polite" style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(68px * var(--ts, 1))', lineHeight: "1", letterSpacing: "-0.04em", minHeight: "68px"}}>
          {v.display}
        </div>
        <div className={v.hintCls} role="status" style={{height: "34px", padding: "0 14px", borderRadius: "999px", background: v.hintBg, color: v.hintFg, transition: "background-color 200ms, color 200ms", display: "flex", alignItems: "center", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
          {v.hint}
        </div>
      </div>
      <div style={{display: "flex", gap: "8px", flexWrap: "wrap", minHeight: "30px", marginTop: "14px"}}>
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
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", marginTop: "auto"}}>
        {(v.keys).map((k: any, i_k: number) => (
          <Fragment key={i_k}>
            <button className="press key" onClick={k.press} aria-label={k.label} style={{height: "50px", border: "0", borderRadius: "16px", background: "#F5F5F7", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', color: "#1B1830"}}>
              {k.t}
            </button>
          </Fragment>
        ))}
      </div>
      <button className="press" onClick={v.submit} style={{marginTop: "12px", height: "54px", border: "0", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
        {v.cta}
      </button>
      <span style={{marginTop: "10px", textAlign: "center", fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
        {v.foot}
      </span>
      <a {...go(v, "Guess-Win")} ref={v.setWin} tabIndex="-1" aria-hidden="true" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", opacity: "0"}} />
      <a {...go(v, "Guess-Lose")} ref={v.setLose} tabIndex="-1" aria-hidden="true" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", opacity: "0"}} />
      {v.overlay}
    </div>
  )
}
