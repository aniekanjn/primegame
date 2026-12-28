// @ts-nocheck
/* Ported from X-Who.dc.html. */
import { LEADERBOARD } from '../app/features';
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XWho.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XWhoView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-XWho">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column"}}>
        <div style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Home")} aria-label="Back to games" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.03em"}}>
            <span>
              X
            </span>
            <span style={{color: "#8C7DEB"}}>
              O
            </span>
          </span>
          <span style={{display: "flex", gap: "8px"}}>
            {LEADERBOARD ? (
            <a {...go(v, "X-Leaders")} aria-label="XO leaderboard" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
              </svg>
            </a>
            ) : null}
            <a {...go(v, "X-Settings")} aria-label="XO settings" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                <circle cx="16" cy="7" r="2" />
                <circle cx="10" cy="17" r="2" />
              </svg>
            </a>
          </span>
        </div>
        <div aria-hidden="true" style={{position: "relative", height: "158px", marginTop: "2px"}}>
          <div style={{position: "absolute", left: "85px", top: "-10px", width: "180px", height: "180px", borderRadius: "50%", background: "radial-gradient(circle, #EEEAFE 0%, rgba(238,234,254,0) 70%)"}} />
          <div style={{position: "absolute", left: "125px", top: "14px", opacity: ".55", transform: "rotate(-6deg)"}}>
            <div className="" style={{position: "relative", width: "100px", alignSelf: "center", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", padding: "10px", borderRadius: "9px", background: "#F5F5F7", transition: "opacity 200ms"}}>
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                  <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                  <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
                </svg>
              </div>
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                  <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "80ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                </svg>
              </div>
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                  <path className="" pathLength="1" style={{animationDelay: "160ms"}} d="M10 10 L44 44" />
                  <path className="" pathLength="1" style={{animationDelay: "340ms"}} d="M44 10 L10 44" />
                </svg>
              </div>
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                  <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "240ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                </svg>
              </div>
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
              <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "5px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
            </div>
          </div>
          <div className="dance" style={{position: "absolute", left: "52px", top: "30px"}}>
            <svg aria-hidden="true" className="" width="96" height="108" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(-8deg)"}}>
              <g className="wave">
                <path d="M32 40 Q18 30 15 18" />
                <circle cx="14" cy="13" r="5.5" fill="#FFFFFF" />
              </g>
              <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
              <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
              <g className="blink" style={{animationDelay: "1.4s"}}>
                <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
              </g>
              <path d="M45 60 Q50 63 56 59" />
            </svg>
          </div>
          <div className="dance" style={{position: "absolute", left: "212px", top: "24px", animationDelay: "1.2s"}}>
            <svg aria-hidden="true" className="" width="96" height="111" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(7deg)"}}>
              <g className="wave">
                <path d="M18 52 Q6 42 6 30" />
                <circle cx="6" cy="25" r="5.5" fill="#FFFFFF" />
              </g>
              <g className="wave2">
                <path d="M82 52 Q94 42 94 30" />
                <circle cx="94" cy="25" r="5.5" fill="#FFFFFF" />
              </g>
              <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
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
          </div>
        </div>
        <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center", marginTop: "6px"}}>
          <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', lineHeight: "1.1", letterSpacing: "-0.03em"}}>
            Who do you want to play?
          </h1>
          <p style={{margin: "0", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
            X always goes first. Three in a row wins.
          </p>
        </div>
        <div style={{marginTop: "16px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            Against the computer
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
          <a {...go(v, "Who-easy")} className="press rise" style={{animationDelay: "0ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px 9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
            <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span style={{display: "flex", alignItems: "flex-end", gap: "3px", height: "16px"}}>
                <span style={{width: "5px", height: "7px", borderRadius: "2px", background: "#1B1830"}} />
                <span style={{width: "5px", height: "11px", borderRadius: "2px", background: "#D6D6DE"}} />
                <span style={{width: "5px", height: "16px", borderRadius: "2px", background: "#D6D6DE"}} />
              </span>
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
                Easy
              </span>
              <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                Relaxed. Makes a few mistakes
              </span>
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "36px", height: "36px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
          <a {...go(v, "Who-medium")} className="press rise" style={{animationDelay: "60ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px 9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
            <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span style={{display: "flex", alignItems: "flex-end", gap: "3px", height: "16px"}}>
                <span style={{width: "5px", height: "7px", borderRadius: "2px", background: "#1B1830"}} />
                <span style={{width: "5px", height: "11px", borderRadius: "2px", background: "#1B1830"}} />
                <span style={{width: "5px", height: "16px", borderRadius: "2px", background: "#D6D6DE"}} />
              </span>
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
                Medium
              </span>
              <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                Sharp. Blocks your lines
              </span>
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "36px", height: "36px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
          <a {...go(v, "Who-hard")} className="press rise" style={{animationDelay: "120ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px 9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
            <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span style={{display: "flex", alignItems: "flex-end", gap: "3px", height: "16px"}}>
                <span style={{width: "5px", height: "7px", borderRadius: "2px", background: "#1B1830"}} />
                <span style={{width: "5px", height: "11px", borderRadius: "2px", background: "#1B1830"}} />
                <span style={{width: "5px", height: "16px", borderRadius: "2px", background: "#1B1830"}} />
              </span>
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
                Hard
              </span>
              <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                Never loses. Good luck!
              </span>
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "36px", height: "36px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
        </div>
        <div style={{marginTop: "16px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            Against a friend
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
          <a {...go(v, "Who-phone")} className="press rise" style={{animationDelay: "180ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px 9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
            <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="10" height="18" rx="2.5" />
                <path d="M11 18h2" />
                <path d="M3 9l2 2-2 2M21 9l-2 2 2 2" />
              </svg>
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
                On this phone
              </span>
              <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                Pass the phone after each move
              </span>
            </span>
          </a>
          <a {...go(v, "X-Online")} className="press rise" style={{animationDelay: "240ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px 9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
            <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
              </svg>
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
                Online
              </span>
              <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                Share a 4-letter room code
              </span>
            </span>
          </a>
        </div>
        <a {...go(v, "X-HowTo")} className="press" style={{alignSelf: "center", marginTop: "18px", padding: "8px 12px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
          How to play
        </a>
      </div>
      {v.overlay}
    </div>
  )
}
