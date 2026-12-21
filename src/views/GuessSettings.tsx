// @ts-nocheck
/* Ported from Guess-Settings.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './GuessSettings.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GuessSettingsView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-GuessSettings">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 24px", display: "flex", flexDirection: "column", gap: "14px"}}>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Guess-Start")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            Guessing settings
          </span>
          <span style={{width: "44px"}} />
        </div>
        <div className="field" style={{padding: "10px 16px 8px", borderRadius: "20px", border: "2px solid #EAEAEE", display: "flex", alignItems: "center", gap: "12px", transition: "border-color 150ms, box-shadow 150ms"}}>
          <svg aria-hidden="true" width="36" height="32" viewBox="8 12 104 92" fill="none" stroke="#1B1830" strokeWidth="3.5" strokeLinejoin="round">
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="48" cy="60" r="6" fill="#1B1830" stroke="none" />
              <circle cx="76" cy="60" r="6" fill="#1B1830" stroke="none" />
            </g>
          </svg>
          <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}>
            <label htmlFor="gn" style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6785"}}>
              Your name
            </label>
            <input id="gn" value={v.name} onChange={v.onName} onBlur={v.saveName} maxLength={20} autoComplete="given-name" style={{border: "0", padding: "0", height: "26px", font: "600 18px 'Bricolage Grotesque', sans-serif", color: "#1B1830", background: "transparent", width: "100%"}} />
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "10px", padding: "14px", borderRadius: "24px", border: "1.5px solid #EAEAEE"}}>
          <span style={{fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
            Starting level
          </span>
          <div role="group" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
            {(v.levels).map((o: any, i_o: number) => (
              <Fragment key={i_o}>
                <button onClick={o.pick} aria-pressed={o.on} style={{height: "36px", border: "0", borderRadius: "999px", background: o.bg, color: o.fg, fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", transition: "background-color 180ms, color 180ms"}}>
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
            {v.levelNote}
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", borderRadius: "24px", border: "1.5px solid #EAEAEE", overflow: "hidden"}}>
          {(v.toggles).map((t: any, i_t: number) => (
            <Fragment key={i_t}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", padding: "9px 14px", borderBottom: "1.5px solid #EAEAEE"}}>
                <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "1px"}}>
                  <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
                    {t.label}
                  </span>
                  <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                    {t.sub}
                  </span>
                </span>
                <button onClick={t.flip} aria-pressed={t.on} aria-label={t.label} style={{flex: "none", width: "52px", height: "32px", border: "0", borderRadius: "999px", padding: "3px", background: t.bg, display: "flex", transition: "background-color 180ms"}}>
                  <span className="knob" style={{width: "26px", height: "26px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(27,24,48,.2)", transform: t.x}} />
                </button>
              </div>
            </Fragment>
          ))}
          <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "10px 14px 12px"}}>
            <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
              Text size
            </span>
            <div role="group" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "999px", background: "#F5F5F7"}}>
              {(v.sizes).map((o: any, i_o: number) => (
                <Fragment key={i_o}>
                  <button onClick={o.pick} aria-pressed={o.on} style={{height: "36px", border: "0", borderRadius: "999px", background: o.bg, color: o.fg, fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", transition: "background-color 180ms, color 180ms"}}>
                    {o.label}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <button onClick={v.reset} className="press" style={{height: "50px", border: "1.5px solid #EAEAEE", borderRadius: "999px", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", color: v.resetFg}}>
          {v.resetLabel}
        </button>
      </div>
      {v.overlay}
    </div>
  )
}
