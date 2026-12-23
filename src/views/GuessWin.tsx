// @ts-nocheck
/* Ported from Guess-Win.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessWin.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessWinView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "52px 20px 24px", position: "relative", overflow: "hidden"}} className="s-GuessWin">
      <div aria-hidden="true" style={{position: "absolute", left: "0", right: "0", top: "0", height: "420px", pointerEvents: "none"}} data-locked="true">
        <span className="conf" style={{left: "175px", animationDelay: "617ms", animationDuration: "2804ms", width: "10px", height: "10px", borderRadius: "50%", background: "#2BB463", "--r": "-34deg"}} />
        <span className="conf" style={{left: "47px", animationDelay: "2194ms", animationDuration: "2496ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "6deg"}} />
        <span className="conf" style={{left: "308px", animationDelay: "237ms", animationDuration: "3331ms", width: "8px", height: "14px", borderRadius: "2px", background: "#8C7DEB", "--r": "24deg"}} />
        <span className="conf" style={{left: "119px", animationDelay: "153ms", animationDuration: "2488ms", width: "10px", height: "10px", borderRadius: "50%", background: "#FFD666", "--r": "15deg"}} />
        <span className="conf" style={{left: "224px", animationDelay: "286ms", animationDuration: "2646ms", width: "8px", height: "14px", borderRadius: "2px", background: "#2BB463", "--r": "-29deg"}} />
        <span className="conf" style={{left: "292px", animationDelay: "1738ms", animationDuration: "2460ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "32deg"}} />
        <span className="conf" style={{left: "73px", animationDelay: "914ms", animationDuration: "3045ms", width: "10px", height: "10px", borderRadius: "50%", background: "#2BB463", "--r": "40deg"}} />
        <span className="conf" style={{left: "308px", animationDelay: "253ms", animationDuration: "2990ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "34deg"}} />
        <span className="conf" style={{left: "213px", animationDelay: "203ms", animationDuration: "3399ms", width: "8px", height: "14px", borderRadius: "2px", background: "#8C7DEB", "--r": "-12deg"}} />
        <span className="conf" style={{left: "33px", animationDelay: "545ms", animationDuration: "2696ms", width: "10px", height: "10px", borderRadius: "50%", background: "#FFD666", "--r": "13deg"}} />
        <span className="conf" style={{left: "83px", animationDelay: "482ms", animationDuration: "2984ms", width: "8px", height: "14px", borderRadius: "2px", background: "#2BB463", "--r": "-1deg"}} />
        <span className="conf" style={{left: "296px", animationDelay: "740ms", animationDuration: "2505ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "34deg"}} />
        <span className="conf" style={{left: "302px", animationDelay: "769ms", animationDuration: "2781ms", width: "10px", height: "10px", borderRadius: "50%", background: "#2BB463", "--r": "-28deg"}} />
        <span className="conf" style={{left: "290px", animationDelay: "257ms", animationDuration: "2977ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "-33deg"}} />
        <span className="conf" style={{left: "326px", animationDelay: "843ms", animationDuration: "2908ms", width: "8px", height: "14px", borderRadius: "2px", background: "#8C7DEB", "--r": "28deg"}} />
        <span className="conf" style={{left: "228px", animationDelay: "1286ms", animationDuration: "2876ms", width: "10px", height: "10px", borderRadius: "50%", background: "#FFD666", "--r": "34deg"}} />
        <span className="conf" style={{left: "242px", animationDelay: "1481ms", animationDuration: "2706ms", width: "8px", height: "14px", borderRadius: "2px", background: "#2BB463", "--r": "-9deg"}} />
        <span className="conf" style={{left: "102px", animationDelay: "999ms", animationDuration: "2483ms", width: "8px", height: "14px", borderRadius: "2px", background: "#B7ACFA", "--r": "33deg"}} />
      </div>
      <a {...go(v, "Home")} aria-label="Close" className="press" style={{position: "relative", width: "44px", height: "44px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </a>
      <div className="hop" style={{alignSelf: "center", marginTop: "4px", position: "relative"}}>
        <svg aria-hidden="true" width="118" height="128" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <g className="wave">
            <path d="M26 66 Q12 50 16 34" />
            <circle cx="17" cy="28" r="6" fill="#FFFFFF" />
          </g>
          <g className="wave2">
            <path d="M94 66 Q108 50 104 34" />
            <circle cx="103" cy="28" r="6" fill="#FFFFFF" />
          </g>
          <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
          <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
          <path d="M36 60 Q46 50 56 60 M64 60 Q74 50 84 60" />
          <path d="M50 78 Q60 94 70 78 Z" fill="#1B1830" />
          <circle cx="35" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
          <circle cx="85" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
        </svg>
        <svg className="spark" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{position: "absolute", left: "-10px", top: "18px"}}>
          <path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" fill="#2BB463" />
        </svg>
        <svg className="spark" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={{position: "absolute", right: "-6px", top: "4px", animationDelay: "500ms"}}>
          <path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" fill="#FFD666" />
        </svg>
      </div>
      <div className="rise" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center", marginTop: "8px"}}>
        <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(30px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1.05"}}>
          You got it!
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
          <span className="badge" aria-hidden="true" style={{position: "absolute", right: "-11px", top: "4px", width: "18px", height: "18px", borderRadius: "50%", background: "#2BB463", border: "3px solid #F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: "1.1px", fontFamily: "Inter,system-ui,sans-serif"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l5 5 9-10" />
            </svg>
          </span>
        </div>
        <span style={{width: "100%", height: "1px", background: "#E4E4EA", margin: "12px 0 10px"}} />
        <span style={{display: "flex", alignItems: "baseline", gap: "8px", fontSize: 'calc(20px * var(--ts, 1))', fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", letterSpacing: "-0.4px"}}>
          <span style={{fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
            {v.foundLabel}
          </span>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.4px", color: "#1B1830"}}>
            {v.tries}
          </span>
        </span>
      </div>
      <div className="rise" style={{animationDelay: "140ms", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", marginTop: "12px"}}>
        <div style={{padding: "12px 10px", borderRadius: "20px", background: "#F5F5F7", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px"}}>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            Best
          </span>
          <span style={{display: "flex", alignItems: "baseline", gap: "4px"}}>
            <span style={{font: "700 20px 'Bricolage Grotesque'"}}>
              {v.best}
            </span>
          </span>
        </div>
        <div style={{padding: "12px 10px", borderRadius: "20px", background: "#F5F5F7", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px"}}>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            Points
          </span>
          <span style={{display: "flex", alignItems: "baseline", gap: "4px"}}>
            <span style={{font: "700 20px 'Bricolage Grotesque'"}}>
              {v.wins}
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#157A43"}}>
              {v.plus}
            </span>
          </span>
        </div>
        <div style={{padding: "12px 10px", borderRadius: "20px", background: "#F5F5F7", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px"}}>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            Streak
          </span>
          <span style={{display: "flex", alignItems: "baseline", gap: "4px"}}>
            <span style={{font: "700 20px 'Bricolage Grotesque'"}}>
              {v.streak}
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#157A43"}}>
              {v.streakNote}
            </span>
          </span>
        </div>
      </div>
      <div style={{marginTop: "auto", display: "flex", flexDirection: "column", gap: "8px"}}>
        <a {...go(v, "Prime")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.nextLabel ?? "Play again"}
        </a>
        <a {...go(v, "Home")} className="press" style={{height: "54px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          {v.changeLabel ?? "Back to games"}
        </a>
      </div>
      {v.overlay}
    </div>
  )
}
