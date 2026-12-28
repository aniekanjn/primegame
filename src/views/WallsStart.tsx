// @ts-nocheck
/* Ported from Walls-Start.dc.html. */
import { LEADERBOARD } from '../app/features';
import { Fragment } from 'react'
import { go } from '../ui/go'
import './WallsStart.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function WallsStartView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-WallsStart">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column"}}>
        <div style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Home")} aria-label="Back to games" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{position: "absolute", left: "50%", transform: "translateX(-50%)"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.03em"}}>
              Walls
            </span>
          </span>
          <span style={{display: "flex", gap: "8px"}}>
            {LEADERBOARD ? (
            <a {...go(v, "Walls-Leaders")} aria-label="Walls leaderboard" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
              </svg>
            </a>
            ) : null}
            <a {...go(v, "Walls-Settings")} aria-label="Walls settings" className="press" style={{width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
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
          <div style={{position: "absolute", left: "160px", top: "18px", transform: "rotate(6deg)", opacity: ".9"}}>
            <div className="" style={{position: "relative", flex: "none", width: "112px", height: "112px", borderRadius: "14px", background: "#F5F5F7"}}>
              <div style={{position: "absolute", left: "6.0px", top: "6.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "27.0px", top: "6.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "48.0px", top: "6.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "69.0px", top: "6.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "90.0px", top: "6.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "27.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "27.0px", top: "27.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "48.0px", top: "27.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "69.0px", top: "27.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "90.0px", top: "27.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "48.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "27.0px", top: "48.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "48.0px", top: "48.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "69.0px", top: "48.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "90.0px", top: "48.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "69.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "27.0px", top: "69.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "48.0px", top: "69.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "69.0px", top: "69.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "90.0px", top: "69.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "90.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "27.0px", top: "90.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "48.0px", top: "90.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "69.0px", top: "90.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "90.0px", top: "90.0px", width: "16.0px", height: "16.0px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div className="" style={{position: "absolute", left: "27.0px", top: "42.5px", width: "37.0px", height: "6.0px", borderRadius: "5px", background: "#FFC94D", border: "1.5px solid #1B1830", boxSizing: "border-box"}} />
              <div className="" style={{position: "absolute", left: "63.5px", top: "48.0px", width: "6.0px", height: "37.0px", borderRadius: "5px", background: "#FFC94D", border: "1.5px solid #1B1830", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "49.4px", top: "91.4px", width: "13.1px", height: "13.1px"}}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
              <div style={{position: "absolute", left: "49.4px", top: "7.4px", width: "13.1px", height: "13.1px"}}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
          <div className="dance" style={{position: "absolute", left: "48px", top: "28px"}}>
            <svg aria-hidden="true" className="" width="104" height="106" viewBox="0 0 110 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <g className="wave">
                <path d="M18 48 Q6 38 6 26" />
                <circle cx="6" cy="21" r="5.5" fill="#FFFFFF" />
              </g>
              <g className="wave2">
                <path d="M92 48 Q104 38 104 26" />
                <circle cx="104" cy="21" r="5.5" fill="#FFFFFF" />
              </g>
              <path d="M42 78 L39 106 L33 106 M68 78 L71 106 L77 106" />
              <rect x="14" y="20" width="82" height="60" rx="14" fill="#FFE9A8" />
              <path d="M15 50 H95 M30 21 V50 M80 21 V50 M55 50 V79" strokeWidth="1.8" opacity=".35" />
              <g className="blink" style={{animationDelay: "1.8s"}}>
                <circle cx="45" cy="36" r="9" fill="#FFFFFF" />
                <circle cx="65" cy="36" r="9" fill="#FFFFFF" />
                <circle cx="46" cy="37" r="4" fill="#1B1830" stroke="none" />
                <circle cx="66" cy="37" r="4" fill="#1B1830" stroke="none" />
              </g>
              <path d="M47 60 Q55 69 63 60 Z" fill="#1B1830" />
              <circle cx="31" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="79" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
        </div>
        <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center", marginTop: "6px"}}>
          <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', lineHeight: "1.1", letterSpacing: "-0.03em"}}>
            Who do you want to play?
          </h1>
          <p style={{margin: "0", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
            Race to the other side. Block with walls.
          </p>
        </div>
        <div style={{marginTop: "16px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            Against the computer
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px"}}>
          <a {...go(v, "Play-easy")} className="press rise" style={{animationDelay: "0ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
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
                Takes its time. Few walls
              </span>
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "36px", height: "36px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
          <a {...go(v, "Play-medium")} className="press rise" style={{animationDelay: "60ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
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
                Blocks when you get close
              </span>
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "36px", height: "36px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B7ACFA">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
          <a {...go(v, "Play-hard")} className="press rise" style={{animationDelay: "120ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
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
                Plans every wall. Good luck!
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
          <a {...go(v, "Play-phone")} className="press rise" style={{animationDelay: "180ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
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
                Pass the phone after each turn
              </span>
            </span>
          </a>
          <a {...go(v, "Walls-Online")} className="press rise" style={{animationDelay: "240ms", display: "flex", alignItems: "center", gap: "12px", padding: "9px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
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
        <a {...go(v, "Walls-HowTo")} className="press" style={{alignSelf: "center", marginTop: "18px", padding: "8px 12px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
          How to play
        </a>
      </div>
      {v.overlay}
    </div>
  )
}
