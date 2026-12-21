// @ts-nocheck
/* Ported from Walls-HowTo.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './WallsHowTo.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function WallsHowToView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-WallsHowTo">
      <div className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-label="How to play" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 20px 28px", display: "flex", flexDirection: "column", gap: "16px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "4px"}}>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
              How to play
            </h2>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              {"One thing per turn: move "}
              <b style={{color: "#1B1830"}}>
                or
              </b>
              {" drop a wall."}
            </span>
          </div>
          <a {...go(v, "Close")} aria-label="Close" className="press" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
        </div>
        <div className="rise" style={{animationDelay: "0ms", display: "flex", gap: "14px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div className="" style={{position: "relative", flex: "none", width: "88px", height: "88px", borderRadius: "14px", background: "#F5F5F7"}}>
              <div style={{position: "absolute", left: "6.0px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "39.4px", top: "71.8px", width: "9.2px", height: "9.2px"}}>
                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
              <svg style={{position: "absolute", left: "34px", top: "22px"}} width="20" height="44" viewBox="0 0 20 44" fill="none" stroke="#4B3FA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 40 V6 M3 13 L10 5 L17 13" />
              </svg>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", font: "700 12px Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center"}}>
                1
              </span>
              Reach the purple side
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
              Get your piece to any square on the far row first.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "60ms", display: "flex", gap: "14px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div className="" style={{position: "relative", flex: "none", width: "88px", height: "88px", borderRadius: "14px", background: "#F5F5F7"}}>
              <div style={{position: "absolute", left: "6.0px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div className="glow" style={{position: "absolute", left: "42.3px", top: "26.1px", width: "3.4px", height: "3.4px", borderRadius: "50%", background: "#B7ACFA"}} />
              <div className="glow" style={{position: "absolute", left: "42.3px", top: "58.5px", width: "3.4px", height: "3.4px", borderRadius: "50%", background: "#B7ACFA"}} />
              <div className="glow" style={{position: "absolute", left: "26.1px", top: "42.3px", width: "3.4px", height: "3.4px", borderRadius: "50%", background: "#B7ACFA"}} />
              <div className="glow" style={{position: "absolute", left: "58.5px", top: "42.3px", width: "3.4px", height: "3.4px", borderRadius: "50%", background: "#B7ACFA"}} />
              <div style={{position: "absolute", left: "39.4px", top: "39.4px", width: "9.2px", height: "9.2px"}}>
                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", font: "700 12px Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center"}}>
                2
              </span>
              Move one square
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
              Up, down, left or right. Glowing dots show where you can go.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "120ms", display: "flex", gap: "14px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div className="" style={{position: "relative", flex: "none", width: "88px", height: "88px", borderRadius: "14px", background: "#F5F5F7"}}>
              <div style={{position: "absolute", left: "6.0px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "6.0px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#EEEAFE", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "22.2px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "38.4px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "54.6px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "6.0px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "22.2px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "38.4px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "54.6px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "70.8px", top: "70.8px", width: "11.2px", height: "11.2px", borderRadius: "5px", background: "#FFFFFF", border: "2.5px solid transparent", boxSizing: "border-box"}} />
              <div className="drop" style={{position: "absolute", left: "22.2px", top: "32.9px", width: "27.4px", height: "6.0px", borderRadius: "5px", background: "#FFC94D", border: "1.5px solid #1B1830", boxSizing: "border-box"}} />
              <div style={{position: "absolute", left: "39.4px", top: "71.8px", width: "9.2px", height: "9.2px"}}>
                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
              <div style={{position: "absolute", left: "39.4px", top: "23.2px", width: "9.2px", height: "9.2px"}}>
                <svg aria-hidden="true" width="9" height="9" viewBox="0 0 40 40" fill="none" stroke="#1B1830" strokeWidth="2.4">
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
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", font: "700 12px Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center"}}>
                3
              </span>
              Or drop a wall
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
              Slow the computer down. You have {v.wallCount ?? 6} walls, and there must always be a way through.
            </span>
          </div>
        </div>
        <div style={{padding: "10px 14px", borderRadius: "18px", background: "#FFF4C2", fontFamily: "Caveat, cursive", fontSize: 'calc(20px * var(--ts, 1))', lineHeight: "1.2", transform: "rotate(-1deg)"}}>
          Tip: save a few walls for when the computer is close to winning!
        </div>
        <a {...go(v, "Close")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          Got it
        </a>
      </div>
    </div>
  )
}
