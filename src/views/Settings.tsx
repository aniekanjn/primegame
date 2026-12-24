// @ts-nocheck
/* Ported from Settings.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import { WHATSAPP_CHANNEL_URL } from '../app/challenge'
import './Settings.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function SettingsView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", overflow: "hidden"}} className="s-Settings">
      <div className="setcol" style={{flex: "1", minHeight: "0", overflowY: "auto", display: "flex", flexDirection: "column", gap: "14px", padding: "56px 20px 20px", position: "relative"}}>
        <h1 style={{margin: "0", textAlign: "center", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(32px * var(--ts, 1))', lineHeight: "1.08", letterSpacing: "-0.03em"}}>
          Settings
        </h1>
        <div style={{borderRadius: "130px 130px 28px 28px", background: "#F5F5F7", padding: "18px 16px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px"}}>
          <div className="bob" aria-hidden="true" style={{height: "96px", display: "flex", alignItems: "center", justifyContent: "center"}}>
            {v.is0 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                    <g className="blink" style={{animationDelay: "0s"}}>
                      <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                      <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                      <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M52 79 Q60 88 68 79" />
                  </svg>
                </div>
              </>
            ) : null}
            {v.is1 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                    <g className="blink" style={{animationDelay: "1.2s"}}>
                      <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                      <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                      <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                      <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M45 60 Q50 63 56 59" />
                  </svg>
                </div>
              </>
            ) : null}
            {v.is2 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                    <circle cx="50" cy="50" r="13" fill="#FFFFFF" />
                    <g className="blink" style={{animationDelay: "2s"}}>
                      <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" />
                      <circle cx="60" cy="27" r="7.5" fill="#FFFFFF" />
                      <circle cx="41.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                      <circle cx="61.5" cy="28.5" r="3.3" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M44 75 Q50 80 56 75" />
                  </svg>
                </div>
              </>
            ) : null}
            {v.is3 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                    <g className="blink" style={{animationDelay: ".6s"}}>
                      <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                      <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                      <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                      <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M44 74 Q50 80 56 74" />
                  </svg>
                </div>
              </>
            ) : null}
            {v.is4 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M34 34 Q26 4 37 4 Q47 6 45 32" fill="#FFD9C7" />
                    <path d="M66 34 Q74 4 63 4 Q53 6 55 32" fill="#FFD9C7" />
                    <ellipse cx="50" cy="60" rx="35" ry="30" fill="#FFD9C7" />
                    <g className="blink" style={{animationDelay: "1.6s"}}>
                      <circle cx="39" cy="57" r="9.5" fill="#FFFFFF" />
                      <circle cx="61" cy="57" r="9.5" fill="#FFFFFF" />
                      <circle cx="40.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                      <circle cx="62.5" cy="58.5" r="4.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M46 72 Q50 76 54 72" />
                    <circle cx="27" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                    <circle cx="73" cy="70" r="4" fill="#F4A6C8" stroke="none" opacity=".8" />
                  </svg>
                </div>
              </>
            ) : null}
            {v.is5 ? (
              <>
                <div className="swap">
                  <svg aria-hidden="true" width="96" height="96" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 18 L50 8" />
                    <circle cx="50" cy="6" r="4.5" fill="#2BB463" />
                    <rect x="13" y="18" width="74" height="68" rx="20" fill="#CDEFD9" />
                    <g className="blink" style={{animationDelay: ".9s"}}>
                      <circle cx="38" cy="48" r="10" fill="#FFFFFF" />
                      <circle cx="62" cy="48" r="10" fill="#FFFFFF" />
                      <circle cx="39.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                      <circle cx="63.5" cy="49.5" r="4.5" fill="#1B1830" stroke="none" />
                    </g>
                    <path d="M40 68 Q50 78 60 68 Z" fill="#1B1830" />
                  </svg>
                </div>
              </>
            ) : null}
          </div>
          <div className="field" style={{width: "100%", boxSizing: "border-box", padding: "12px 16px 10px", borderRadius: "20px", background: "#FFFFFF", border: "2px solid #EAEAEE", display: "flex", flexDirection: "column", gap: "4px", transition: "border-color 150ms, box-shadow 150ms"}}>
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
              Your username
            </span>
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px"}}>
              <span style={{font: "600 20px 'Bricolage Grotesque', sans-serif", color: "#1B1830", height: "30px", display: "flex", alignItems: "center"}}>
                <span style={{color: "#8C7DEB"}}>
                  @
                </span>
                {v.username}
              </span>
              <span style={{flex: "none", height: "26px", padding: "0 10px", borderRadius: "999px", background: "#EEEAFE", color: "#4B3FA8", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", display: "flex", alignItems: "center", gap: "4px"}}>
                <span aria-hidden="true">
                  🔒
                </span>
                Only you
              </span>
            </div>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              This is also your invite code.
            </span>
            <button onClick={v.recover} className="press" style={{alignSelf: "flex-start", marginTop: "4px", border: "0", background: "none", padding: "2px 0", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: v.recoverFg, textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px"}}>
              {v.recoverLabel}
            </button>
          </div>
          <div style={{width: "100%", display: "flex", flexDirection: "column", gap: "8px"}}>
            <div style={{display: "flex", alignItems: "baseline", justifyContent: "space-between"}}>
              <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
                Your avatar
              </span>
              <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
                {v.avName}
              </span>
            </div>
            <div role="radiogroup" aria-label="Avatar" style={{display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "6px"}}>
              <button onClick={v.pick0} aria-pressed={v.on0} aria-label="Pip" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b0}`, boxShadow: v.r0, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                  <g className="" style={{animationDelay: "0s"}}>
                    <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
                    <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
                    <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                    <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
                  </g>
                  <path d="M52 79 Q60 88 68 79" />
                </svg>
              </button>
              <button onClick={v.pick1} aria-pressed={v.on1} aria-label="Ex" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b1}`, boxShadow: v.r1, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="2 2 96 96" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M50 34 Q70 6 84 16 Q94 30 66 50 Q94 70 84 84 Q70 94 50 66 Q30 94 16 84 Q6 70 34 50 Q6 30 16 16 Q30 6 50 34 Z" fill="#DCD5FF" />
                  <g className="" style={{animationDelay: "1.2s"}}>
                    <circle cx="42" cy="48" r="8" fill="#FFFFFF" />
                    <circle cx="58" cy="48" r="8" fill="#FFFFFF" />
                    <circle cx="43.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                    <circle cx="59.5" cy="49.5" r="3.5" fill="#1B1830" stroke="none" />
                  </g>
                  <path d="M45 60 Q50 63 56 59" />
                </svg>
              </button>
              <button onClick={v.pick2} aria-pressed={v.on2} aria-label="Oh" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b2}`, boxShadow: v.r2, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="10 10 80 80" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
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
              </button>
              <button onClick={v.pick3} aria-pressed={v.on3} aria-label="Tri" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b3}`, boxShadow: v.r3, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="4 2 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M50 10 Q57 10 61 18 L89 74 Q93 86 80 87 L20 87 Q7 86 11 74 L39 18 Q43 10 50 10 Z" fill="#FFE9A8" />
                  <g className="" style={{animationDelay: ".6s"}}>
                    <circle cx="40" cy="60" r="9" fill="#FFFFFF" />
                    <circle cx="60" cy="60" r="9" fill="#FFFFFF" />
                    <circle cx="41.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                    <circle cx="61.5" cy="61.5" r="4" fill="#1B1830" stroke="none" />
                  </g>
                  <path d="M44 74 Q50 80 56 74" />
                </svg>
              </button>
              <button onClick={v.pick4} aria-pressed={v.on4} aria-label="Bun" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b4}`, boxShadow: v.r4, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="6 2 88 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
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
              </button>
              <button onClick={v.pick5} aria-pressed={v.on5} aria-label="Cubo" className="press" style={{aspectRatio: "1 / 1", borderRadius: "16px", background: "#FFFFFF", border: `2px solid ${v.b5}`, boxShadow: v.r5, padding: "0", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 180ms, box-shadow 180ms"}}>
                <svg aria-hidden="true" width="34" height="34" viewBox="4 0 92 92" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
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
              </button>
            </div>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Friends see this when you play together.
            </span>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "24px", border: "1.5px solid #EAEAEE", overflow: "hidden"}}>
          {(v.toggles).map((t: any, i_t: number) => (
            <Fragment key={i_t}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderBottom: "1.5px solid #EAEAEE"}}>
                <span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "14px", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  {t.isSound ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 9v6h4l5 4V5L8 9z" />
                        <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
                      </svg>
                    </>
                  ) : null}
                  {t.isBell ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
                        <path d="M10 20.5a2 2 0 0 0 4 0" />
                      </svg>
                    </>
                  ) : null}
                  {t.isVibe ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="8" y="4" width="8" height="16" rx="2" />
                        <path d="M4 9v6M20 9v6" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
                  <span style={{fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
                    {t.label}
                  </span>
                  <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                    {t.sub}
                  </span>
                </div>
                <button onClick={t.flip} aria-pressed={t.on} aria-label={t.label} className="track" style={{flex: "none", width: "52px", height: "32px", border: "0", borderRadius: "999px", padding: "3px", background: t.bg, display: "flex"}}>
                  <span className="knob" style={{width: "26px", height: "26px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(27,24,48,.2)", transform: t.x}} />
                </button>
              </div>
            </Fragment>
          ))}
          <div style={{display: "flex", flexDirection: "column", gap: "10px", padding: "12px 14px 14px"}}>
            <span style={{fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
              Text size
            </span>
            <div role="group" aria-label="Text size" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
              {(v.sizes).map((s: any, i_s: number) => (
                <Fragment key={i_s}>
                  <button onClick={s.pick} aria-pressed={s.on} className="seg" style={{height: "38px", border: "0", borderRadius: "999px", background: s.bg, fontSize: s.fs, fontWeight: "600", color: s.fg}}>
                    {s.label}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <a {...go(v, "Invite")} className="press" style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#1B1830", color: "#FFFFFF"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#B7ACFA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(20px * var(--ts, 1))'}}>
            🎁
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Invite friends
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#CFC7FB"}}>
              +200 pts for every friend who plays
            </span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B7ACFA" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </a>
        <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener" className="press" style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#F5F5F7", color: "#1B1830"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
              <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
              <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
            </svg>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Follow our WhatsApp channel
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              New games, prize contests and news
            </span>
          </div>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
        <button type="button" onClick={v.openHelp} aria-label={v.helpAria} className="press" style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#F5F5F7", color: "#1B1830", border: "0", font: "inherit", textAlign: "left", cursor: "pointer"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#4B3FA8", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              <circle cx="8" cy="12" r="1.1" fill="#FFFFFF" stroke="none" />
              <circle cx="12" cy="12" r="1.1" fill="#FFFFFF" stroke="none" />
              <circle cx="16" cy="12" r="1.1" fill="#FFFFFF" stroke="none" />
            </svg>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Help &amp; support
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: v.helpUnread ? "#4B3FA8" : "#6B6785", fontWeight: v.helpUnread ? "600" : "400"}}>
              {v.helpSub}
            </span>
          </div>
          {v.helpUnread ? <span className="pg-help-rowdot" aria-hidden="true" /> : null}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinecap="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
        <button type="button" onClick={v.checkUpdate} disabled={v.updBusy} aria-live="polite" className="press" style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px 10px 10px", borderRadius: "22px", background: "#F5F5F7", color: "#1B1830", border: "0", font: "inherit", textAlign: "left", cursor: v.updBusy ? "default" : "pointer"}}>
          <span aria-hidden="true" style={{flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" className={v.updSpin ? "pg-upd-spin" : ""} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12a8 8 0 1 1-2.34-5.66" />
              <path d="M20 4v5h-5" />
            </svg>
          </span>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <span style={{fontWeight: "600", fontSize: 'calc(15px * var(--ts, 1))'}}>
              {v.updTitle}
            </span>
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: v.updFg}}>
              {v.updSub}
            </span>
          </div>
          {v.updPill ? (
            <span style={{flex: "none", height: "32px", padding: "0 14px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "700"}}>
              {v.updPill}
            </span>
          ) : null}
        </button>
        <div className="sway" style={{alignSelf: "center", marginTop: "auto", padding: "10px 16px", background: "#FFF4C2", transform: "rotate(-2deg)", boxShadow: "0 8px 16px rgba(27,24,48,.06)", fontFamily: "Caveat, cursive", fontWeight: "700", fontSize: 'calc(19px * var(--ts, 1))', color: "#3D3520"}}>
          scores stay on this phone · Prime 1.0
        </div>
        <p style={{margin: "-4px 0 0", flex: "none", alignSelf: "center", textAlign: "center", maxWidth: "300px", fontSize: 'calc(12px * var(--ts, 1))', lineHeight: "1.4", color: "#6B6785"}}>
          Prime shares your name and game results with its maker to see how the games are doing.
        </p>

      </div>
      <nav aria-label="Main" style={{flex: "none", display: "flex", justifyContent: "space-around", padding: "10px 24px 28px", borderTop: "1px solid #EAEAEE", background: "#FFFFFF"}}>
        <a {...go(v, "Home")} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "500", color: "#6B6785"}}>
          <span style={{width: "56px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6785" strokeWidth="2" strokeLinejoin="round">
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
        <a {...go(v, "Settings")} aria-current="page" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "64px", paddingTop: "4px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8"}}>
          <span style={{width: "56px", height: "30px", borderRadius: "999px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2" strokeLinecap="round">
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
