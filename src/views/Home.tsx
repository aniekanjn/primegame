// @ts-nocheck
/* Ported from Home.dc.html. */
import { Fragment, type ReactElement } from 'react'
import { go } from '../ui/go'
import { Avatar } from '../ui/Avatar'
import './Home.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function HomeView({ v }: { v: any }) {
  const guessing = (
      <a key="guessing" {...go(v, "Guess-Start")} className="press rise" style={{display: "flex", flexDirection: "column", gap: "12px", padding: "8px 8px 14px", borderRadius: "26px", background: "#FFFFFF", border: v.last === "guessing" ? "2px solid #B7ACFA" : "2px solid #EAEAEE", boxShadow: v.last === "guessing" ? "0 0 0 4px #EEEAFE" : "none", position: "relative"}}>
        {v.last === "guessing" ? <span style={{position: "absolute", left: "14px", top: "14px", zIndex: "1", height: "24px", padding: "0 8px 0 6px", borderRadius: "999px", background: "#FFFFFF", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span className="pulse" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#8C7DEB"}} />
          Last played
        </span> : null}
        <div style={{height: "116px", borderRadius: "20px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", position: "relative", paddingBottom: "8px", boxSizing: "border-box"}}>
          <span aria-hidden="true" style={{position: "absolute", right: "12px", top: "40px", width: "30px", height: "36px", borderRadius: "10px", background: "#FFFFFF", border: "2px solid #1B1830", transform: "rotate(10deg)", display: "flex", alignItems: "center", justifyContent: "center", font: "800 20px 'Bricolage Grotesque'", color: "#4B3FA8"}}>
            ?
          </span>
          <div className="bob" aria-hidden="true">
            <svg width="86" height="93" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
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
                <circle cx="50" cy="55" r="6" fill="#1B1830" stroke="none" />
                <circle cx="78" cy="55" r="6" fill="#1B1830" stroke="none" />
              </g>
              <path d="M53 80 Q60 87 67 80" />
            </svg>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "4px", padding: "0 6px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
            Guessing
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', lineHeight: "1.35", color: "#6B6785"}}>
            Guess the secret number. Higher or lower?
          </span>
        </div>
      </a>
  )
  const xo = (
      <a key="xo" {...go(v, "X-Who")} className="press rise" style={{animationDelay: "60ms", display: "flex", flexDirection: "column", gap: "12px", padding: "8px 8px 14px", borderRadius: "26px", background: "#FFFFFF", border: v.last === "xo" ? "2px solid #B7ACFA" : "2px solid #EAEAEE", boxShadow: v.last === "xo" ? "0 0 0 4px #EEEAFE" : "none", position: "relative"}}>
        {v.last === "xo" ? <span style={{position: "absolute", left: "14px", top: "14px", zIndex: "1", height: "24px", padding: "0 8px 0 6px", borderRadius: "999px", background: "#FFFFFF", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span className="pulse" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#8C7DEB"}} />
          Last played
        </span> : null}
        <div style={{height: "116px", borderRadius: "20px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "0", paddingBottom: "8px", boxSizing: "border-box"}}>
          <div className="bob" aria-hidden="true" style={{marginRight: "-10px", animationDelay: "400ms"}}>
            <svg width="60" height="67" viewBox="0 0 100 112" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(-8deg)"}}>
              <path d="M42 70 L38 104 L32 104 M58 70 L62 104 L68 104" />
              <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
              <g className="blink" style={{animationDelay: "1.4s"}}>
                <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                <circle cx="45" cy="49" r="3.5" fill="#1B1830" stroke="none" />
                <circle cx="61" cy="49" r="3.5" fill="#1B1830" stroke="none" />
              </g>
              <path d="M45 60 Q50 63 56 59" />
            </svg>
          </div>
          <div className="bob" aria-hidden="true" style={{animationDelay: "900ms"}}>
            <svg width="66" height="77" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(7deg)"}}>
              <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
              <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
              <circle cx="50" cy="50" r="13" fill="#F5F5F7" />
              <g className="blink" style={{animationDelay: "2.6s"}}>
                <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                <circle cx="38" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                <circle cx="58" cy="28" r="3.3" fill="#1B1830" stroke="none" />
              </g>
              <path d="M44 75 Q50 80 56 75" />
            </svg>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "4px", padding: "0 6px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
            XO
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', lineHeight: "1.35", color: "#6B6785"}}>
            Three in a row. You, a friend or the computer.
          </span>
        </div>
      </a>
  )
  const walls = (
      <a key="walls" {...go(v, "Walls-Start")} className="press rise" style={{animationDelay: "120ms", display: "flex", flexDirection: "column", gap: "12px", padding: "8px 8px 14px", borderRadius: "26px", background: "#FFFFFF", border: v.last === "walls" ? "2px solid #B7ACFA" : "2px solid #EAEAEE", boxShadow: v.last === "walls" ? "0 0 0 4px #EEEAFE" : "none", position: "relative"}}>
        {v.last === "walls" ? <span style={{position: "absolute", left: "14px", top: "14px", zIndex: "1", height: "24px", padding: "0 8px 0 6px", borderRadius: "999px", background: "#FFFFFF", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span className="pulse" style={{width: "7px", height: "7px", borderRadius: "50%", background: "#8C7DEB"}} />
          Last played
        </span> : null}
        <div style={{height: "116px", borderRadius: "20px", background: "#F5F5F7", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "8px", boxSizing: "border-box", position: "relative"}}>
          <span aria-hidden="true" style={{position: "absolute", right: "14px", top: "22px", width: "10px", height: "46px", borderRadius: "5px", background: "#FFC94D", border: "2px solid #1B1830", boxSizing: "border-box", transform: "rotate(8deg)"}} />
          <div className="bob" aria-hidden="true" style={{animationDelay: "1.3s"}}>
            <svg aria-hidden="true" className="" width="84" height="86" viewBox="0 0 110 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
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
        <div style={{display: "flex", flexDirection: "column", gap: "4px", padding: "0 6px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
            Walls
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', lineHeight: "1.35", color: "#6B6785"}}>
            Race across. Block with walls.
          </span>
        </div>
      </a>
  )
  const soon = (
      <button key="soon" onClick={v.openSoon} aria-label="More games coming. Get notified" className="press rise" style={{animationDelay: "180ms", display: "flex", flexDirection: "column", gap: "12px", padding: "8px 8px 14px", borderRadius: "26px", background: "#FFFFFF", border: "1.5px dashed #CFC7FB", font: "inherit", color: "inherit", textAlign: "left", cursor: "pointer"}}>
        <div style={{width: "100%", height: "116px", borderRadius: "20px", background: "#F7F5FF", display: "flex", alignItems: "center", justifyContent: "center", position: "relative"}}>
          <span aria-hidden="true" style={{position: "relative", width: "70px", height: "62px"}}>
            <svg width="70" height="62" viewBox="6 10 108 98" fill="none" stroke="#B7ACFA" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6">
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" />
              <path strokeDasharray="none" stroke="#8C7DEB" d="M38 62 Q46 68 54 62 M66 62 Q74 68 82 62" />
            </svg>
            <span className="zz" style={{position: "absolute", right: "-6px", top: "-6px", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', color: "#8C7DEB"}}>
              z
            </span>
            <span className="zz" style={{position: "absolute", right: "-16px", top: "-16px", animationDelay: "1.3s", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))', color: "#8C7DEB"}}>
              z
            </span>
          </span>
          <span aria-hidden="true" style={{position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "4px", padding: "0 6px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
            More games coming
          </span>
          <span style={{fontSize: 'calc(13px * var(--ts, 1))', lineHeight: "1.35", color: "#6B6785"}}>
            {v.soonLine}
          </span>
        </div>
      </button>
  )
  const slim = (
    <button onClick={v.openSoon} aria-label="More games coming. Get notified" className="press rise" style={{animationDelay: "180ms", display: "flex", alignItems: "center", gap: "14px", padding: "12px 16px 12px 12px", borderRadius: "22px", border: "1.5px dashed #CFC7FB", background: "#FFFFFF", width: "100%", textAlign: "left", font: "inherit", color: "inherit", cursor: "pointer"}}>
      <span aria-hidden="true" style={{flex: "none", width: "52px", height: "48px", position: "relative"}}>
        <svg width="52" height="46" viewBox="6 10 108 98" fill="none" stroke="#B7ACFA" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6">
          <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" />
          <path strokeDasharray="none" stroke="#8C7DEB" d="M38 62 Q46 68 54 62 M66 62 Q74 68 82 62" />
        </svg>
        <span className="zz" style={{position: "absolute", right: "-6px", top: "-6px", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', color: "#8C7DEB"}}>
          z
        </span>
        <span className="zz" style={{position: "absolute", right: "-14px", top: "-14px", animationDelay: "1.3s", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(14px * var(--ts, 1))', color: "#8C7DEB"}}>
          z
        </span>
      </span>
      <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
        <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
          A new game is napping
        </span>
        <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
          {v.soonLine}
        </span>
      </div>
    </button>
  )
  const cards: Record<string, ReactElement> = { guessing, xo, walls }
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative"}} className="s-Home">
      <div className="scroll" style={{flex: "1", minHeight: "0", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px", padding: "52px 20px 12px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: 0, flex: "1 1 auto", marginRight: "10px"}}>
            <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785"}}>
              {v.greeting}
            </span>
            <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(22px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.2", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
              Hi, {v.name}
            </h1>
          </div>
          <span style={{display: "flex", alignItems: "center", gap: "8px", flexShrink: 0}}>
          <a {...go(v, "Leaderboard")} aria-label={v.ptsAria} className="press" style={{height: "34px", padding: "0 12px 0 9px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))'}}>
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="#4B3FA8"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" /></svg>
            {v.pts}
            <span style={{font: "600 12px Inter, sans-serif", color: "#6B6785"}}>pts</span>
          </a>
          <a {...go(v, "Settings")} aria-label="Settings" className="press" style={{width: "48px", height: "48px", borderRadius: "50%", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"}}>
            {v.avatar ? <Avatar i={v.avatar} size={36} stroke={3} /> : (
<svg aria-hidden="true" width="40" height="36" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinejoin="round">
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
              <g className="blink">
                <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                <circle cx="48" cy="61" r="6" fill="#1B1830" stroke="none" />
                <circle cx="76" cy="61" r="6" fill="#1B1830" stroke="none" />
              </g>
            </svg>)}
          </a>
          </span>
        </div>
        <a {...go(v, "Streak")} aria-label={v.streakAria} className="press rise" style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px 10px 10px", borderRadius: "22px", border: "1.5px solid #EAEAEE", background: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#FFF4C2", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <span className="flick" style={{display: "flex"}}>
              <svg aria-hidden="true" width="26" height="29" viewBox="0 0 62 70" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
                <path d="M31 4 C34 16 50 22 52 40 C54 56 44 66 31 66 C18 66 8 57 9 43 C10 32 17 27 19 18 C24 24 25 28 26 30 C27 20 29 12 31 4 Z" fill="#FFC94D" />
                <path d="M31 34 C33 41 40 44 40 52 C40 58 36 62 31 62 C26 62 22 58 22 53 C22 47 27 44 31 34 Z" fill="#FFE9A8" strokeWidth="2" />
              </svg>
            </span>
          </span>
          <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "1px", minWidth: "0"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))', letterSpacing: "-0.01em"}}>{v.streakTitle}</span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>{v.streakSub}</span>
          </span>
          <span aria-hidden="true" style={{display: "flex", gap: "4px", alignItems: "center"}}>
            {v.dots.map((d: any, i_d: number) => (
              <span key={i_d} className={d.today ? "today" : undefined} style={{width: "15px", height: "15px", borderRadius: "50%", boxSizing: "border-box", background: d.done ? "#B7ACFA" : d.gift ? "#FFF4C2" : "#F5F5F7", border: d.done ? "1.5px solid #1B1830" : d.gift ? "1.5px dashed #1B1830" : "1.5px dashed #CFC7FB", display: "flex", alignItems: "center", justifyContent: "center"}}>
                {d.done ? (
                  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                ) : d.gift ? (
                  <svg aria-hidden="true" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="9" width="18" height="12" rx="2" /><path d="M12 9v12M3 13h18M12 9C10 4 6 5 7 8c.5 1.2 5 1 5 1s4.5.2 5-1c1-3-3-4-5 1" /></svg>
                ) : null}
              </span>
            ))}
          </span>
        </a>
        {v.challenge}
        <div style={{display: "flex", alignItems: "flex-end", justifyContent: "space-between"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Your games
          </span>
          <span style={{display: "flex", alignItems: "center", gap: "4px", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', color: "#4B3FA8"}}>
            <svg aria-hidden="true" width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="#4B3FA8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path className="draw" pathLength="1" d="M2 4 C 12 2, 20 6, 20 18" />
              <path className="draw" pathLength="1" style={{animationDelay: "1.2s"}} d="M15 14 L20 19 L24 13" />
            </svg>
          </span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px"}}>
          {v.games.map((id: string) => cards[id])}
          {v.games.length % 2 === 1 ? soon : null}
        </div>
        <a {...go(v, "Room")} className="press rise" style={{animationDelay: "240ms", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px 12px 12px", borderRadius: "22px", background: "#F5F5F7"}}>
          <span aria-hidden="true" style={{flex: "none", width: "52px", height: "44px", position: "relative"}}>
            <span style={{position: "absolute", left: "0", top: "6px", width: "32px", height: "32px", borderRadius: "12px", background: "#B7ACFA", border: "2px solid #1B1830", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: "3px"}}>
              <span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#1B1830"}} />
              <span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#1B1830"}} />
            </span>
            <span style={{position: "absolute", left: "20px", top: "6px", width: "32px", height: "32px", borderRadius: "50%", background: "#8C7DEB", border: "2px solid #1B1830", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: "3px"}}>
              <span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#FFFFFF"}} />
              <span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#FFFFFF"}} />
            </span>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Play with a friend
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              Share a room code, or type theirs
            </span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </a>
        {v.games.length % 2 === 0 ? slim : null}
      </div>
      {v.showSoon ? (
        <>
          <div onClick={v.closeSoon} className="fade" style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
          <div role="dialog" aria-modal="true" aria-label="More games coming" className="sheet" style={{position: "absolute", left: "0", right: "0", bottom: "0", background: "#FFFFFF", borderRadius: "32px 32px 0 0", padding: "12px 20px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center"}}>
            <span aria-hidden="true" style={{width: "40px", height: "5px", borderRadius: "999px", background: "#EAEAEE"}} />
            <div aria-hidden="true" style={{position: "relative", width: "150px", height: "120px", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <div style={{position: "absolute", inset: "0", borderRadius: "50%", background: "radial-gradient(circle, #EEEAFE 0%, rgba(238,234,254,0) 70%)"}} />
              <svg className="bob" style={{position: "relative"}} width="112" height="100" viewBox="6 10 108 98" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                <path style={{opacity: v.zzOpacity}} d="M38 58 Q46 64 54 58 M66 58 Q74 64 82 58" />
                <path style={{opacity: v.awakeOp}} d="M38 56 Q46 48 54 56 M66 56 Q74 48 82 56" />
                <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
                <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
                <path d="M54 82 Q60 86 66 82" />
              </svg>
              <span className="zz" style={{position: "absolute", right: "16px", top: "6px", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', color: "#8C7DEB", opacity: v.zzOpacity}}>
                z
              </span>
              <span className="zz" style={{position: "absolute", right: "4px", top: "-8px", animationDelay: "1.3s", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#8C7DEB", opacity: v.zzOpacity}}>
                z
              </span>
            </div>
            <h2 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1"}}>
              {v.sheetTitle}
            </h2>
            <p style={{margin: "0", maxWidth: "300px", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.45", color: "#6B6785"}}>
              {v.sheetText}
            </p>
            <button onClick={v.notify} className="press" style={{alignSelf: "stretch", marginTop: "6px", height: "54px", border: "0", borderRadius: "999px", background: v.notifyBg, color: v.notifyFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(17px * var(--ts, 1))', fontWeight: "600", transition: "background-color 200ms, color 200ms"}}>
              {v.bell ? (
                <>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                  </svg>
                </>
              ) : null}
              {v.tick ? (
                <>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </>
              ) : null}
              {v.notifyLabel}
            </button>
            <button onClick={v.closeSoon} className="press" style={{alignSelf: "stretch", height: "50px", border: "0", borderRadius: "999px", background: "#F5F5F7", color: "#1B1830", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
              {v.closeLabel}
            </button>
          </div>
        </>
      ) : null}
      <nav aria-label="Main" style={{display: "flex", justifyContent: "space-around", padding: "10px 24px 28px", borderTop: "1px solid #EAEAEE", background: "#FFFFFF"}}>
        <a {...go(v, "Home")} aria-current="page" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span style={{width: "56px", height: "30px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinejoin="round">
              <rect x="4" y="4" width="7" height="7" rx="2" />
              <rect x="13" y="4" width="7" height="7" rx="2" />
              <rect x="4" y="13" width="7" height="7" rx="2" />
              <rect x="13" y="13" width="7" height="7" rx="2" />
            </svg>
          </span>
          Games
        </a>
        <a {...go(v, "Scores")} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "500", color: "#6B6785"}}>
          <span style={{width: "56px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round">
              <path d="M6 20V11M12 20V5M18 20v-6" />
            </svg>
          </span>
          Scores
        </a>
        <a {...go(v, "Settings")} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "500", color: "#6B6785"}}>
          <span style={{width: "56px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
          </span>
          Settings
        </a>
      </nav>
      {v.overlay}
    </div>
  )
}
