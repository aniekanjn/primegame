// @ts-nocheck
/* Ported from Main.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Main.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function MainView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center"}} className="s-Main">
      <div aria-hidden="true" style={{position: "absolute", left: "45px", top: "150px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, #EEEAFE 0%, rgba(238,234,254,0) 70%)"}} />
      <div style={{position: "absolute", left: "0", right: "0", top: "56px", display: "flex", justifyContent: "center", alignItems: "center", gap: "8px"}}>
        <div aria-hidden="true" style={{flex: "none", width: "29px", height: "29px", borderRadius: "7px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 2px 4px rgba(27,24,48,.28)", flexGrow: "0"}}>
          <div style={{position: "absolute", left: "3px", top: "5px", width: "23px", height: "23px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
          <svg width="24" height="26" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "2px", top: "8px"}}>
            <g>
              <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
              <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
            </g>
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
            <g>
              <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
              <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
              <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
              <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
              <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
            </g>
            <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
            <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
          </svg>
        </div>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Prime
        </span>
      </div>
      <div className="rise" style={{left: "32px", right: "32px", top: "184px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center", position: "absolute"}}>
        <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(34px * var(--ts, 1))', lineHeight: "1.08", letterSpacing: "-0.03em"}}>
          Small games.
          <br />
          Big little wins.
        </h1>
        <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.5", color: "#6B6785"}}>
          Guess numbers, beat a friend at XO, and more on the way.
        </p>
      </div>
      <svg aria-hidden="true" width="390" height="120" viewBox="0 0 390 120" style={{position: "absolute", left: "0", top: "326px"}} fill="none" stroke="#1B1830" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="draw" pathLength="1" d="M236 10 C 200 4, 160 18, 178 40 C 192 58, 226 44, 208 32 C 190 22, 160 42, 166 70" />
        <path className="draw" pathLength="1" style={{animationDelay: "1.3s"}} d="M158 63 L166 72 L175 64" />
      </svg>
      <div className="bob" aria-hidden="true" style={{position: "absolute", left: "34px", top: "436px", animationDelay: "300ms"}}>
        <svg width="84" height="98" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(-8deg)"}}>
          <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
          <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
          <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
          <g className="blink" style={{animationDelay: "1.1s"}}>
            <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
            <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
            <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
            <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
          </g>
          <path d="M44 75 Q50 80 56 75" />
        </svg>
      </div>
      <div className="bob" aria-hidden="true" style={{position: "absolute", left: "118px", top: "400px"}}>
        <svg width="154" height="167" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
            <circle cx="48" cy="61" r="6" fill="#1B1830" stroke="none" />
            <circle cx="76" cy="61" r="6" fill="#1B1830" stroke="none" />
          </g>
          <path d="M53 80 Q60 87 67 80" />
        </svg>
      </div>
      <div className="bob" aria-hidden="true" style={{position: "absolute", left: "270px", top: "448px", animationDelay: "700ms"}}>
        <svg width="88" height="98" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(9deg)"}}>
          <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
          <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
          <g className="blink" style={{animationDelay: "2.2s"}}>
            <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
            <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
            <circle cx="43" cy="49" r="3.5" fill="#1B1830" stroke="none" />
            <circle cx="59" cy="49" r="3.5" fill="#1B1830" stroke="none" />
          </g>
          <path d="M45 60 Q50 63 56 59" />
        </svg>
      </div>
      <div className="rise" style={{animationDelay: "500ms", position: "absolute", left: "0", right: "0", top: "610px", display: "flex", justifyContent: "center", gap: "8px"}}>
        <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#E3F7EA", color: "#157A43", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
          <span>
            Simple games
          </span>
        </span>
        <span style={{height: "30px", padding: "0 12px", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
          Play solo or with friends
        </span>
      </div>
      <div style={{position: "absolute", left: "24px", right: "24px", bottom: "28px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center"}}>
        <a {...go(v, "Name")} className="press" style={{width: "100%", height: "56px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: 'calc(17px * var(--ts, 1))'}}>
          Get started
        </a>
        <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          No account, no password. Just your first name.
        </span>
      </div>
      {v.overlay}
    </div>
  )
}
