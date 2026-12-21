// @ts-nocheck
/* Ported from X-HowTo.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './XHowTo.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function XHowToView({ v }: { v: any }) {
  return (
    <div style={{position: "absolute", inset: "0", zIndex: "50", overflow: "hidden"}} className="s-XHowTo">
      <div className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-label="How to play" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 20px 28px", display: "flex", flexDirection: "column", gap: "14px"}}>
        <span aria-hidden="true" style={{alignSelf: "center", width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px"}}>
          <div>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
              How to play
            </h2>
          </div>
          <a {...go(v, "Close")} aria-label="Close" className="press" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
        </div>
        <div className="rise" style={{animationDelay: "0ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div style={{transform: "scale(1)", transformOrigin: "center"}}>
              <div className="" style={{position: "relative", width: "78px", alignSelf: "center", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", padding: "10px", borderRadius: "7px", background: "#F5F5F7", transition: "opacity 200ms"}}>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "160ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                1
              </span>
              Take turns
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              X goes first, then O. One mark per turn.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "60ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div style={{transform: "scale(1)", transformOrigin: "center"}}>
              <div className="" style={{position: "relative", width: "78px", alignSelf: "center", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", padding: "10px", borderRadius: "7px", background: "#F5F5F7", transition: "opacity 200ms"}}>
                <div className="cell hotcell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid #2BB463", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "40ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "120ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell hotcell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid #2BB463", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "160ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "340ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}} />
                <div className="cell hotcell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid #2BB463", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "320ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "500ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <svg aria-hidden="true" width="78" height="78" viewBox="0 0 78 78" style={{position: "absolute", left: "0", top: "0", pointerEvents: "none"}}>
                  <path className="strike" pathLength="1" d="M14 14 L64 64" stroke="#2BB463" strokeWidth="9" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                2
              </span>
              Get three in a row
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              Across, down or corner to corner wins.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "120ms", display: "flex", gap: "12px", alignItems: "center"}}>
          <div aria-hidden="true" style={{flex: "none"}}>
            <div style={{transform: "scale(1)", transformOrigin: "center"}}>
              <div className="" style={{position: "relative", width: "78px", alignSelf: "center", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", padding: "10px", borderRadius: "7px", background: "#F5F5F7", transition: "opacity 200ms"}}>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "0ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "180ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "40ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "80ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "260ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "120ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "300ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "160ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "200ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 56 56" fill="none" stroke="#8C7DEB" strokeWidth="9" strokeLinecap="round">
                    <circle className="" pathLength="1" cx="28" cy="28" r="20" style={{animationDelay: "240ms", animationDuration: "380ms", transform: "rotate(-90deg)", transformOrigin: "28px 28px"}} />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "280ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "460ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
                <div className="cell" style={{aspectRatio: "1 / 1", borderRadius: "3px", background: "#FFFFFF", border: "3px solid transparent", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 54 54" fill="none" stroke="#1B1830" strokeWidth="9" strokeLinecap="round">
                    <path className="" pathLength="1" style={{animationDelay: "320ms"}} d="M10 10 L44 44" />
                    <path className="" pathLength="1" style={{animationDelay: "500ms"}} d="M44 10 L10 44" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "3px"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span style={{width: "22px", height: "22px", borderRadius: "50%", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", font: "700 12px Inter, sans-serif"}}>
                3
              </span>
              A full board is a draw
            </span>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
              No three in a row? Nobody wins this round.
            </span>
          </div>
        </div>
        <div className="rise" style={{animationDelay: "180ms", alignSelf: "center", padding: "10px 16px", background: "#FFF4C2", transform: "rotate(-2deg)", boxShadow: "0 8px 16px rgba(27,24,48,.06)", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#3D3520"}}>
          tip: two in a row? block them!
        </div>
        <a {...go(v, "Close")} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          Got it
        </a>
      </div>
    </div>
  )
}
