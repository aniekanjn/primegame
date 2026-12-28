// @ts-nocheck
/* Ported from Guess-Start.dc.html. */
import { LEADERBOARD } from '../app/features';
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessStart.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessStartView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 24px"}} className="s-GuessStart">
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <a {...go(v, "Home")} aria-label="Back to games" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </a>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Guessing
        </span>
        <span style={{display: "flex", gap: "8px"}}>
          {LEADERBOARD ? (
          <a {...go(v, "Guess-Leaders")} aria-label="Guessing leaderboard" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
            </svg>
          </a>
          ) : null}
          <a {...go(v, "Guess-Settings")} aria-label="Guessing settings" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
          </a>
        </span>
      </div>
      <div aria-hidden="true" style={{position: "relative", height: "214px", marginTop: "-4px", marginBottom: "-60px", transform: "scale(.72)", transformOrigin: "50% 0"}}>
        <div style={{position: "absolute", left: "45px", top: "-30px", width: "260px", height: "260px", borderRadius: "50%", background: "radial-gradient(circle, #EEEAFE 0%, rgba(238,234,254,0) 70%)"}} />
        <div className="bob" style={{position: "absolute", left: "34px", top: "40px", animationDelay: "400ms"}}>
          <span style={{width: "58px", height: "70px", borderRadius: "18px", background: "#FFFFFF", border: "2px solid #1B1830", transform: "rotate(-14deg)", display: "flex", alignItems: "center", justifyContent: "center", font: "800 32px 'Bricolage Grotesque', sans-serif", color: "#1B1830"}}>
            7
          </span>
        </div>
        <div className="bob" style={{position: "absolute", left: "152px", top: "6px", animationDelay: "0ms"}}>
          <span style={{width: "66px", height: "79px", borderRadius: "18px", background: "#B7ACFA", border: "2px solid #1B1830", transform: "rotate(4deg)", display: "flex", alignItems: "center", justifyContent: "center", font: "800 36px 'Bricolage Grotesque', sans-serif", color: "#1B1830"}}>
            ?
          </span>
        </div>
        <div className="bob" style={{position: "absolute", left: "266px", top: "46px", animationDelay: "800ms"}}>
          <span style={{width: "58px", height: "70px", borderRadius: "18px", background: "#FFFFFF", border: "2px solid #1B1830", transform: "rotate(12deg)", display: "flex", alignItems: "center", justifyContent: "center", font: "800 32px 'Bricolage Grotesque', sans-serif", color: "#4B3FA8"}}>
            42
          </span>
        </div>
        <div className="bob" style={{position: "absolute", left: "105px", top: "58px", animationDelay: "200ms"}}>
          <svg aria-hidden="true" width="140" height="152" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
              <circle cx="48" cy="52" r="6" fill="#1B1830" stroke="none" />
              <circle cx="76" cy="52" r="6" fill="#1B1830" stroke="none" />
            </g>
            <path d="M50 78 Q60 94 70 78 Z" fill="#1B1830" />
            <circle cx="35" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            <circle cx="85" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
          </svg>
        </div>
      </div>
      <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", marginTop: "2px"}}>
        <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(28px * var(--ts, 1))', lineHeight: "1.1", letterSpacing: "-0.03em"}}>
          I’m thinking of a number
        </h1>
        <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
          Find it before your tries run out.
        </p>
      </div>
      <span style={{marginTop: "14px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
        Play solo · tap a level
      </span>
      <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
        <a {...go(v, "Play-easy")} aria-label="Play Easy, numbers 1 – 10, 3 tries" className="press rise" style={{animationDelay: "0ms", display: "flex", alignItems: "center", gap: "14px", padding: "8px 10px 8px 12px", borderRadius: "24px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "3px", paddingBottom: "15px", boxSizing: "border-box"}}>
            <span style={{width: "6px", height: "8px", borderRadius: "2px", background: "#1B1830"}} />
            <span style={{width: "6px", height: "13px", borderRadius: "2px", background: "#D6D6DE"}} />
            <span style={{width: "6px", height: "18px", borderRadius: "2px", background: "#D6D6DE"}} />
          </span>
          <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{fontFamily: "Inter,system-ui,sans-serif", fontWeight: "700", fontSize: 'calc(12px * var(--ts, 1))'}}>
              Easy
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785", fontFamily: "Inter,system-ui,sans-serif"}}>
              1 – 10
            </span>
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "10px"}}>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#157A43", fontFamily: "Inter,system-ui,sans-serif"}}>
              3 tries
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </a>
        <a {...go(v, "Play-medium")} aria-label="Play Normal, numbers 1 – 50, 5 tries" className="press rise" style={{animationDelay: "60ms", display: "flex", alignItems: "center", gap: "14px", padding: "8px 10px 8px 12px", borderRadius: "24px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "3px", paddingBottom: "15px", boxSizing: "border-box"}}>
            <span style={{width: "6px", height: "8px", borderRadius: "2px", background: "#1B1830"}} />
            <span style={{width: "6px", height: "13px", borderRadius: "2px", background: "#1B1830"}} />
            <span style={{width: "6px", height: "18px", borderRadius: "2px", background: "#D6D6DE"}} />
          </span>
          <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
              Normal
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              1 – 50
            </span>
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "10px"}}>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#157A43"}}>
              5 tries
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </a>
        <a {...go(v, "Play-hard")} aria-label="Play Hard, numbers 1 – 100, 7 tries" className="press rise" style={{animationDelay: "120ms", display: "flex", alignItems: "center", gap: "14px", padding: "8px 10px 8px 12px", borderRadius: "24px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "3px", paddingBottom: "15px", boxSizing: "border-box"}}>
            <span style={{width: "6px", height: "8px", borderRadius: "2px", background: "#1B1830"}} />
            <span style={{width: "6px", height: "13px", borderRadius: "2px", background: "#1B1830"}} />
            <span style={{width: "6px", height: "18px", borderRadius: "2px", background: "#1B1830"}} />
          </span>
          <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
              Hard
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              {"1 – 100 "}
            </span>
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "10px"}}>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#157a43", fontWeight: "700"}}>
              7 tries
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </a>
      </div>
      <span style={{marginTop: "14px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
        With a friend
      </span>
      <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
        <a {...go(v, "Guess-Online")} aria-label="Play with a friend online" className="press rise" style={{animationDelay: "240ms", display: "flex", alignItems: "center", gap: "14px", padding: "8px 10px 8px 12px", borderRadius: "24px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
            </svg>
          </span>
          <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
              Online
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              Share a 4-letter room code
            </span>
          </span>
        </a>
      </div>
      <a {...go(v, "Guess-HowTo")} className="press" style={{alignSelf: "center", marginTop: "auto", padding: "8px 12px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
        How to play
      </a>
      {v.overlay}
    </div>
  )
}
