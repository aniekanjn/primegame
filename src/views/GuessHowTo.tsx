// @ts-nocheck
/* Ported from Guess-HowTo.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessHowTo.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessHowToView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-GuessHowTo">
      <div className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-labelledby="ght" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 20px 28px", display: "flex", flexDirection: "column", gap: "14px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px"}}>
          <div>
            <h2 id="ght" style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
              How to play
            </h2>
            <p style={{margin: "4px 0 0", fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              Three things, then you’re a pro.
            </p>
          </div>
          <a {...go(v, "Close")} aria-label="Close" className="press" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
        </div>
        <div className="rise" style={{animationDelay: "0ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none", width: "76px", height: "76px", borderRadius: "18px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", position: "relative"}}>
            <div style={{transform: "scale(.86)"}}>
              <div style={{width: "62px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "4px"}}>
                <span style={{height: "18px", borderRadius: "6px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  1
                </span>
                <span style={{height: "18px", borderRadius: "6px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  2
                </span>
                <span style={{height: "18px", borderRadius: "6px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  3
                </span>
                <span style={{height: "18px", borderRadius: "6px", background: "#B7ACFA", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  4
                </span>
                <span style={{height: "18px", borderRadius: "6px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  5
                </span>
                <span style={{height: "18px", borderRadius: "6px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 10px 'Bricolage Grotesque'"}}>
                  6
                </span>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                1
              </span>
              Type a guess
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              Pick any number in your level’s range and tap Guess.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "60ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none", width: "76px", height: "76px", borderRadius: "18px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", position: "relative"}}>
            <div style={{transform: "scale(.86)"}}>
              <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "0"}}>
                <svg width="58" height="50" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3.5" strokeLinejoin="round">
                  <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                  <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                  <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                  <g className="lookud">
                    <circle cx="48" cy="58" r="6" fill="#1B1830" stroke="none" />
                    <circle cx="76" cy="58" r="6" fill="#1B1830" stroke="none" />
                  </g>
                </svg>
                <span className="arrowud" style={{font: "800 14px 'Bricolage Grotesque'", color: "#4B3FA8", lineHeight: "1"}}>
                  ↑ ↓
                </span>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                2
              </span>
              Follow Pip’s eyes
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              Eyes up means go higher. Eyes down means go lower.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "120ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none", width: "76px", height: "76px", borderRadius: "18px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", position: "relative"}}>
            <div style={{transform: "scale(.86)"}}>
              <div style={{position: "relative", width: "60px", height: "60px"}}>
                <div style={{position: "absolute", inset: "4px", padding: "4px", background: "radial-gradient(circle at 4px 4px, #F5F5F7 2.6px, #B7ACFA 3px) 0 0 / 8px 8px", transform: "rotate(-6deg)"}}>
                  <div style={{width: "100%", height: "100%", background: "#B7ACFA", display: "flex", alignItems: "center", justifyContent: "center", font: "800 20px 'Bricolage Grotesque'", color: "#1B1830"}}>
                    3
                  </div>
                </div>
                <span className="popcheck" style={{position: "absolute", right: "-6px", bottom: "-6px", width: "26px", height: "26px", borderRadius: "50%", background: "#2BB463", border: "2px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                3
              </span>
              Beat the tries
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              Find it before your tries run out to win and earn stamps.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "180ms", alignSelf: "center", padding: "10px 16px", background: "#FFF4C2", transform: "rotate(-2deg)", boxShadow: "0 8px 16px rgba(27,24,48,.06)", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#3D3520"}}>
          tip: start in the middle, then halve it
        </div>
        <a {...go(v, "Close")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          Got it
        </a>
      </div>
    </div>
  )
}
