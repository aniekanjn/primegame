// @ts-nocheck
/* Ported from Guess-Lose.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessLose.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessLoseView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 24px"}} className="s-GuessLose">
      <a {...go(v, "Home")} aria-label="Close" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </a>
      <div className="droop" style={{alignSelf: "center", marginTop: "4px"}}>
        <svg aria-hidden="true" width="110" height="120" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 76 Q14 86 18 98" />
          <circle cx="18" cy="102" r="5" fill="#FFFFFF" />
          <path d="M94 76 Q106 86 102 98" />
          <circle cx="102" cy="102" r="5" fill="#FFFFFF" />
          <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
          <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
          <g className="blink">
            <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
            <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
            <circle cx="47" cy="64" r="6" fill="#1B1830" stroke="none" />
            <circle cx="75" cy="64" r="6" fill="#1B1830" stroke="none" />
          </g>
          <path d="M34 44 L54 48 M86 44 L66 48" />
          <path d="M52 86 Q60 79 68 86" />
          <path className="tear" d="M40 72 Q43 79 40 82 Q37 79 40 72 Z" fill="#9CC9F5" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", marginTop: "8px"}}>
        <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(30px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1.05"}}>
          So close!
        </h1>
        <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
          {v.sub}
        </p>
      </div>
      <div className="rise" style={{animationDelay: "80ms", marginTop: "16px", padding: "16px 18px 16px", borderRadius: "32px", background: "#F5F5F7", display: "flex", flexDirection: "column", alignItems: "center"}}>
        <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
          The number was
        </span>
        <div style={{position: "relative", marginTop: "4px"}}>
          <span className="num" style={{display: "block", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(68px * var(--ts, 1))', lineHeight: "1", letterSpacing: "-2.72px", color: "#1B1830"}}>
            {v.secret}
          </span>
          <span className="badge" aria-hidden="true" style={{position: "absolute", right: "-10px", top: "4px", width: "18px", height: "18px", borderRadius: "50%", background: "#E5484D", border: "3px solid #F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </span>
        </div>
        <span style={{width: "100%", height: "1px", background: "#E4E4EA", margin: "12px 0 10px"}} />
        <span style={{display: "flex", alignItems: "baseline", gap: "8px"}}>
          <span style={{fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
            {v.usedLabel}
          </span>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.4px", color: "#1B1830"}}>
            {v.tries}
          </span>
        </span>
      </div>
      <div className="rise" style={{animationDelay: "140ms", marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px"}}>
        <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
          {v.guessesLabel}
        </span>
        <div style={{display: "flex", gap: "6px", flexWrap: "wrap"}}>
          {(v.guesses).map((h: any, i: number) => (
            <span key={i} style={h.closest ? {height: "30px", padding: "0 10px", borderRadius: "999px", border: "1.5px solid #1B1830", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "3px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"} : {height: "30px", padding: "0 10px", borderRadius: "999px", border: "1.5px solid #EAEAEE", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", gap: "3px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
              {h.n}
              <span style={{color: h.closest ? "inherit" : "#4B3FA8"}}>
                {h.arrow}
              </span>
            </span>
          ))}
        </div>
        <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
          {"Closest guess: "}
          <b style={{color: "#1B1830"}}>
            {v.closest}
          </b>
          {v.away}
        </span>
      </div>
      <div style={{marginTop: "auto", display: "flex", flexDirection: "column", gap: "8px"}}>
        <a {...go(v, "Prime")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.nextLabel ?? "Try again"}
        </a>
        <a {...go(v, "Home")} className="press" style={{height: "54px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.changeLabel ?? "Back to games"}
        </a>
      </div>
      {v.overlay}
    </div>
  )
}
