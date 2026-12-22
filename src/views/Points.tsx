// @ts-nocheck
/* Ported from Points.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Points.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PointsView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-Points">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 20px", display: "flex", flexDirection: "column", gap: "10px", overflowY: "auto"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Leaderboard")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            How points work
          </span>
          <span style={{width: "44px"}} />
        </div>
        <p style={{margin: "0 0 2px", textAlign: "center", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
          Every game and every day you show up earns points. Leaderboards rank by points, not by wins.
        </p>
        <div className="rise" style={{animationDelay: "0ms", padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#FFF4C2", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span className="flick" style={{display: "flex"}}>
                <svg aria-hidden="true" className="" width="15" height="17" viewBox="0 0 62 70" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M31 4 C34 16 50 22 52 40 C54 56 44 66 31 66 C18 66 8 57 9 43 C10 32 17 27 19 18 C24 24 25 28 26 30 C27 20 29 12 31 4 Z" fill="#FFC94D" />
                  <path d="M31 34 C33 41 40 44 40 52 C40 58 36 62 31 62 C26 62 22 58 22 53 C22 47 27 44 31 34 Z" fill="#FFE9A8" strokeWidth="2" />
                </svg>
              </span>
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Daily streak
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Open the app: Day 1, then +5 more each day
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +5 → +50
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Day 7 and Day 30 bonus
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +50 · +300
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Miss a day
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              back to Day 1
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "50ms", padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="22" height="20" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="5" strokeLinejoin="round">
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                <circle cx="46" cy="58" r="12" fill="#FFF" stroke="none" />
                <circle cx="74" cy="58" r="12" fill="#FFF" stroke="none" />
                <circle cx="48" cy="60" r="6" fill="#1B1830" stroke="none" />
                <circle cx="76" cy="60" r="6" fill="#1B1830" stroke="none" />
              </svg>
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Guessing
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Win on Easy · Normal · Hard
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +10 · 20 · 30
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Each try you didn’t need
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +5
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Out of tries
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +2
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "100ms", padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#F3F0FF", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span style={{font: "800 13px 'Bricolage Grotesque'"}}>
                X
                <span style={{color: "#8C7DEB"}}>
                  O
                </span>
              </span>
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              XO
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Win on Easy · Medium
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +10 · 20
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Draw with Hard (it never loses)
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +15
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Any other draw · a loss
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +5 · +1
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "150ms", padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#FFF6D6", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <span style={{width: "18px", height: "8px", borderRadius: "3px", background: "#FFC94D", border: "1.5px solid #1B1830"}} />
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Walls
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Win on Easy · Medium · Hard
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +15 · 30 · 45
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Each wall you didn’t use
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +3
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Win in under 15 moves · a loss
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +10 · +2
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "200ms", padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
              </svg>
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Online with a friend
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Win: Guessing or XO · Walls
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +25 · +35
            </span>
          </div>
          <div style={{display: "flex", alignItems: "baseline", gap: "8px", padding: "5px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
              Draw · loss
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              +8 · +2
            </span>
          </div>
        </div>
        <div style={{padding: "10px 14px", borderRadius: "18px", background: "#FFF4C2", fontFamily: "Caveat, cursive", fontSize: 'calc(19px * var(--ts, 1))', lineHeight: "1.2", transform: "rotate(-.6deg)"}}>
          Leaderboards count this week’s points and reset every Monday. “All time” keeps everything.
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
