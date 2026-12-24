// @ts-nocheck
/* Ported from Leaderboard.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import { WHATSAPP_CHANNEL_URL } from '../app/challenge'
import { Avatar } from '../ui/Avatar'
import './Leaderboard.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function LeaderboardView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-Leaderboard">
      <div className="lbcol" style={{position: "absolute", inset: "0", padding: "52px 20px 176px", display: "flex", flexDirection: "column", gap: "12px", overflowY: "auto", overscrollBehavior: "contain"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Scores")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em", whiteSpace: "nowrap"}}>
            Leaderboard
          </span>
          <span style={{width: "44px"}} />
        </div>
        <div style={{position: "relative", zIndex: "30", display: "flex", gap: "8px"}}>
          <div style={{position: "relative", flex: "1.1"}}>
            <button onClick={v.toggleGame} aria-haspopup="listbox" aria-expanded={v.gameOpen} className="press" style={{width: "100%", height: "42px", padding: "0 12px 0 14px", border: "1.5px solid #EAEAEE", borderRadius: "999px", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px"}}>
              <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))', whiteSpace: "nowrap"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinejoin="round">
                  <rect x="4" y="4" width="7" height="7" rx="2" />
                  <rect x="13" y="4" width="7" height="7" rx="2" />
                  <rect x="4" y="13" width="7" height="7" rx="2" />
                  <rect x="13" y="13" width="7" height="7" rx="2" />
                </svg>
                {v.gameLabel}
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{transform: `rotate(${v.gameOpenChev}deg)`, transition: "transform 180ms"}}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {v.gameOpen ? (
              <>
                <div role="listbox" aria-label="Game" className="pop" style={{position: "absolute", left: "0", top: "48px", width: "100%", minWidth: "180px", padding: "6px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #EAEAEE", boxShadow: "0 16px 36px rgba(27,24,48,.16)", display: "flex", flexDirection: "column", gap: "2px"}}>
                  {(v.games).map((o: any, i_o: number) => (
                    <Fragment key={i_o}>
                      <button role="option" onClick={o.pick} aria-selected={o.on} style={{height: "42px", border: "0", borderRadius: "12px", background: o.bg, color: "#1B1830", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: o.fw, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px"}}>
                        <span style={{display: "flex", alignItems: "center", gap: "10px"}}>
                          <span style={{width: "10px", height: "10px", borderRadius: "3px", background: o.dot}} />
                          {o.label}
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{opacity: o.tick}}>
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
          <div style={{position: "relative", flex: "1"}}>
            <button onClick={v.togglePeriod} aria-haspopup="listbox" aria-expanded={v.periodOpen} className="press" style={{width: "100%", height: "42px", padding: "0 12px 0 14px", border: "1.5px solid #EAEAEE", borderRadius: "999px", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px"}}>
              <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))', whiteSpace: "nowrap"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="5" width="16" height="15" rx="3" />
                  <path d="M4 10h16M9 3v4M15 3v4" />
                </svg>
                {v.periodLabel}
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{transform: `rotate(${v.periodOpenChev}deg)`, transition: "transform 180ms"}}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {v.periodOpen ? (
              <>
                <div role="listbox" aria-label="Time range" className="pop" style={{position: "absolute", left: "0", top: "48px", width: "100%", minWidth: "180px", padding: "6px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #EAEAEE", boxShadow: "0 16px 36px rgba(27,24,48,.16)", display: "flex", flexDirection: "column", gap: "2px"}}>
                  {(v.periods).map((o: any, i_o: number) => (
                    <Fragment key={i_o}>
                      <button role="option" onClick={o.pick} aria-selected={o.on} style={{height: "42px", border: "0", borderRadius: "12px", background: o.bg, color: "#1B1830", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: o.fw, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px"}}>
                        <span style={{display: "flex", alignItems: "center", gap: "10px"}}>
                          <span style={{width: "10px", height: "10px", borderRadius: "3px", background: o.dot}} />
                          {o.label}
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{opacity: o.tick}}>
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
        <div style={{display: "flex", gap: "8px"}}>
          <div role="group" aria-label="Who" style={{flex: "1", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
            {(v.scopes).map((o: any, i_o: number) => (
              <Fragment key={i_o}>
                <button onClick={o.pick} aria-pressed={o.on} style={{height: "34px", border: "0", borderRadius: "999px", background: o.bg, color: o.fg, fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", transition: "background-color 180ms, color 180ms", boxShadow: o.sh}}>
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div role="group" aria-label="Rank by" style={{flex: "none", display: "flex", gap: "2px", padding: "4px", borderRadius: "999px", background: "#1B1830"}}>
            {(v.ranks).map((k: any, i_k: number) => (
              <Fragment key={i_k}>
                <button onClick={k.pick} aria-pressed={k.on} style={{height: "34px", padding: "0 12px", border: "0", borderRadius: "999px", background: k.bg, color: k.fg, fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", gap: "4px", transition: "background-color 180ms, color 180ms"}}>
                  {k.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener" className="press" aria-label="Join our WhatsApp community. Challenge news, winners and new games. Opens WhatsApp." style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#F5F5F7", color: "#1B1830"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
              <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
              <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
            </svg>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Join our WhatsApp community
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              Challenge news, winners and new games
            </span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
        {v.challenge}
        <div style={{display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: "2px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            {v.listTitle}
          </span>
          <a {...go(v, "Points")} style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", textDecoration: "underline", textUnderlineOffset: "3px"}}>
            How points work
          </a>
        </div>
        <div role="list" aria-label="Ranking" style={{display: "flex", flexDirection: "column", gap: "4px", margin: "0 -4px"}}>
          {v.note ? (
            <div role="status" style={{ padding: '18px 12px', textAlign: 'center', fontSize: 'calc(14px * var(--ts, 1))', lineHeight: '1.4', color: '#6B6785' }}>{v.note}</div>
          ) : null}
          {v.champ ? (
          <>
          <div role="listitem" className="rise" aria-label={v.champ.aria} style={{display: "flex", alignItems: "center", gap: "12px", padding: "7px 10px 7px 6px", borderRadius: "18px", border: "2px solid #6A58D6", background: "#6A58D6", color: "#FFFFFF", boxShadow: "0 6px 16px rgba(106,88,214,.22)"}}>
            <span style={{width: "26px", textAlign: "center", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))', color: "#FFFFFF"}}>
              1
            </span>
            <span aria-hidden="true" style={{flex: "none", width: "38px", height: "38px", borderRadius: "50%", background: v.champ.bg, boxShadow: `0 0 0 0px ${v.champ.ring}`, display: "flex", alignItems: "center", justifyContent: "center"}}>
              {v.champ.a0 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                    <g className="" style={{animationDelay: "0s"}}>
                      <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                      <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M52 79 Q60 88 68 79" />
                  </svg>
                </>
              ) : null}
              {v.champ.a1 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                    <g className="" style={{animationDelay: "1.2s"}}>
                      <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                      <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                      <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                      <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M45 60 Q50 63 56 59" />
                  </svg>
                </>
              ) : null}
              {v.champ.a2 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                    <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                    <g className="" style={{animationDelay: "2s"}}>
                      <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                      <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                      <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                      <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M44 75 Q50 80 56 75" />
                  </svg>
                </>
              ) : null}
              {v.champ.a3 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                    <g className="" style={{animationDelay: ".6s"}}>
                      <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                      <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                      <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                      <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M44 74 Q50 80 56 74" />
                  </svg>
                </>
              ) : null}
              {v.champ.a4 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                    <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                    <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                    <g className="" style={{animationDelay: "1.6s"}}>
                      <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                      <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                      <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                      <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M46 72 Q50 76 54 72" />
                    <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                    <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                  </svg>
                </>
              ) : null}
              {v.champ.a5 ? (
                <>
                  <svg aria-hidden="true" width="27" height="27" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 18 L50 8" />
                    <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                    <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                    <g className="" style={{animationDelay: ".9s"}}>
                      <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                      <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                      <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                      <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                  </svg>
                </>
              ) : null}
            </span>
            <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column"}}>
              <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                {v.champ.name}
              </span>
              <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#E4DFFF", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
                {v.champ.sub}
              </span>
            </div>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
              {v.champ.big}
              <span style={{font: "500 11px Inter, sans-serif", color: "#E4DFFF"}}>
                {" "}{v.champ.unit}
              </span>
            </span>
          </div>
          </>
          ) : null}
          {(v.rows).map((r: any, i_r: number) => (
            <Fragment key={i_r}>
              <div role="listitem" className="rise" style={{animationDelay: r.d, display: "flex", alignItems: "center", gap: "12px", padding: "7px 10px 7px 6px", borderRadius: "18px", border: `2px solid ${r.bd}`, background: r.rowBg}}>
                <span style={{width: "26px", textAlign: "center", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))', color: "#6B6785"}}>
                  {r.rank}
                </span>
                <span aria-hidden="true" style={{flex: "none", width: "38px", height: "38px", borderRadius: "50%", background: r.bg, boxShadow: `0 0 0 0px ${r.ring}`, display: "flex", alignItems: "center", justifyContent: "center"}}>
                  {r.a0 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                        <g className="" style={{animationDelay: "0s"}}>
                          <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                          <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                          <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M52 79 Q60 88 68 79" />
                      </svg>
                    </>
                  ) : null}
                  {r.a1 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                        <g className="" style={{animationDelay: "1.2s"}}>
                          <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                          <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                          <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M45 60 Q50 63 56 59" />
                      </svg>
                    </>
                  ) : null}
                  {r.a2 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                        <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                        <g className="" style={{animationDelay: "2s"}}>
                          <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                          <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 75 Q50 80 56 75" />
                      </svg>
                    </>
                  ) : null}
                  {r.a3 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                        <g className="" style={{animationDelay: ".6s"}}>
                          <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                          <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                          <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M44 74 Q50 80 56 74" />
                      </svg>
                    </>
                  ) : null}
                  {r.a4 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                        <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                        <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                        <g className="" style={{animationDelay: "1.6s"}}>
                          <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                          <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M46 72 Q50 76 54 72" />
                        <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                        <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                      </svg>
                    </>
                  ) : null}
                  {r.a5 ? (
                    <>
                      <svg aria-hidden="true" width="27" height="27" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M50 18 L50 8" />
                        <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                        <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                        <g className="" style={{animationDelay: ".9s"}}>
                          <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                          <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                          <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                        </g>
                        <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <div style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column"}}>
                  <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
                    {r.name}
                  </span>
                  <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                    {r.sub}
                  </span>
                </div>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                  {r.value}
                  <span style={{font: "500 11px Inter, sans-serif", color: "#6B6785"}}>
                    {" "}{r.unit}
                  </span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      {v.help}
      {v.meShow ? (
      <button onClick={v.openShare} className="press" aria-label={`Your rank ${v.meRank}. Tap to share your rank picture`} style={{position: "absolute", left: "12px", right: "12px", bottom: "22px", height: "62px", border: "0", borderRadius: "22px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "12px", padding: "0 12px 0 10px", boxShadow: "0 12px 28px rgba(27,24,48,.22)", font: "inherit", textAlign: "left", cursor: "pointer"}}>
        <span style={{width: "44px", textAlign: "center", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(16px * var(--ts, 1))', color: "#B7ACFA"}}>
          {v.meRank}
        </span>
        <span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: v.meBg, display: "flex", alignItems: "center", justifyContent: "center"}}>
          <Avatar i={v.meAvatar} size={29} />
        </span>
        <div style={{flex: "1", display: "flex", flexDirection: "column"}}>
          <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
            You · {v.meName}
          </span>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#CFC7FB"}}>
            {v.meSub}
          </span>
        </div>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
          {v.meValue}
          <span style={{font: "500 11px Inter, sans-serif", color: "#CFC7FB"}}>
            {" "}{v.meUnit}
          </span>
        </span>
        <span aria-hidden="true" style={{flex: "none", width: "30px", height: "30px", borderRadius: "50%", background: "rgba(183,172,250,.22)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
          </svg>
        </span>
      </button>
      ) : null}
      {v.shareOpen ? (
        <>
          <div className="sfade" onClick={v.closeShare} style={{position: "absolute", inset: "0", zIndex: "60", background: "rgba(27,24,48,.55)"}} />
          <div role="dialog" aria-modal="true" aria-label="Share your rank picture" className="spop" style={{position: "absolute", left: "22px", right: "22px", top: "50%", zIndex: "61", transform: "translateY(-50%)", background: "#FFFFFF", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 60px rgba(27,24,48,.30)", display: "flex", flexDirection: "column", gap: "12px"}}>
            <button onClick={v.closeShare} aria-label="Close" className="press" style={{position: "absolute", right: "24px", top: "24px", zIndex: "3", width: "34px", height: "34px", border: "0", borderRadius: "50%", background: "rgba(255,255,255,.18)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", padding: "0"}}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <div ref={v.posterRef} role="img" aria-label={v.posterAria} style={{position: "relative", overflow: "hidden", borderRadius: "24px", background: v.posterBg, color: "#FFFFFF", padding: "18px 20px 18px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"}}>
              <span aria-hidden="true" style={{position: "absolute", right: "-40px", top: "-40px", width: "170px", height: "170px", borderRadius: "50%", background: "rgba(255,255,255,.08)"}} />
              <span aria-hidden="true" style={{position: "absolute", left: "-50px", bottom: "-60px", width: "180px", height: "180px", borderRadius: "50%", background: "rgba(255,255,255,.06)"}} />
              <div style={{position: "relative", alignSelf: "flex-start", display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(15px * var(--ts, 1))'}}>
                <span aria-hidden="true" style={{width: "26px", height: "26px", borderRadius: "8px", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                    <g className="" style={{animationDelay: "0s"}}>
                      <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                      <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M52 79 Q60 88 68 79" />
                  </svg>
                </span>
                Prime Games
              </div>
              <span style={{position: "relative", marginTop: "12px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(64px * var(--ts, 1))', lineHeight: "1", letterSpacing: "-0.04em"}}>
                {v.meRankBig}
              </span>
              <span style={{position: "relative", marginTop: "4px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: v.posterSoft}}>
                {v.posterTitle}
              </span>
              <div style={{position: "relative", marginTop: "14px", width: "84px", height: "84px", borderRadius: "50%", background: v.meBg, display: "flex", alignItems: "center", justifyContent: "center"}}>
                <Avatar i={v.meAvatar} size={60} />
              </div>
              <span style={{position: "relative", marginTop: "10px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.03em"}}>
                {v.meName}
              </span>
              <span style={{position: "relative", marginTop: "2px", fontSize: 'calc(13px * var(--ts, 1))', color: v.posterSoft}}>
                {v.posterScope}
              </span>
              {v.posterMove ? (
                <>
                  <span style={{position: "relative", marginTop: "8px", height: "26px", padding: "0 10px", borderRadius: "999px", background: "rgba(183,172,250,.22)", color: "#FFFFFF", display: "flex", alignItems: "center", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
                    {v.meSub}
                  </span>
                </>
              ) : null}
              <div style={{position: "relative", marginTop: "14px", alignSelf: "stretch", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px"}}>
                <div style={{padding: "10px 0", borderRadius: "16px", background: "rgba(255,255,255,.12)"}}>
                  <div style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(20px * var(--ts, 1))'}}>
                    {v.posterPts}
                  </div>
                  <div style={{fontSize: 'calc(11px * var(--ts, 1))', color: v.posterSoft}}>
                    points
                  </div>
                </div>
                <div style={{padding: "10px 0", borderRadius: "16px", background: "rgba(255,255,255,.12)"}}>
                  <div style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(20px * var(--ts, 1))'}}>
                    {v.posterWins}
                  </div>
                  <div style={{fontSize: 'calc(11px * var(--ts, 1))', color: v.posterSoft}}>
                    wins
                  </div>
                </div>
              </div>
              <span style={{position: "relative", marginTop: "14px", fontSize: 'calc(12px * var(--ts, 1))', color: v.posterSoft}}>
                {v.posterCta}{" "}
                <b style={{color: "#FFFFFF"}}>
                  {v.posterLink}
                </b>
              </span>
            </div>
            <div style={{display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "8px"}}>
              <button onClick={v.shareIt} className="press" style={{height: "52px", border: "0", borderRadius: "999px", background: v.shBg, color: v.shFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600", transition: "background-color 200ms, color 200ms"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                </svg>
                {v.shLabel}
              </button>
              <button onClick={v.saveIt} className="press" style={{height: "52px", border: "0", borderRadius: "999px", background: v.svBg, color: v.svFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600", transition: "background-color 200ms, color 200ms"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
                </svg>
                {v.svLabel}
              </button>
            </div>
          </div>
        </>
      ) : null}
      {v.challengeSheet}
      {v.overlay}
    </div>
  )
}
